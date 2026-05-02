import type { StatKey } from '../data/gameData';
export const statKeys:StatKey[]=['precision','strength','perception','mobility','durability','adaptability','communication','social'];
export function scoreStats(actual:Record<StatKey,number>, req:Record<StatKey,number>){
  return Math.min(100, statKeys.reduce((sum,k)=>{const gap=actual[k]-req[k];if(gap>=0) return sum+12.5+Math.min(gap*0.5,2); return sum+Math.max(12.5-Math.abs(gap)*4,0);},0));
}
