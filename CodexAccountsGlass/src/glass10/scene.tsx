import {memo} from 'react'
import darkPlate from './plate-dark.webp'
import lightPlate from './plate-light.webp'
/** One studio-owned plate: offline baked folded light, a shallow diagonal seam and a caustic ellipse.
 *  See bake-plate.cjs for its full editable authoring source. No OS capture, DOM snapshots or remote asset. */
export const printId='oplus-r10-studio-print'
export const SceneDefs=memo(function SceneDefs({theme}:{theme:'dark'|'light'}){
 return <defs><symbol id={printId} viewBox="0 0 1536 960" preserveAspectRatio="none">
  <image href={theme==='dark'?darkPlate:lightPlate} width="1536" height="960" preserveAspectRatio="none"/>
 </symbol><symbol id="oplus-r10-dyed-core" viewBox="0 110 755 480" preserveAspectRatio="none"><image href={darkPlate} width="1536" height="960" preserveAspectRatio="none"/></symbol><symbol id="oplus-r10-selected-core" viewBox="0 104 690 420" preserveAspectRatio="none"><image href={theme==='dark'?darkPlate:lightPlate} width="1536" height="960" preserveAspectRatio="none"/></symbol></defs>
})
