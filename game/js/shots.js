const stages={start:0,turning:2,late:5,breathe:6};
export function shotMode(){const q=new URLSearchParams(location.search),mode=stages[q.get('shot')]===undefined?'start':q.get('shot');const raw=Number(q.get('seed')||1);return{mode,seed:Number.isFinite(raw)?raw:1,stage:stages[mode]}}
