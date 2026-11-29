import {lerp,clamp} from './easing.js';
export const stages=[['#1a1f3d','#5a416d'],['#1b2040','#51385f'],['#1b1b3b','#482f55'],['#17162f','#3d294a'],['#121225','#30203c'],['#0c0e1c','#21182d'],['#06070f','#12101d']];
const hex=s=>[parseInt(s.slice(1,3),16),parseInt(s.slice(3,5),16),parseInt(s.slice(5,7),16)];
const stageAt=n=>stages[Math.max(0,Math.min(6,Number.isFinite(n)?Math.floor(n):0))];
export const stageColors=(n=0,blend=0)=>{const pair=stageAt(n),a=hex(pair[0]),b=hex(pair[1]);return `rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],clamp(blend)))).join(',')})`};
export const horizon=(n=0,blend=0)=>{const a=hex(stageAt(n)[1]);return `rgb(${a.map(v=>Math.round(lerp(v,5,clamp(blend)))).join(',')})`};
