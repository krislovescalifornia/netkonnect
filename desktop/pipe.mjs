import { tmpdir } from 'node:os';
import { basename } from 'node:path';
import net from 'node:net';
import { randomBytes, timingSafeEqual } from 'node:crypto';
import { readFile, writeFile, rename, chmod } from 'node:fs/promises';
import { join } from 'node:path';
import {StringDecoder} from 'node:string_decoder';

export const MAX_FRAME = 24 * 1024 * 1024;
export function isCompanionPipe(path) {
  if (typeof path !== 'string') return false;
  if (process.platform === 'darwin') return /^nk-[a-f0-9]{32}$/.test(basename(path)) && path === join(tmpdir(), basename(path));
  return /^\\\\\.\\pipe\\netkonnect-[a-f0-9]+$/i.test(path);
}
export const pipeName = () => process.platform === 'darwin' ? join(tmpdir(), 'nk-' + randomBytes(16).toString('hex')) : `\\\\.\\pipe\\netkonnect-${randomBytes(16).toString('hex')}`;
const equal = (a, b) => typeof a === 'string' && a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));
export async function writeEndpoint(directory, endpoint) {
  const file = join(directory, 'companion.json');
  await writeFile(file + '.tmp', JSON.stringify(endpoint), { mode: 0o600 });
  await rename(file + '.tmp', file);
  await chmod(file, 0o600);
}
export async function readEndpoint(directory) {
  const data = JSON.parse(await readFile(join(directory, 'companion.json'), 'utf8'));
  if (!isCompanionPipe(data.pipe) || !/^[a-f0-9]{64}$/.test(data.token)) throw new Error('Invalid local companion endpoint.');
  return data;
}
export function servePipe(endpoint, dispatch) {
  const sockets = new Set();
  const server = net.createServer(socket => {
    sockets.add(socket); socket.on('error', () => {}); socket.once('close', () => sockets.delete(socket));
    socket.setTimeout(25000, () => socket.destroy());
    let input = '', bytes = 0, handled = false;const decoder=new StringDecoder('utf8');
    socket.on('data', async chunk => {
      if (handled) return;
      bytes += chunk.length; if (bytes > 128 * 1024) { socket.destroy(); return; }
      input += decoder.write(chunk);
      const end = input.indexOf('\n'); if (end < 0) return; handled = true;
      try {
        const request = JSON.parse(input.slice(0, end));
        if (!equal(request.token, endpoint.token)) throw new Error('Local companion access denied.');
        const result = await dispatch(request.method, request.params);
        const output = JSON.stringify({ result });
        if (Buffer.byteLength(output) > MAX_FRAME) throw new Error('Result exceeds the local IPC limit. Narrow the date range.');
        socket.end(output + '\n');
      } catch (error) { socket.end(JSON.stringify({ error: error.message }) + '\n'); }
    });
  });
  server.maxConnections = 32;
  return { server, close: () => new Promise(resolve => { for (const socket of sockets) socket.destroy(); server.close(resolve); }) };
}
export async function callCompanion(directory, method, params = {}) {
  const data=JSON.parse(await callCompanionText(directory,method,params));
  if(data.error)throw new Error(data.error);
  return data.result;
}

// Preserve the authenticated JSON reply for the desktop bridge. High-volume
// snapshots need not be decoded and re-encoded on the window's main process.
// Consumers of this form must check the same {result}/{error} envelope.
export async function callCompanionText(directory, method, params = {}) {
  const endpoint = await readEndpoint(directory);
  return new Promise((resolve, reject) => {
    const socket = net.createConnection(endpoint.pipe); const parts=[];let bytes=0,complete=false;const decoder=new StringDecoder('utf8');
    socket.setTimeout(20000, () => socket.destroy(new Error('The tray companion did not respond.')));
    socket.on('error', reject);
    socket.once('connect', () => socket.write(JSON.stringify({ token: endpoint.token, method, params }) + '\n'));
    socket.on('data', chunk => {
      bytes += chunk.length; if (bytes > MAX_FRAME) { socket.destroy(new Error('Local result is too large.')); return; }
      const part=decoder.write(chunk),end=part.indexOf('\n');
      if(end<0){parts.push(part);return;}
      parts.push(part.slice(0,end));complete=true;socket.destroy();resolve(parts.join(''));
    });
    socket.once('end', () => { if (!complete) reject(new Error('The tray companion closed the request.')); });
  });
}
