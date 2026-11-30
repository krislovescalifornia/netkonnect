// Register imagegen loaded/empty sheets without repainting their artwork.
// Run with Electron, then build-activity-sprites.mjs for runtime textures.
import {app,nativeImage} from 'electron';
import {readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {TRUCK_ART} from '../public/truck-art.js';
import {FLEET_ART} from '../public/artwork/manifest.js';
app.setPath('userData',resolve('test-results/cargo-registration-profile'));
app.whenReady().then(async()=>{
  const {entries}=JSON.parse(await readFile('public/artwork/integrated-cargo-prompts.json','utf8'));
  const clipped=[];
  for(const {id,folder} of entries){
    const image=nativeImage.createFromPath(resolve('public/artwork',folder,id+'.png'));
    const {width,height}=image.getSize(),pixels=image.toBitmap();
    const alpha=(x,y)=>pixels[(y*width+x)*4+3];
    const seam=(axis,target,radius)=>{
      let best=Infinity,edge=target,count=Infinity;
      for(let n=Math.round(target-radius);n<=target+radius;n++){
        let sum=0;for(let p=0;p<(axis==='x'?height:width);p++)if(alpha(axis==='x'?n:p,axis==='x'?p:n)>96)sum++;
        const score=sum+Math.abs(n-target)*.001;
        if(score<best){best=score;edge=n;count=sum;}
      }
      if(count)clipped.push(`${id}: ${axis} gutter cuts ${count} pixels`);return edge;
    };
    const columns=[0,seam('x',width/3,width*.035),seam('x',width*2/3,width*.035),width];
    const rows=[0,seam('y',height/2,height*.13),height];
    const bounds=(col,row)=>{
      let x0=columns[col+1],x1=columns[col],y0=rows[row+1],y1=rows[row];
      for(let y=rows[row];y<rows[row+1];y++)for(let x=columns[col];x<columns[col+1];x++)if(alpha(x,y)>64){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}
      return [x0,y0,x1-x0+1,y1-y0+1];
    };
    const art={size:[width,height],frames:[],clips:[],empty:{size:[width,height],frames:[],clips:[]}};
    for(let col=0;col<3;col++){
      const a=bounds(col,0),b=bounds(col,1),x=Math.min(a[0],b[0]);
      const w=Math.max(a[0]+a[2],b[0]+b[2])-x,h=Math.max(a[3],b[3]);
      art.frames.push([x,a[1]+a[3]-h,w,h]);art.clips.push(a);
      art.empty.frames.push([x,b[1]+b[3]-h,w,h]);art.empty.clips.push(b);
    }
    (folder==='trucks'?TRUCK_ART:FLEET_ART)[id]=art;
    console.log(id,JSON.stringify({columns,rows,frames:art.frames}));
  }
  assert.deepEqual(clipped,[],'Atlas gutters must not cut painted pixels');
  for(const [file,name,table] of [['public/truck-art.js','TRUCK_ART',TRUCK_ART],['public/artwork/manifest.js','FLEET_ART',FLEET_ART]]){
    const text=await readFile(file,'utf8');
    await writeFile(file,text.replace(new RegExp('export const '+name+'=.*?;'), 'export const '+name+'='+JSON.stringify(table)+';'));
  }
  app.quit();
}).catch(error=>{console.error(error);app.exit(1);});
