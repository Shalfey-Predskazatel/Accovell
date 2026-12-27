const recent=new Map<string,{url:string;scale:number}>()
/** Bounded, theme-independent RG displacement texture. Logical distances are CSS px (not screen pixels). */
export function lensMap(w:number,h:number,r:number,kind:'hero'|'rail'|'action'|'panel'){
 const key=[kind,w,h,r].join('/'),prior=recent.get(key);if(prior){recent.delete(key);recent.set(key,prior);return prior}
 const scale={hero:52,rail:40,panel:46,action:32}[kind],depth={hero:31,rail:24,panel:27,action:19}[kind],bevel=Math.min(kind==='hero'?29:kind==='panel'?24:kind==='action'?12:16,h*.47,r*1.35)
 const k=Math.min(1.2,700/w,300/h,Math.sqrt(145000/(w*h)))
 const cv=document.createElement('canvas');cv.width=Math.max(2,Math.round(w*k));cv.height=Math.max(2,Math.round(h*k))
 const ctx=cv.getContext('2d');if(!ctx)throw new Error('No local texture support')
 const im=ctx.createImageData(cv.width,cv.height),a=im.data
 for(let iy=0;iy<cv.height;iy++)for(let ix=0;ix<cv.width;ix++){
  const x=(ix+.5)*w/cv.width-w/2, y=(iy+.5)*h/cv.height-h/2
  const qx=Math.abs(x)-(w/2-r),qy=Math.abs(y)-(h/2-r),ex=Math.max(qx,0),ey=Math.max(qy,0),len=Math.hypot(ex,ey)
  const dist=r-len-Math.min(0,Math.max(qx,qy))
  const nx=Math.sign(x)*(len>1e-5?ex/len:+(qx>qy)),ny=Math.sign(y)*(len>1e-5?ey/len:+(qy>=qx))
  const sin=Math.max(0,Math.min(.968,1-Math.max(0,dist)/bevel)),out=sin===0?0:Math.asin(sin)-Math.asin(sin/1.49)
  const shift=Math.min(scale*.48,Math.tan(out)*depth)
  const sx=nx*shift-(x/w)*4.2,sy=ny*shift-(y/h)*2.7
  const n=(iy*cv.width+ix)*4
  a[n]=128+255*sx/scale;a[n+1]=128+255*sy/scale;a[n+2]=128;a[n+3]=255
 }
 ctx.putImageData(im,0,0);const answer={url:cv.toDataURL('image/png'),scale};recent.set(key,answer);if(recent.size>6){const oldest=recent.keys().next().value;if(oldest!==undefined)recent.delete(oldest)};return answer
}
