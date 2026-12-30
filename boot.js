import {storage,currentProfile,clearAllProfiles} from './profile-store.js';
import {connect} from './cloud-api.js';
import {syncNow} from './cloud-sync.js';
import {cloudStatusModel} from './cloud-status-model.js';
globalThis.RTLStorage=storage;
const profile=currentProfile();
let known=false,authUid=null,dirty=!!profile,busy=false,message='',change=0,checking=false,api;
function state(){return cloudStatusModel({profile,authUid,known,online:navigator.onLine,message,dirty,busy})}
function words(){const s=state(),i=document.documentElement.lang==='ms'?1:0;return s.mode[i]+' · '+s.detail[i]}
function show(){for(const n of document.querySelectorAll('[data-rtl-status]')){n.textContent=words();n.dataset.tone=state().tone}}
globalThis.RTLCloud={message:words};
function accountChanged(){clearAllProfiles();location.replace('./')}
async function check(){if(checking||!navigator.onLine)return;checking=true;try{api=await connect();known=true;authUid=api.user()?.uid||null;if(profile&&authUid!==profile)return accountChanged();if(!check.unobserve)check.unobserve=api.observe(u=>{known=true;authUid=u?.uid||null;if(profile&&authUid!==profile){accountChanged();return}show()});}catch{known=false;message='Cloud sync unavailable · local progress retained'}finally{checking=false;show()}}
async function run(force=false){if(!profile||!navigator.onLine||!known||authUid!==profile||busy)return;busy=true;const mark=change;show();try{message=await syncNow({force});if(mark===change&&(message.startsWith('Cloud saved')||message.startsWith('Cloud save up')))dirty=false}catch{message='Cloud sync unavailable · local progress retained'}finally{busy=false;show()}}
window.addEventListener('beyond-save-changed',()=>{if(profile){dirty=true;change++;show()}});
window.addEventListener('storage',()=>{if(profile){dirty=true;change++;show()}});
window.addEventListener('online',async()=>{await check();run(true)});
window.addEventListener('offline',show);
document.addEventListener('visibilitychange',async()=>{if(!document.hidden){await check();run()}});
if(profile)setInterval(async()=>{if(!document.hidden){await check();run()}},120000);
new MutationObserver(show).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
async function boot(){
 // Confirm the explicitly chosen account before opening private local data on an online shared device.
 if(profile&&navigator.onLine){
  await Promise.race([check(),new Promise(resolve=>setTimeout(resolve,8000))]);
  if(!known||authUid!==profile){const p=document.getElementById('panel');p.replaceChildren();const a=document.createElement('a');a.href='./cloud.html';a.textContent='Open account / Cloud saves';p.append('Could not verify your account. Your progress remains saved. ',a);return}
 }
 const tag=document.createElement('script');tag.src='./js/ui.js';tag.onload=()=>{show();if(!profile)check();else run()};tag.onerror=()=>{document.getElementById('panel').textContent='Unable to load the game. Please refresh.'};document.body.append(tag);
}
boot();
