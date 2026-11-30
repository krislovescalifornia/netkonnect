import test from 'node:test';
import assert from 'node:assert/strict';
import {parseNettop, trafficDelta} from '../lib/mac-collector.mjs';

const report = (rx,tx) => parseNettop([
  ',state,bytes_in,bytes_out,','My App.234,,99999,333,',
  'tcp4 *:22<->*:*,Listen,,,',
  `tcp6 fe80::1%en0.22<->fe80::2%en0.3000,Established,${rx},${tx},`,
  'udp4 10.0.0.2:2222<->10.0.0.1:53,,10,20,'
].join('\n'));
test('Mac socket samples preserve owner, address family, ports and byte deltas',()=>{
  const first=report(250,75), second=report(280,85);
  assert.equal(first.connections.length,3);
  assert.equal(first.connections[1].remoteAddress,'fe80::2%en0');
  assert.equal(first.connections[1].remotePort,3000);
  assert.equal(first.connections[2].app,'My App');
  const flows=trafficDelta(second.counters,first.counters);
  assert.equal(flows.length,1);
  assert.equal(flows[0].receivedBytes,30);
  assert.equal(flows[0].sentBytes,10);
  assert.deepEqual(trafficDelta(first.counters,new Map()),[]);
  assert.deepEqual(trafficDelta(first.counters,second.counters),[]);
});
