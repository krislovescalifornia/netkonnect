// Production canvas review of the reported regional-city scale and air cargo.
import {app,BrowserWindow} from 'electron';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {createLivingCityPreview} from './preview-living-city.mjs';
const out=resolve('test-results/vehicle-scale');
app.setPath('userData',resolve(out,'profile'));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
app.whenReady().then(async()=>{
  await mkdir(out,{recursive:true});
  const server=createLivingCityPreview();await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const win=new BrowserWindow({show:false,width:1400,height:1000,webPreferences:{sandbox:true,contextIsolation:true,nodeIntegration:false,offscreen:true,backgroundThrottling:false}});
  const run=code=>win.webContents.executeJavaScript(code),errors=[],reports=[];
  win.webContents.on('console-message',e=>{if(e.level==='error'||e.level===3)errors.push(e.message);});
  const capture=async name=>{await wait(200);await writeFile(resolve(out,name+'.png'),(await win.webContents.capturePage()).toPNG());};
  try{
    await win.loadURL(`http://127.0.0.1:${server.address().port}/living-preview`);
    await run(`livingPreview.setStages([11,11]);document.querySelector('#motion').click();window.qa={a:livingPreview.animator};void 0;`);
    for(const [label,width] of [['desktop',1400],['compact',820]]){
      win.setSize(width,1000);await wait(500);
      await run(`for(const [key,lane] of qa.a.queue.lanes){lane.vehicles=key.endsWith('|download')?['helicopter','tiltrotor','rigid-truck'].map((type,i)=>({id:100+i,type,incoming:true,started:qa.a.queue.now-12000*(.25+i*.13),arrives:qa.a.queue.now+12000*(.75-i*.13)})):[];}qa.a.draw();`);
      // Wait for canvas-owned image loading and repaint, rather than just DOM images.
      await wait(1600);await run('qa.a.draw()');await capture(label+'-loaded');
      const loaded=await run(`[...document.querySelectorAll('.incoming-fleet')].map(g=>({type:g.dataset.transport,cargo:+g.querySelector('.vehicle-cargo').getAttribute('opacity'),images:[...g.querySelector('.vehicle-cargo').querySelectorAll('image')].map(i=>i.getAttribute('href'))}))`);
      assert.equal(loaded.length,6);assert.ok(loaded.every(v=>v.cargo===1&&v.images.length));
      const envelopes=await run(`[...document.querySelectorAll('.living-crane-pixels')].map(n=>({id:n.dataset.craneDesign,height:+n.getAttribute('height')}))`);
      for(const crane of envelopes.filter(c=>['teal-spider','coral-truck','cobalt-mobile','orange-crawler'].includes(c.id)))assert.ok(crane.height<=96);
      await run(`qa.a.queue.now+=6000;qa.a.draw()`);await wait(300);await capture(label+'-delivered');
      const unloaded=await run(`[...document.querySelectorAll('.incoming-fleet')].map(g=>+g.querySelector('.vehicle-cargo').getAttribute('opacity'))`);
      assert.ok(unloaded.every(n=>n===0));reports.push({label,loaded,envelopes});
    }
    assert.deepEqual(errors,[]);await writeFile(resolve(out,'results.json'),JSON.stringify({reports,errors},null,2));
    console.log('VEHICLE_SCALE_CARGO_OK');
  }finally{win.destroy();await new Promise(r=>server.close(r));app.quit();}
}).catch(error=>{console.error(error);app.exit(1);});
