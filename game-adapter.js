import {sha,MAX_BYTES} from './cloud-wire.js';
const KEY='road-to-be-legend',SET=KEY+'-settings',BOOK=KEY+'-book',DAILY=KEY+'-daily',START=KEY+'-account-started',SAFETY=KEY+'-before-cloud-v1';
const KEYS=[KEY,SET,BOOK,DAILY,START];
const FORMAT='road-to-be-legend-progress';
const plain=o=>!!o&&typeof o==='object'&&!Array.isArray(o)&&Object.getPrototypeOf(o)===Object.prototype;
const number=n=>typeof n==='number'&&Number.isFinite(n);
const word=(v,max=120)=>typeof v==='string'&&v.length<=max&&!/[\u0000-\u001f\u007f]/.test(v);
const obj=o=>plain(o);
const allowedNow=new Set(['intro','recruit','plan','week','event','outcome','write','record','day','wrote','recorded','gig','result','month','levelup','ending','carta','riv','tale','gema','tourend','after25','world','farewell']);
function safeTree(v,depth=0){
 if(depth>40)throw Error('Save too deeply nested');
 if(v===null||typeof v==='boolean'||number(v))return;
 if(typeof v==='string'){if(v.length>16000)throw Error('Save text too long');return}
 if(Array.isArray(v)){if(v.length>100000)throw Error('Save list too long');for(const x of v)safeTree(x,depth+1);return}
 if(!plain(v))throw Error('Invalid object');
 for(const [k,x] of Object.entries(v)){if(['__proto__','constructor','prototype'].includes(k)||k.length>160)throw Error('Unsafe save key');safeTree(x,depth+1)}
}
function validateCareer(s){
 if(s===null)return;
 if(!plain(s)||s.v!==1||!word(s.name,100)||!word(s.band,100)||!plain(s.now)||!allowedNow.has(s.now.k)||!Array.isArray(s.members)||!Array.isArray(s.songs)||!Array.isArray(s.plan)||s.plan.length!==(s.wv?7:4))throw Error('Invalid band career');
 for(const k of ['seed','m','wk','tier','tm','rm','en','fam','fans','tight','love','hype','voc','lirik','share','gigs','sid'])if(!number(s[k]))throw Error('Invalid career statistics');
 if(!Number.isInteger(s.m)||s.m<0||s.m>100000||!Number.isInteger(s.tier)||s.tier<1||s.tier>7)throw Error('Invalid career stage');
 for(const k of ['ilham','offers','shows','log'])if(!Array.isArray(s[k]))throw Error('Invalid career records');
 if(s.wv&&(!Number.isInteger(s.w)||s.w<0||s.w>3||!Array.isArray(s.work)||s.work.length!==5||!Array.isArray(s.wl)||!obj(s.gs)||!obj(s.gd)))throw Error('Invalid week');
 if(s.draft!=null&&(!obj(s.draft)||!word(s.draft.t,120)||!word(s.draft.g,60)||!word(s.draft.th,60)||!number(s.draft.p)||(globalThis.R?.GENRES&&!globalThis.R.GENRES[s.draft.g])||(globalThis.R?.THEMES&&!globalThis.R.THEMES[s.draft.th])))throw Error('Invalid unfinished song');
 if(s.rec!=null&&(!obj(s.rec)||!number(s.rec.id)||!number(s.rec.c)||!s.songs.some(x=>x?.id===s.rec.id)))throw Error('Invalid recording');
 if(['wrote','recorded'].includes(s.now.k)&&!s.songs.some(x=>x?.id===s.now.id))throw Error('Invalid song screen');
 for(const k of ['look','gear','fl','seen',...(s.wv?[]:['book'])])if(!obj(s[k]))throw Error('Invalid career data');
 for(const m of s.members)if(!obj(m)||!word(m.id,80)||!number(m.mood)||!number(m.skill)||(globalThis.R?.CAST&&!globalThis.R.CAST[m.id]))throw Error('Invalid band member');
 for(const x of s.songs)if(!obj(x)||!number(x.id)||!word(x.t,120)||!word(x.g,60)||!word(x.th,60)||!number(x.seed)||!number(x.q)||!number(x.p)||(globalThis.R?.GENRES&&!globalThis.R.GENRES[x.g])||(globalThis.R?.THEMES&&!globalThis.R.THEMES[x.th]))throw Error('Invalid song');
 if(globalThis.R?.E?.fix&&!globalThis.R.E.fix(JSON.parse(JSON.stringify(s))))throw Error('Invalid saved career');
}
function validateSettings(s){
 if(s===null)return;if(!plain(s))throw Error('Invalid settings');
 if(s.lang!==undefined&&![0,1].includes(s.lang))throw Error('Invalid language');
 if(s.ends!==undefined&&(!Array.isArray(s.ends)||s.ends.some(x=>!word(x,80))))throw Error('Invalid endings');
 for(const k of ['sound','hum','assist','buzz'])if(s[k]!==undefined&&typeof s[k]!=='boolean')throw Error('Invalid settings');
 if(s.fx!==undefined&&!['auto','full','low'].includes(s.fx))throw Error('Invalid visual settings');
 if(s.offset!==undefined&&(!number(s.offset)||Math.abs(s.offset)>200))throw Error('Invalid timing');
}
function validateBook(b){
 if(b===null)return;if(!plain(b))throw Error('Invalid collection');
 for(const k of ['songs','fits','tales','posters','seen'])if(b[k]!==undefined&&!plain(b[k]))throw Error('Invalid collection');
}
function validateDaily(d){
 if(d===null)return;if(!plain(d)||!plain(d.days)||Object.keys(d.days).length>400)throw Error('Invalid daily gigs');
 for(const [k,v] of Object.entries(d.days))if(!/^\d{4}-\d{2}-\d{2}$/.test(k)||!plain(v)||!number(v.s)||!number(v.st))throw Error('Invalid daily score');
}
function canonical(s){
 if(!plain(s)||Object.keys(s).length!==KEYS.length||KEYS.some(k=>!Object.hasOwn(s,k)))throw Error('Invalid backup');
 safeTree(s);validateCareer(s[KEY]);validateSettings(s[SET]);validateBook(s[BOOK]);validateDaily(s[DAILY]);
 if(s[START]!==null&&s[START]!==true)throw Error('Invalid account marker');
 if(!s[KEY]&&!s[START]&&!Object.values(s[BOOK]||{}).some(v=>plain(v)&&Object.keys(v).length)&&!Object.keys(s[DAILY]?.days||{}).length&&!s[SET]?.ends?.length)throw Error('No progress');
 return Object.fromEntries(KEYS.map(k=>[k,s[k]]))
}
function readable(storage){const state=Object.fromEntries(KEYS.map(k=>{const v=storage.getItem(k);return [k,v===null?null:JSON.parse(v)]}));return canonical(state)}
export function hasProgress(s){try{readable(s);return true}catch{return false}}
export const hasRawProgress=s=>[KEY,BOOK,DAILY,START].some(k=>s.getItem(k)!==null)||(()=>{try{return !!JSON.parse(s.getItem(SET)||'null')?.ends?.length}catch{return true}})();
export async function pack(s){const state=readable(s),hash=await sha(JSON.stringify(state));return {text:JSON.stringify({format:FORMAT,version:1,state,hash}),hash}}
export async function unpack(text){if(typeof text!=='string'||new TextEncoder().encode(text).length>MAX_BYTES)throw Error('Backup too large');const b=JSON.parse(text);if(!plain(b)||Object.keys(b).length!==4||b.format!==FORMAT||b.version!==1)throw Error('Not a Road to be Legend backup');const state=canonical(b.state),hash=await sha(JSON.stringify(state));if(hash!==b.hash)throw Error('Invalid backup checksum');return {state,hash}}
export async function apply(s,text){const {state}=await unpack(text),before=Object.fromEntries(KEYS.map(k=>[k,s.getItem(k)])),previous=s.getItem(SAFETY);const write=(key,value)=>value===null?s.removeItem(key):s.setItem(key,value);try{s.setItem(SAFETY,JSON.stringify(before));for(const k of KEYS)write(k,state[k]===null?null:JSON.stringify(state[k]))}catch{try{for(const k of KEYS)write(k,before[k]);write(SAFETY,previous)}catch{}throw Error('Unable to restore local progress')}}
export function summary(s,ms=false){try{const v=readable(s),c=v[KEY],d=Object.keys(v[DAILY]?.days||{}).length,b=Object.values(v[BOOK]||{}).filter(plain).reduce((n,x)=>n+Object.keys(x).length,0);return (c?c.band+' · '+(ms?'Bulan ':'Month ')+(c.m+1)+' · '+(ms?'Peminat ':'Fans ')+Math.round(c.fans).toLocaleString():ms?'Belum ada band aktif':'No active band')+' · '+d+(ms?' gig harian':' daily gigs')+' · '+b+(ms?' item koleksi':' collection items')}catch{return ms?'Tiada kemajuan sah':'No valid local progress'}}
export function initialise(s){if(hasRawProgress(s))throw Error('Existing local progress');s.setItem(START,'true')}
export function languageOf(s){try{return JSON.parse(s.getItem(SET)||'null')?.lang===1?'ms':'en'}catch{return 'en'}}
