export function GrowingPlant() {
  return <svg className="partner-growing-plant" viewBox="0 0 500 700" fill="none" aria-hidden="true">
    <path className="plant-stem" d="M250 700 C240 560 272 470 250 345 C240 235 280 150 264 60" />
    {[{x:250,y:580,r:-35},{x:250,y:510,r:145},{x:251,y:440,r:-45},{x:254,y:365,r:140},{x:251,y:285,r:-35},{x:261,y:210,r:140},{x:264,y:135,r:-45}].map((leaf,i) => <g key={i} transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.r})`}><path className={`plant-leaf plant-leaf-${i}`} d="M0 0 C30 -90 108 -108 140 -106 C120 -32 62 14 0 0Z" /><path className={`plant-vein plant-leaf-${i}`} d="M0 0 Q70 -55 140 -106" /></g>)}
  </svg>;
}