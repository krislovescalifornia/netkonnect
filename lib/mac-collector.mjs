import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { hostname, networkInterfaces } from 'node:os';
import { readFile } from 'node:fs/promises';

const exec = promisify(execFile);
const options = { timeout: 10000, maxBuffer: 16 * 1024 * 1024, env: { ...process.env, LC_ALL: 'C' } };

function endpoint(value, ipv6) {
  const split = value.lastIndexOf(ipv6 ? '.' : ':');
  if (split < 0) return null;
  return { address: value.slice(0, split), port: Number(value.slice(split + 1)) || 0 };
}

export function parseNettop(output) {
  const connections = [], processes = {}, counters = new Map();
  let pid, app;
  for (const line of output.trim().split(/\r?\n/).slice(1)) {
    const [label, state, received, sent] = line.split(',');
    const socket = /^(tcp|udp)([46]) (\S+)<->(\S+)$/.exec(label);
    if (!socket) {
      const owner = /^(.+)\.(\d+)$/.exec(label);
      pid = owner && Number(owner[2]);
      if (pid) processes[pid] = app = owner[1];
      continue;
    }
    if (!pid) continue;
    const local = endpoint(socket[3], socket[2] === '6'), remote = endpoint(socket[4], socket[2] === '6');
    if (!local || !remote) continue;
    const connection = { pid, app, protocol: socket[1].toUpperCase(), state: state || 'Bound',
      localAddress: local.address, localPort: local.port, remoteAddress: remote.address, remotePort: remote.port };
    connections.push(connection);
    if (remote.address !== '*' && /^\d+$/.test(received) && /^\d+$/.test(sent)) {
      counters.set(JSON.stringify([pid, app, label]), { ...connection, receivedBytes: Number(received), sentBytes: Number(sent) });
    }
  }
  return { connections, processes, counters };
}

export function trafficDelta(current, previous) {
  const flows = [];
  for (const [key, row] of current) {
    const prior = previous.get(key);
    if (!prior || row.receivedBytes < prior.receivedBytes || row.sentBytes < prior.sentBytes) continue;
    const receivedBytes = row.receivedBytes - prior.receivedBytes, sentBytes = row.sentBytes - prior.sentBytes;
    if (receivedBytes || sentBytes) flows.push({ ...row, receivedBytes, sentBytes, trafficSource: 'nettop' });
  }
  return flows;
}

export class MacCollector {
  previous = null;
  async collect() {
    const [sockets, interfaces, hosts] = await Promise.all([
      exec('/usr/bin/nettop', ['-n','-L','1','-x','-J','state,bytes_in,bytes_out'], options),
      exec('/usr/sbin/netstat', ['-ibn'], options),
      readFile('/etc/hosts','utf8').catch(() => '')
    ]);
    const { connections, processes, counters } = parseNettop(sockets.stdout);
    const addresses = networkInterfaces(), adapters = [];
    for (const line of interfaces.stdout.trim().split(/\r?\n/)) {
      const [name,,network,...fields] = line.trim().split(/\s+/);
      if (!network?.startsWith('<Link#')) continue;
      const id = name.replace(/\*$/, ''), ips = addresses[id] || [];
      // Link-layer address is optional. The last seven columns are counters.
      const [rxPackets,rxErrors,rxBytes,txPackets,txErrors,txBytes] = fields.slice(-7).map(Number);
      adapters.push({ id, name:id, interfaceIndex:Number(network.match(/\d+/)?.[0]), description:id,
        status: ips.length && !name.endsWith('*') ? 'Up' : 'Down', loopback:id.startsWith('lo'),
        receivedBytes:rxBytes, sentBytes:txBytes, receivedPackets:rxPackets, sentPackets:txPackets,
        receivedErrors:rxErrors, sentErrors:txErrors, mac:ips[0]?.mac, gateway:[], dns:[],
        ipv4:ips.filter(ip=>ip.family==='IPv4').map(ip=>ip.address), ipv6:ips.filter(ip=>ip.family==='IPv6').map(ip=>ip.address) });
    }
    const now = Date.now(), timestamp = new Date(now).toISOString();
    const elapsed = this.previous ? (now-this.previous.now)/1000 : 0;
    const trafficBatch = elapsed > 0 && elapsed < 15 ? { type:'traffic', timestamp, elapsed, flows:trafficDelta(counters,this.previous.counters) } : null;
    this.previous = { now, counters };
    return { timestamp, computer:hostname(), adapters, connections, processes, processDetails:{}, hosts:hosts.split(/\r?\n/),
      routes:[], neighbors:[], issues:[], collectionSources:{}, trafficBatch };
  }
  stop() { this.previous = null; }
}
