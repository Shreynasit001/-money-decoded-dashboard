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

// Local-only Gallery/file-picker workflow. No upload, cloud sync or deletion of originals.
const galleryPicker=document.getElementById("galleryPicker");
const galleryEmpty=document.getElementById("galleryEmpty");
const galleryDetails=document.getElementById("galleryDetails");
const galleryPreview=document.getElementById("galleryPreview");
const galleryFileName=document.getElementById("galleryFileName");
const galleryFileSize=document.getElementById("galleryFileSize");
const galleryFileType=document.getElementById("galleryFileType");
const saveVideo=document.getElementById("saveVideo");
let selectedVideo=null, selectedVideoUrl=null;
function clearGallerySelection(){
  if(selectedVideoUrl)URL.revokeObjectURL(selectedVideoUrl);
  selectedVideo=null;selectedVideoUrl=null;
  galleryPreview.removeAttribute("src");galleryPreview.load();
  saveVideo.removeAttribute("href");saveVideo.removeAttribute("download");
  galleryPicker.value="";galleryDetails.hidden=true;galleryEmpty.hidden=false;
}
galleryPicker.addEventListener("change",()=>{
  const file=galleryPicker.files&&galleryPicker.files[0];
  if(!file)return;
  if(!file.type.startsWith("video/")){alert("Please select a video file.");galleryPicker.value="";return;}
  if(selectedVideoUrl)URL.revokeObjectURL(selectedVideoUrl);
  selectedVideo=file;selectedVideoUrl=URL.createObjectURL(file);
  galleryPreview.src=selectedVideoUrl;
  galleryFileName.textContent=file.name;
  galleryFileSize.textContent=(file.size/(1024*1024)).toFixed(2)+" MB";
  galleryFileType.textContent=file.type||"Video";
  saveVideo.href=selectedVideoUrl;saveVideo.download=file.name;
  galleryEmpty.hidden=true;galleryDetails.hidden=false;
});
document.getElementById("clearVideo").addEventListener("click",()=>{
  if(!confirm("Clear only the temporary Dashboard selection? The original Gallery file will not be deleted."))return;
  clearGallerySelection();
});

// Intentionally no API keys, network calls, telemetry, agent execution or publishing actions.