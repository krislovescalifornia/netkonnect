// Side-profile ink-and-watercolor illustrations. Frames are measured alpha
// bounds, not equal thirds: keep mirrors and bumpers intact when clipping.
export const TRUCK_ART={"pickup":{"size":[2172,724],"frames":[[30,74,677,303],[751,74,677,303],[1474,74,677,303]],"clips":[[30,74,677,303],[752,74,676,303],[1474,74,677,303]],"empty":{"size":[2172,724],"frames":[[30,386,677,303],[751,386,677,303],[1474,386,677,303]],"clips":[[30,411,677,278],[751,410,677,279],[1474,410,677,279]]}},"microvan":{"size":[1536,1024],"frames":[[17,227,502,263],[520,227,498,264],[1019,227,500,264]],"clips":[[17,227,502,263],[520,227,498,264],[1019,227,500,264]],"empty":{"size":[1536,1024],"frames":[[17,536,502,263],[520,535,498,264],[1019,535,500,264]],"clips":[[17,537,502,262],[520,536,497,263],[1019,537,500,262]]}},"cargo-van":{"size":[1536,1024],"frames":[[20,193,492,266],[526,192,491,267],[1021,192,496,267]],"clips":[[20,193,492,266],[526,192,491,267],[1021,192,496,267]],"empty":{"size":[1536,1024],"frames":[[20,578,492,266],[526,577,491,267],[1021,577,496,267]],"clips":[[20,578,492,266],[526,578,491,266],[1021,578,496,266]]}},"box-truck":{"size":[1536,1024],"frames":[[15,206,501,263],[516,207,502,263],[1020,206,507,263]],"clips":[[15,207,501,262],[516,207,501,263],[1020,207,507,262]],"empty":{"size":[1536,1024],"frames":[[15,587,501,263],[516,587,502,263],[1020,587,507,263]],"clips":[[15,587,501,263],[516,587,502,263],[1020,587,507,263]]}},"rigid-truck":{"size":[1536,1024],"frames":[[13,206,508,228],[536,206,477,228],[1039,205,489,230]],"clips":[[13,206,508,228],[536,206,477,228],[1039,205,489,230]],"empty":{"size":[1536,1024],"frames":[[13,598,508,228],[536,598,477,228],[1039,596,489,230]],"clips":[[13,601,507,225],[536,602,477,224],[1039,601,489,225]]}},"semi":{"size":[1536,1024],"frames":[[73,235,392,151],[594,236,379,150],[1069,235,414,151]],"clips":[[74,236,391,150],[595,237,378,149],[1069,235,413,151]],"empty":{"size":[1536,1024],"frames":[[73,606,392,151],[594,607,379,150],[1069,606,414,151]],"clips":[[73,606,392,151],[594,607,379,150],[1069,606,414,151]]}},"double-semi":{"size":[1536,1024],"frames":[[29,258,481,156],[525,258,486,156],[1021,256,505,158]],"clips":[[29,258,481,156],[525,258,486,156],[1021,256,505,158]],"empty":{"size":[1536,1024],"frames":[[29,621,481,156],[525,621,486,156],[1021,619,505,158]],"clips":[[29,623,480,154],[525,622,486,155],[1022,621,504,156]]}}};
export const TRUCK_ASSETS=Object.entries(TRUCK_ART).flatMap(([id,art])=>[
  `artwork/trucks/${id}.png`,...(art.empty?[`artwork/trucks/${id}-empty.png`]:[]),
  ...art.frames.flatMap((_,i)=>[`artwork/trucks/traffic/${id}-${i}.png`,...(art.empty?[`artwork/trucks/traffic/${id}-empty-${i}.png`]:[])])
]);

function sprite(id,art,variant,width) {
  const [x,y,w,h]=art.frames[variant],padding=2;
  const height=(h+2*padding)*width/(w+2*padding);
  // Baseline matches the other transport tiers, including mirrored downloads.
  return `<image data-art-source="artwork/trucks/${id}.png" href="artwork/trucks/traffic/${id}-${variant}.png" x="${-width/2}" y="${11-height}" width="${width}" height="${height}"/>`;
}

export function illustratedTruck(spec,appearance) {
  const art=TRUCK_ART[spec.id],variant=appearance%art.frames.length,width=spec.width-2;
  const loaded=sprite(spec.id,art,variant,width);
  // Every tier has freight painted into its bed or recessed cargo bay. The
  // registered empty counterpart retains the vehicle throughout unloading.
  return art.empty?{body:sprite(spec.id+'-empty',art.empty,variant,width),cargo:loaded}:{body:loaded,cargo:''};
}
