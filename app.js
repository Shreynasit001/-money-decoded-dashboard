const agents=[
{name:"Research Master",icon:"R",status:"planned",role:"Find US audience problems, search demand and credible primary sources.",accept:"Every key claim has a source URL, publication date and evidence note."},
{name:"Finance Expert",icon:"$",status:"planned",role:"Check personal-finance explanations, calculations and US-specific context.",accept:"Calculations are reproducible; uncertainty and eligibility limits are stated."},
{name:"Script Master",icon:"S",status:"planned",role:"Turn verified research into engaging, original long-form and Shorts scripts.",accept:"Strong hook, clear narrative, useful takeaway and no unsupported claims."},
{name:"Voice Master",icon:"V",status:"planned",role:"Generate clear English narration with consistent pacing and pronunciation.",accept:"Human listens to the full export; usage rights and free limits are checked."},
{name:"Video Master",icon:"▶",status:"planned",role:"Create original visual scenes and supporting motion graphics.",accept:"No misleading synthetic footage; source and usage rights are recorded."},
{name:"Editing Master",icon:"✂",status:"planned",role:"Assemble narration, visuals, captions, sound and pacing.",accept:"Final MP4 plays correctly on mobile; no watermark or unlicensed assets."},
{name:"Thumbnail Master",icon:"T",status:"planned",role:"Create accurate, high-contrast thumbnail concepts and variants.",accept:"Thumbnail matches the video and avoids deceptive claims."},
{name:"SEO Master",icon:"⌕",status:"planned",role:"Prepare title, description, chapters and discoverability metadata.",accept:"Metadata accurately describes the content; no keyword stuffing."},
{name:"Security Master",icon:"⬡",status:"prototype",role:"Review permissions, dependencies, secrets handling and risky actions.",accept:"Least privilege, no exposed secrets, human confirmation for sensitive actions."},
{name:"Quality Master",icon:"✓",status:"planned",role:"Audit factual accuracy, originality, retention structure and policy risks.",accept:"All release gates pass; unresolved issues block publishing."},
{name:"Analytics Master",icon:"↗",status:"planned",role:"Review retention, CTR, returning viewers and topic performance.",accept:"Recommendations cite actual channel metrics, not invented estimates."}];
const stages=[["01","Research & topic selection","Audience problem, competition review, primary sources and topic brief."],["02","Financial fact-check","Verify figures, dates, definitions, eligibility and calculations."],["03","Original script","Write a distinct story with a clear viewer benefit and source notes."],["04","Voice generation","Test narration quality, pronunciation and commercial-use rights."],["05","Visual production","Generate or create original scenes; log every asset and its rights."],["06","Edit & package","Captions, sound mix, pacing, thumbnail and final mobile playback."],["07","Quality & policy review","Check claims, originality, copyright, disclosures and YouTube policies."],["08","Human approval & upload","Owner reviews final files and uploads manually. No agent auto-publishes."]];
const approvals=["All factual claims match cited, current sources.","Financial calculations independently rechecked.","No personal financial advice or guaranteed outcomes.","All visuals, music, fonts and voice usage rights checked.","Final video and thumbnail reviewed on a phone.","Title, description and disclosures are accurate."];
const grid=document.getElementById("agentGrid"),search=document.getElementById("agentSearch"),filter=document.getElementById("agentFilter");
function renderAgents(){const q=(search.value||"").toLowerCase(),f=filter.value,m=agents.filter(a=>(f==="all"||a.status===f)&&[a.name,a.role,a.accept].join(" ").toLowerCase().includes(q));grid.innerHTML=m.length?m.map(a=>`<article class="agent-card"><div class="agent-top"><span class="agent-icon">${a.icon}</span><span class="status ${a.status}">${a.status.toUpperCase()}</span></div><h3>${a.name}</h3><p>${a.role}</p><div class="accept"><b>Pass condition:</b> ${a.accept}</div></article>`).join(""):'<div class="empty">No agents match this search.</div>';}
search.addEventListener("input",renderAgents);filter.addEventListener("change",renderAgents);renderAgents();
document.getElementById("pipeline").innerHTML=stages.map(s=>`<article class="stage"><span class="stage-number">${s[0]}</span><div><h3>${s[1]}</h3><p>${s[2]}</p></div><span class="tag amber-tag">NOT CONNECTED</span></article>`).join("");
const list=document.getElementById("approvalList");list.innerHTML=approvals.map((a,i)=>`<label class="approval-item"><input type="checkbox" data-approval="${i}"><span>${a}</span></label>`).join("");
function updateCount(){const n=list.querySelectorAll("input:checked").length;document.getElementById("approvalCount").textContent=`${n} of ${approvals.length} checked`;}
list.addEventListener("change",updateCount);document.getElementById("resetApproval").addEventListener("click",()=>{list.querySelectorAll("input").forEach(x=>x.checked=false);updateCount();});
const titles={overview:"Overview",agents:"Agent roster",workflow:"Production workflow",security:"Security & approvals",gallery:"Gallery & video storage",setup:"Setup guide"};
function showView(n){if(!titles[n])n="overview";document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===`view-${n}`));document.querySelectorAll(".nav-link").forEach(a=>a.classList.toggle("active",a.dataset.view===n));document.getElementById("pageTitle").textContent=titles[n];document.getElementById("sidebar").classList.remove("open");}
window.showDashboardView=function(n){showView(n);if(location.hash!=="#"+n)history.pushState(null,"","#"+n);window.scrollTo({top:0,behavior:"smooth"});};
document.querySelectorAll(".nav-link").forEach(a=>a.addEventListener("click",event=>{event.preventDefault();const view=a.dataset.view;showView(view);if(location.hash!=="#"+view)history.pushState(null,"","#"+view);}));document.getElementById("menuBtn").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));window.addEventListener("hashchange",()=>showView(location.hash.slice(1)));window.addEventListener("popstate",()=>showView(location.hash.slice(1)));showView(location.hash.slice(1)||"overview");

// Persistent local video storage using IndexedDB. No automatic deletion.
const galleryPicker=document.getElementById("galleryPicker");
const videoStorageList=document.getElementById("videoStorageList");
const selectAllVideos=document.getElementById("selectAllVideos");
const videoCount=document.getElementById("videoCount");
const deleteSelectedVideos=document.getElementById("deleteSelectedVideos");
const deleteAllVideos=document.getElementById("deleteAllVideos");
const storageStatus=document.getElementById("storageStatus");
let storedVideos=[];
let nextVideoId=1;
let db;
const selectedIds=new Set();
function openVideoDB(){
  return new Promise((resolve,reject)=>{
    const request=indexedDB.open("MoneyDecodedVideoStorage",1);
    request.onupgradeneeded=()=>{const database=request.result;if(!database.objectStoreNames.contains("videos"))database.createObjectStore("videos",{keyPath:"id",autoIncrement:true});};
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error||new Error("Could not open local video storage."));
  });
}
function dbRequest(mode,action){
  return new Promise((resolve,reject)=>{
    let tx,req,result;
    try{tx=db.transaction("videos",mode);req=action(tx.objectStore("videos"));}
    catch(error){reject(error);return;}
    if(req){req.onsuccess=()=>{result=req.result;};req.onerror=()=>reject(req.error||new Error("Storage request failed."));}
    tx.oncomplete=()=>resolve(req?result:true);
    tx.onerror=()=>reject(tx.error||new Error("Storage transaction failed."));
    tx.onabort=()=>reject(tx.error||new Error("Storage transaction was cancelled."));
  });
}
async function requestPersistentStorage(){
  if(!navigator.storage||!navigator.storage.persist)return false;
  try{return await navigator.storage.persist();}catch(_){return false;}
}
async function updateStorageEstimate(){
  const usage=document.getElementById("storageUsage");
  if(!usage)return;
  if(!navigator.storage||!navigator.storage.estimate){usage.textContent="Browser storage quota estimate is not available on this device.";return;}
  try{
    const estimate=await navigator.storage.estimate();
    const used=Number(estimate.usage||0),quota=Number(estimate.quota||0);
    usage.textContent=quota?("Approx. browser storage used: "+formatVideoSize(used)+" of "+formatVideoSize(quota)+". Actual available space can change."):("Browser storage usage: "+formatVideoSize(used)+". Quota not reported.");
  }catch(_){usage.textContent="Could not read browser storage estimate.";}
}
function formatVideoSize(bytes){return bytes>=1024*1024?(bytes/(1024*1024)).toFixed(1)+" MB":(bytes/1024).toFixed(0)+" KB";}
function escapeVideoText(value){return String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
function refreshVideoURLs(){storedVideos.forEach(v=>{if(v.url)URL.revokeObjectURL(v.url);v.url=URL.createObjectURL(v.blob);});}
function renderVideoStorage(){
  const selected=storedVideos.filter(v=>selectedIds.has(v.id)).length;
  videoCount.textContent=storedVideos.length+" video"+(storedVideos.length===1?"":"s")+" · "+selected+" selected";
  selectAllVideos.checked=storedVideos.length>0&&selected===storedVideos.length;
  selectAllVideos.indeterminate=selected>0&&selected<storedVideos.length;
  deleteSelectedVideos.disabled=selected===0;deleteAllVideos.disabled=storedVideos.length===0;
  if(!storedVideos.length){videoStorageList.innerHTML='<div class="storage-empty">No videos saved in Dashboard storage yet.</div>';return;}
  videoStorageList.innerHTML=storedVideos.map(v=>'<article class="stored-video" data-video-id="'+v.id+'"><label class="stored-video-select"><input type="checkbox" data-select-video="'+v.id+'" '+(selectedIds.has(v.id)?'checked':'')+' aria-label="Select '+escapeVideoText(v.name)+'"></label><div class="stored-video-info"><strong>'+escapeVideoText(v.name)+'</strong><span>'+formatVideoSize(v.size)+' · '+escapeVideoText(v.type||"Video")+'</span></div><button class="btn btn-secondary stored-preview" type="button" data-preview-video="'+v.id+'">Preview</button><a class="btn btn-secondary stored-download" href="'+v.url+'" download="'+escapeVideoText(v.name)+'">Save to device</a></article>').join("");
}
async function loadStoredVideos(){
  try{
    db=await openVideoDB();
    const rows=await dbRequest("readonly",store=>store.getAll());
    storedVideos=rows.map(v=>({...v,url:null}));
    nextVideoId=storedVideos.reduce((m,v)=>Math.max(m,v.id+1),1);
    refreshVideoURLs();renderVideoStorage();
    if(storageStatus)storageStatus.textContent="Local storage ready · "+storedVideos.length+" saved videos";
    updateStorageEstimate();
  }catch(error){
    if(storageStatus)storageStatus.textContent="Local storage unavailable: "+(error.message||"browser storage error");
    videoStorageList.innerHTML='<div class="storage-empty">This browser could not open persistent storage. Try a current version of Chrome.</div>';
  }
}
async function deleteVideos(ids){
  const targets=storedVideos.filter(v=>ids.includes(v.id));if(!targets.length)return;
  const msg="Delete "+targets.length+" selected video"+(targets.length===1?"":"s")+" from Dashboard storage? Copies already saved to your phone will not be deleted.";
  if(!confirm(msg))return;
  try{
    await new Promise((resolve,reject)=>{const tx=db.transaction("videos","readwrite");const store=tx.objectStore("videos");ids.forEach(id=>store.delete(id));tx.oncomplete=()=>resolve(true);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||new Error("Delete transaction aborted."));});
    targets.forEach(v=>{if(v.url)URL.revokeObjectURL(v.url);selectedIds.delete(v.id);});
    storedVideos=storedVideos.filter(v=>!ids.includes(v.id));renderVideoStorage();
    if(storageStatus)storageStatus.textContent="Deleted "+targets.length+" video"+(targets.length===1?"":"s")+" from Dashboard storage.";updateStorageEstimate();
  }catch(error){alert("Delete failed. Your videos were not intentionally removed: "+(error.message||"storage error"));}
}
galleryPicker.addEventListener("change",async()=>{
  const files=Array.from(galleryPicker.files||[]).filter(file=>file.type.startsWith("video/"));
  if(!files.length){galleryPicker.value="";return;}
  if(!db){alert("Persistent storage is not ready. Refresh the page and try again.");galleryPicker.value="";return;}
  try{
    const persistent=await requestPersistentStorage();
    for(const file of files){const record={name:file.name,type:file.type,size:file.size,blob:file,addedAt:Date.now()};const id=await dbRequest("readwrite",store=>store.add(record));storedVideos.push({...record,id,url:URL.createObjectURL(file)});}
    renderVideoStorage();if(storageStatus)storageStatus.textContent="Saved "+files.length+" video"+(files.length===1?"":"s")+" in this browser's local storage."+(persistent?" Persistent storage permission granted.":" Browser may still clear local data.");updateStorageEstimate();
  }catch(error){renderVideoStorage();if(storageStatus)storageStatus.textContent="Some selected files may have saved before the error. Check the list before retrying.";updateStorageEstimate();alert("Browser storage could not save every selected video. Check the list and available phone storage. "+(error.message||""));}
  galleryPicker.value="";
});
videoStorageList.addEventListener("change",event=>{
  const input=event.target.closest("[data-select-video]");if(!input)return;
  const id=Number(input.dataset.selectVideo);if(input.checked)selectedIds.add(id);else selectedIds.delete(id);renderVideoStorage();
});
videoStorageList.addEventListener("click",event=>{
  const button=event.target.closest("[data-preview-video]");if(!button)return;
  const item=storedVideos.find(v=>v.id===Number(button.dataset.previewVideo));if(!item)return;
  const existing=document.getElementById("activeVideoPreview");if(existing){existing.pause();existing.remove();}
  const player=document.createElement("video");player.id="activeVideoPreview";player.controls=true;player.playsInline=true;player.preload="metadata";player.src=item.url;player.style.cssText="display:block;width:100%;max-height:360px;margin:12px 0;background:#05090f;border-radius:10px";
  button.closest(".stored-video").after(player);player.scrollIntoView({behavior:"smooth",block:"nearest"});
});
selectAllVideos.addEventListener("change",()=>{storedVideos.forEach(v=>selectAllVideos.checked?selectedIds.add(v.id):selectedIds.delete(v.id));renderVideoStorage();});
document.getElementById("deselectVideos").addEventListener("click",()=>{selectedIds.clear();renderVideoStorage();});
deleteSelectedVideos.addEventListener("click",()=>deleteVideos(storedVideos.filter(v=>selectedIds.has(v.id)).map(v=>v.id)));
deleteAllVideos.addEventListener("click",()=>deleteVideos(storedVideos.map(v=>v.id)));
loadStoredVideos();
// Intentionally no API keys, network calls, telemetry, agent execution or publishing actions.