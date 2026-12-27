import { useId, useLayoutEffect, useRef, useState } from 'react'
import { lensMap } from './field'
import { SceneDefs, printId } from './scene'
import './glass10.css'
export type StudioGlassPrefs={theme:'light'|'dark';solid:boolean;reducedMotion:boolean}
type Kind='hero'|'rail'|'action'|'panel'
/** Install once as the shell's first child. This normalized scene is the sole input to both lenses. */
export function StudioBackdrop({prefs}:{prefs:StudioGlassPrefs}){
 return <svg className="studio10-backdrop" data-tone={prefs.theme} data-solid={prefs.solid||undefined} aria-hidden="true" focusable="false" viewBox="0 0 1600 1000" preserveAspectRatio="none">
  {!prefs.solid&&<><SceneDefs theme={prefs.theme}/><use href={'#'+printId} width="1600" height="1000"/></>}
 </svg>
}
type Geo={x:number;y:number;w:number;h:number;vw:number;vh:number;radius:number;url:string;scale:number;accent:boolean}
function Lens({kind,prefs}:{kind:Kind;prefs:StudioGlassPrefs}){
 const id='studio10lens'+useId().replace(/[^A-Za-z0-9_-]/g,''),host=useRef<HTMLSpanElement>(null)
 const [g,set]=useState<Geo|null>(null)
 useLayoutEffect(()=>{
  const el=host.current;if(!el)return
  const backdrop=el.closest('.studio-shell')?.querySelector('.studio10-backdrop')
  if(!backdrop)return
  let frame=0,dead=false,visible=true,pending=0,shape='',field:ReturnType<typeof lensMap>|undefined
  const update=()=>{
    frame=0;if(dead||!visible||document.hidden)return
    const rect=el.getBoundingClientRect(),scene=backdrop.getBoundingClientRect()
    if(rect.width<3||rect.height<3||!scene.width||!scene.height||rect.right<0||rect.left>innerWidth||rect.bottom<0||rect.top>innerHeight)return
    const w=rect.width,h=rect.height,rad=parseFloat(getComputedStyle(el.parentElement!).borderTopLeftRadius)
    const radius=Math.min(Math.max(2,Number.isFinite(rad)?rad:kind==='hero'?28:16),w/2,h/2),key=[w,h,radius].join('/')
    if(key!==shape){try{field=lensMap(w,h,radius,kind);shape=key}catch{field=undefined;set(null);return}}
    if(!field)return
    const n:Geo={x:scene.x-rect.x,y:scene.y-rect.y,w,h,vw:scene.width,vh:scene.height,radius,accent:kind==='action'&&el.parentElement?.dataset.glassAccent==='true',...field}
    set(prev=>prev&&(['x','y','w','h','vw','vh','radius','url','accent'] as const).every(k=>prev[k]===n[k])?prev:n)
  }
  const queue=()=>{if(visible&&!document.hidden&&!frame)frame=requestAnimationFrame(update)}
  // Map regeneration is bounded and coalesced while the window edge is being dragged.
  const resize=()=>{clearTimeout(pending);pending=window.setTimeout(queue,64)}
  const onVisible=()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0}else queue()}
  const ro=new ResizeObserver(resize);ro.observe(el);ro.observe(backdrop)
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)queue()});io.observe(el)
  // Scrolling a sibling list leaves the panel and its sampling coordinates fixed.
  const scroll=(event:Event)=>{
    if(event.target===document || (event.target instanceof Element && event.target.contains(el)))queue()
  }
  queue();window.addEventListener('scroll',scroll,{capture:true,passive:true});window.addEventListener('resize',resize);document.addEventListener('visibilitychange',onVisible)
  return()=>{dead=true;cancelAnimationFrame(frame);clearTimeout(pending);ro.disconnect();io.disconnect();window.removeEventListener('scroll',scroll,true);window.removeEventListener('resize',resize);document.removeEventListener('visibilitychange',onVisible)}
 },[kind])
 return <span ref={host} className="studio10-layer" data-kind={kind} data-tone={prefs.theme} data-motion={prefs.reducedMotion?'still':'on'} aria-hidden="true">
  {g&&<svg className="studio10-lens size-full" focusable="false" width="100%" height="100%" viewBox={'0 0 '+g.w+' '+g.h} preserveAspectRatio="none">
    <defs><filter id={id} x="-36" y="-36" width={g.w+72} height={g.h+72} filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
      <feImage x="0" y="0" width={g.w} height={g.h} preserveAspectRatio="none" href={g.url} result="normals"/>
      <feDisplacementMap in="SourceGraphic" in2="normals" scale={g.scale} xChannelSelector="R" yChannelSelector="G"/>
    </filter></defs>
    <g filter={'url(#'+id+')'}><use href={'#'+printId} x={g.x} y={g.y} width={g.vw} height={g.vh}/>{g.accent&&<use href="#oplus-r10-dyed-core" x={-14} y={-14} width={g.w+28} height={g.h+28} opacity=".83"/>}{kind==='rail'&&<use href="#oplus-r10-selected-core" x={-9} y={-9} width={g.w+18} height={g.h+18} opacity=".83"/>}</g>
  </svg>}
 </span>
}
/** Insert before live content in the selected tab, device card, next-step panel or affirmative action. */
export function GlassLayer(p:{kind:Kind;prefs:StudioGlassPrefs}){
 if(p.prefs.solid)return <span className="studio10-solid" data-tone={p.prefs.theme} aria-hidden="true"/>
 return <Lens {...p}/>
}
