import {useId, useLayoutEffect, useRef, useState} from "react";
import {lensMap} from "./field";

// This filter acts on the rendered backdrop, never the text or the hit targets.
export function OpticalEdge() {
  const id = "edge" + useId().replace(/[^a-z0-9]/gi, "");
  const svg = useRef<SVGSVGElement>(null);
  const [field, setField] = useState<{url:string;scale:number;w:number;h:number}>();
  useLayoutEffect(() => {
    const host = svg.current?.parentElement;
    if (!host) return;
    let timer = 0;
    const update = () => {
      const w = host.offsetWidth, h = host.offsetHeight;
      if (w < 8 || h < 8) return;
      const r = Math.min(w/2,h/2,host.matches(".titlebar") ? h/2 : host.matches(".tray-menu-card") ? 18 : 25);
      try {
        setField({...lensMap(w,h,r,"panel"), w,h});
        host.style.setProperty("--optical-edge", "url(#"+id+")");
      } catch {host.style.removeProperty("--optical-edge")}
    };
    update();
    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = window.setTimeout(update,75);
    });
    observer.observe(host);
    return () => {clearTimeout(timer);observer.disconnect();host.style.removeProperty("--optical-edge")};
  }, [id]);
  return <svg ref={svg} aria-hidden="true" focusable="false" className="edge-map" width="0" height="0">
    {field && <defs><filter id={id} x="0" y="0" width={field.w} height={field.h} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
      <feImage href={field.url} width={field.w} height={field.h} preserveAspectRatio="none" result="edge"/>
      <feDisplacementMap in="SourceGraphic" in2="edge" xChannelSelector="R" yChannelSelector="G" scale={field.scale*.88}/>
    </filter></defs>}
  </svg>;
}

// Two small textures are shared by all controls instead of a canvas per button.
export function ControlLenses() {
  const [maps,setMaps] = useState<{id:string; url:string; amount:number}[]>([]);
  useLayoutEffect(() => {
    try {
      setMaps([
        {id:"glass-key",url:lensMap(44,44,21,"action").url,amount:7},
        {id:"glass-action",url:lensMap(156,40,17,"action").url,amount:9},
      ]);
    } catch { /* The CSS surface remains readable without canvas support. */ }
  },[]);
  return <svg width="0" height="0" style={{position:"fixed",pointerEvents:"none"}} aria-hidden="true" focusable="false">
    <defs>{maps.map(({id,url,amount}) =>
      <filter key={id} id={id} x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feImage href={url} x="0%" y="0%" width="100%" height="100%" preserveAspectRatio="none" result="edge"/>
        <feDisplacementMap in="SourceGraphic" in2="edge" xChannelSelector="R" yChannelSelector="G" scale={amount}/>
      </filter>)}</defs>
  </svg>;
}
