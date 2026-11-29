export const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
export const smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
export const cubicInOut=t=>{t=clamp(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
export const sineInOut=t=>(1-Math.cos(clamp(t)*Math.PI))/2;
export const lerp=(a,b,t)=>a+(b-a)*t;
export const damp=(a,b,rate,dt)=>lerp(a,b,1-Math.exp(-rate*dt));
