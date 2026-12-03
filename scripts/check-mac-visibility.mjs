import {app} from 'electron';
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {setTimeout as wait} from 'node:timers/promises';

export async function checkMacVisibility(window,run,output){
  const until=async(condition,message)=>{
    const end=Date.now()+5000;
    while(Date.now()<end){if(await condition())return;await wait(25);}
    assert.fail(message);
  };
  await until(()=>run("!!document.querySelector('.resident-walk')"),'City must load');
  await run(`(async()=>{
    const {CityCanvas}=await import('/city-canvas.js'),paint=CityCanvas.prototype.paint;
    const svg=document.querySelector('.application-city'),el=svg.querySelector('.resident-walk');
    window.probe={total:0,frames:[],svg,el};
    CityCanvas.prototype.paint=function(...args){
      const result=paint.apply(this,args);probe.total++;
      if(this.svg===svg){
        if(!probe.painter){probe.painter=this;probe.actor=this.nodes.get(el);}
        probe.frames.push({clock:this.time,wall:Date.now(),at:performance.now()});
      }
      return result;
    };
  })()`);
  await until(()=>run('probe.frames.length>10'),'City must animate before hiding');
  const suspended=()=>run("document.body.classList.contains('visual-suspended')");
  const cycles=[];
  for(const [action,conceal,reveal] of [
    ['minimize',()=>window.minimize(),()=>window.restore()],
    ['hide window',()=>window.hide(),()=>window.show()],
    ['hide app',()=>app.hide(),()=>app.show()]
  ]){
    conceal();
    await until(suspended,action+' did not suspend');
    assert.ok(window.isMinimized()||!window.isVisible()||app.isHidden());
    const frozen=await run('({total:probe.total,clock:probe.painter.time})');
    await wait(4500); // Includes two normal traffic polls.
    const hiddenPaints=await run('probe.total')-frozen.total;
    assert.equal(hiddenPaints,0,action+' painted in the background');
    await run('probe.frames.length=0');
    const start=Date.now();reveal();
    await until(()=>run('probe.frames.length>0'),action+' did not resume');
    await wait(1200);
    const sample=await run(`(()=>{
      const f=probe.frames,gaps=f.slice(1).map((v,i)=>v.at-f[i].at).sort((a,b)=>a-b);
      return {first:f[0],last:f.at(-1),frames:f.length,p95:gaps[Math.floor(gaps.length*.95)],
        retained:probe.svg.isConnected&&probe.painter.nodes.get(probe.el)===probe.actor&&probe.el.isConnected};
    })()`);
    const resumeMs=sample.first.wall-start,clockStepMs=sample.first.clock-frozen.clock;
    const paintsPerSecond=(sample.frames-1)*1000/(sample.last.at-sample.first.at);
    assert.ok(sample.retained&&clockStepMs>=0&&clockStepMs<80,action+' lost animation continuity');
    assert.ok(resumeMs<700&&paintsPerSecond>50&&sample.p95<25,action+' resumed slowly');
    // Sample the visible street and construction band after the native restore
    // animation settles. This also catches a canvas that repaints a frozen pose.
    const clip=await run(`(()=>{const r=probe.svg.getBoundingClientRect();return {
      x:Math.ceil(r.left)+2,y:Math.ceil(r.top+r.height*.55),
      width:Math.floor(r.width)-4,height:Math.floor(r.height*.24)};})()`);
    const before=(await window.webContents.capturePage(clip)).toBitmap();
    await wait(450);
    const after=(await window.webContents.capturePage(clip)).toBitmap();
    assert.equal(after.length,before.length);
    let movingPixels=0;
    for(let i=0;i<before.length;i+=4){
      if(Math.abs(before[i]-after[i])+Math.abs(before[i+1]-after[i+1])+Math.abs(before[i+2]-after[i+2])>50)movingPixels++;
    }
    assert.ok(movingPixels>20,action+' did not restore visible street activity');
    cycles.push({action,hiddenPaints,resumeMs,clockStepMs,paintsPerSecond,p95PaintIntervalMs:sample.p95,movingPixels});
  }
  await run("document.querySelector('[data-action=pause]').click()");
  window.minimize();await until(suspended,'Paused window did not suspend');window.restore();
  await until(async()=>!(await suspended()),'Paused window did not restore');
  await wait(250);
  const pausedClock=await run('probe.painter.time');await wait(650);
  assert.equal(await run('probe.painter.time'),pausedClock,'Restore overrode user pause');
  await writeFile(output,JSON.stringify({cycles,userPausePreserved:true},null,2));
  console.log('MAC_VISIBILITY_OK',JSON.stringify(cycles));
}
