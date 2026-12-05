import {dateKey,normalizeWallet,calculate,validate} from './engine.js?v=23';
export function splitRecords(total,people,wallet,note,date,id,created=Date.now()){
 if(!Number.isSafeInteger(total)||total<=0||!people.length||new Set(people).size!==people.length||people.some(n=>!n.trim())||total<people.length+1)throw Error('Enter unique names and enough money for each share.');
 const count=people.length+1,share=Math.floor(total/count),remainder=total%count;
 const common={wallet:normalizeWallet(wallet),note,date,created,deleted:false,to:'',due:'',category:'',person:'',group:id};
 return [{...common,id:id+'-0',type:'expense',amount:share+remainder,category:'Other'},...people.map((person,i)=>({...common,id:id+'-'+(i+1),type:'lend',amount:share,person}))];
}
export function periodSummary(entries,start,end){const rows=entries.filter(t=>!t.deleted&&dateKey(t.date)>=start&&dateKey(t.date)<=end);return {rows,...calculate(rows)};}
export function renameWallet(entries,from,to){from=normalizeWallet(from);to=normalizeWallet(to);if(!to||from===to||['Cash','Bank / UPI'].includes(from)||['Cash','Bank / UPI'].includes(to)||entries.some(t=>[t.wallet,t.to].map(normalizeWallet).includes(to)))throw Error('Choose a new, unique custom wallet name.');const next=entries.map(t=>({...t,wallet:normalizeWallet(t.wallet)===from?to:t.wallet,to:normalizeWallet(t.to)===from?to:t.to}));validate(next);return next;}
export function nextMonth(key,day){const [y,m]=key.split('-').map(Number);const last=new Date(y,m+1,0).getDate();return dateKey(new Date(y,m,Math.min(day,last)));}
