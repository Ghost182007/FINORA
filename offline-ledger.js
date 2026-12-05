// Pure operation-based sync. Monetary values and record IDs are unchanged.
const stable = x => Array.isArray(x) ? x.map(stable) : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])) : x;
export const same = (a,b) => JSON.stringify(stable(a??null))===JSON.stringify(stable(b??null));
export function diff(before,after){
  const a=new Map(before.map(x=>[x.id,x])),b=new Map(after.map(x=>[x.id,x]));
  return [...new Set([...a.keys(),...b.keys()])].filter(id=>!same(a.get(id),b.get(id))).map(id=>({id,before:a.get(id)??null,after:b.get(id)??null}));
}
export function applyPatch(base,patch,strict=true){
  const m=new Map(base.map(x=>[x.id,x]));
  for(const p of patch){const current=m.get(p.id)??null;
    if(same(current,p.after))continue;
    if(strict&&!same(current,p.before))throw Error('Conflict: the same transaction changed on another device.');
    if(p.after===null)m.delete(p.id);else m.set(p.id,p.after);
  }
  return [...m.values()];
}
export function overlay(state){return state.queue.reduce((xs,b)=>applyPatch(xs,b.patch,false),state.base);}
