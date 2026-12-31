const CHAT_API = "https://mosharrof-screenshot-analysis.mosharrof0000.workers.dev";
const works = [
  {id:"quran",name:"আল-কুরআন",english:"The Qur'an",symbol:"۞",language:"আরবি",summary:"আল-কুরআন ইসলামের পবিত্র ধর্মগ্রন্থ। এই ডেমোতে পূর্ণ কুরআনের পাঠ নেই; কেবল গ্রন্থ-পরিচিতি ও গবেষণা-নীতির নমুনা আছে।",keywords:["কুরআন","quran","কোরআন","আরবি","আল-কুরআন"],sample:"بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",source:"নমুনা: সূরা আল-ফাতিহার প্রচলিত আরবি সূচনা; সংস্করণ ও পাঠ-যাচাইয়ের কাজ বাকি।"},
  {id:"bible",name:"বাইবেল",english:"The Bible",symbol:"✝",language:"হিব্রু · আরামাইক · গ্রিক",summary:"বাইবেল বহু গ্রন্থের সংকলন। বিভিন্ন খ্রিস্টীয় ঐতিহ্যে ক্যানন ও বইয়ের বিন্যাসে পার্থক্য আছে; তাই সংস্করণ ও ঐতিহ্য স্পষ্ট করে সংরক্ষণ জরুরি।",keywords:["বাইবেল","bible","ইঞ্জিল","খ্রিস্ট","খ্রিস্টান"],sample:"প্রাথমিক পরিচিতি — কোনো নির্দিষ্ট সংস্করণের পূর্ণ পাঠ নয়।",source:"সম্পাদকীয় পরিচিতি; নির্দিষ্ট সংস্করণ-উৎস সংযোজন বাকি।"},
  {id:"tripitaka",name:"ত্রিপিটক",english:"Tipiṭaka",symbol:"☸",language:"পালি · সংস্কৃত · অন্যান্য",summary:"ত্রিপিটক বৌদ্ধ ধর্মীয় সাহিত্যের প্রধান সংকলন; বিনয়, সূত্র ও অভিধর্ম—এই তিন পিটকে প্রচলিতভাবে বিন্যস্ত। বিভিন্ন বৌদ্ধ ধারায় পাঠ ও সংকলনের পার্থক্য আছে।",keywords:["ত্রিপিটক","tripitaka","tipitaka","বৌদ্ধ","বুদ্ধ"],sample:"Vinaya · Sutta · Abhidhamma",source:"গ্রন্থ-পরিচিতির সাধারণ সারাংশ; নির্দিষ্ট সংস্করণ-উৎস সংযোজন বাকি।"},
  {id:"granth",name:"গুরু গ্রন্থ সাহিব",english:"Guru Granth Sahib",symbol:"ੴ",language:"গুরুমুখীসহ একাধিক ভাষা",summary:"গুরু গ্রন্থ সাহিব শিখ ধর্মের কেন্দ্রীয় পবিত্র গ্রন্থ। এতে গুরুমুখী লিপিতে সংরক্ষিত বিভিন্ন কবি ও সাধকের বাণী রয়েছে; মূল পাঠ ও রাগ-প্রসঙ্গ অক্ষুণ্ণ রাখা গুরুত্বপূর্ণ।",keywords:["গুরু গ্রন্থ সাহিব","guru granth","শিখ","গুরুমুখী"],sample:"ੴ — এক ওংকার",source:"গ্রন্থ-পরিচিতির নমুনা; পূর্ণ পাঠ বা অনুমোদিত অনুবাদ নয়。"}
];
let selectedWork = null;
let conversationHistory = [];
let requestInProgress = false;
const workList = document.getElementById("work-list");
const messages = document.getElementById("messages");
const form = document.getElementById("chat-form");
const question = document.getElementById("question");
const sendButton = form.querySelector('button[type="submit"]');
const selectedLabel = document.getElementById("selected-work-label");
const aiStatus = document.getElementById("ai-status");

function renderWorks(){
  workList.replaceChildren();
  works.forEach(work=>{
    const button=document.createElement("button");
    button.type="button";
    button.className="work-button"+(selectedWork?.id===work.id?" active":"");
    button.setAttribute("role","listitem");
    button.innerHTML='<span class="work-symbol" aria-hidden="true"></span><span><strong></strong><small></small></span>';
    button.querySelector(".work-symbol").textContent=work.symbol;
    button.querySelector("strong").textContent=work.name;
    button.querySelector("small").textContent=work.language;
    button.addEventListener("click",()=>{
      selectedWork=work;
      renderWorks();
      selectedLabel.textContent=work.name+" · "+work.english;
      addMessage("assistant",work.name+" নির্বাচিত হয়েছে।\n\n"+work.summary+"\n\nনমুনা: "+work.sample+"\n\n"+work.source,"গ্রন্থ-পরিচিতি নমুনা; পূর্ণ যাচাইকৃত পাঠ-সংগ্রহ এখনো সংযুক্ত নয়।");
    });
    workList.appendChild(button);
  });
}
function addMessage(role,text,source){
  const article=document.createElement("article");
  article.className="message "+role;
  const avatar=document.createElement("div");
  avatar.className="avatar";
  avatar.textContent=role==="assistant"?"M":"আপনি";
  const bubble=document.createElement("div");
  bubble.className="bubble";
  const p=document.createElement("p");
  p.textContent=text;
  bubble.appendChild(p);
  if(source){
    const s=document.createElement("span");
    s.className="source";
    s.textContent=source;
    bubble.appendChild(s);
  }
  article.append(avatar,bubble);
  messages.appendChild(article);
  messages.scrollTop=messages.scrollHeight;
  return article;
}
function setStatus(text,kind="checking"){
  if(!aiStatus)return;
  aiStatus.textContent=text;
  aiStatus.classList.remove("status-good","status-bad","status-checking");
  aiStatus.classList.add(kind==="good"?"status-good":kind==="bad"?"status-bad":"status-checking");
}
async function checkAIHealth(){
  try{
    const response=await fetch(CHAT_API+"/health",{method:"GET",headers:{Accept:"application/json"},cache:"no-store"});
    if(!response.ok)throw new Error("health_http_"+response.status);
    const health=await response.json();
    if(!health.ok)throw new Error("worker_unhealthy");
    const providers=health.chat_provider_order||[];
    const configured=!!(health.gemini_configured||health.cloudflare_chat_configured||health.groq_chat_configured||health.openrouter_chat_configured);
    if(!configured)throw new Error("no_chat_provider_configured");
    setStatus("AI সংযুক্ত · "+providers.join(" → "),"good");
  }catch(error){
    setStatus("AI সংযোগ পাওয়া যায়নি","bad");
    console.warn("MOSHARROF AI health check failed:",error);
  }
}
function buildWorkContext(){
  if(!selectedWork)return "Selected collection: general cross-tradition research. No specific work selected.";
  return [
    "Selected work: "+selectedWork.name+" ("+selectedWork.english+").",
    "Original language/script information: "+selectedWork.language+".",
    "Local catalogue description (metadata only, not a primary-text quotation): "+selectedWork.summary,
    "Important: The complete verified source-text corpus and approved translation edition for this work are NOT connected yet."
  ].join("\n");
}
function buildChatPrompt(userText){
  return [
    "You are the MOSHARROF Universal Reader's multilingual research assistant. Answer in Bengali unless the user requests another language.",
    "PRODUCT CONTEXT:\n"+buildWorkContext(),
    "EVIDENCE AND RELIGIOUS-TEXT RULES:",
    "- Be respectful and neutral across religious and philosophical traditions.",
    "- Do not invent verse, chapter, page, manuscript, source, quotation, translation, or citation details.",
    "- The app currently has no connected verified full-text corpus or approved original MOSHARROF translation. Never imply that you retrieved or checked a passage from the app's corpus.",
    "- If asked for an exact quotation or exact verse meaning and you cannot verify the wording and edition, say so clearly and ask the user to provide the passage or specify an edition.",
    "- Distinguish established background knowledge, tradition-specific beliefs, scholarly interpretations, and your own explanation.",
    "- Where traditions differ, describe the difference without presenting one tradition's canon or interpretation as universal.",
    "- Never describe an AI-generated translation as approved, canonical, or expert-verified. Mark it as a draft if translation is requested.",
    "- Provide concise, useful explanations and state uncertainty rather than guessing.",
    "USER QUESTION:\n"+userText
  ].join("\n\n");
}
async function send(rawText){
  const clean=String(rawText||"").trim();
  if(!clean||requestInProgress)return;
  addMessage("user",clean);
  conversationHistory.push({role:"user",text:clean});
  conversationHistory=conversationHistory.slice(-10);
  requestInProgress=true;
  question.disabled=true;
  sendButton.disabled=true;
  sendButton.textContent="…";
  const pending=addMessage("assistant","আপনার প্রশ্নটি AI-তে পাঠানো হচ্ছে…");
  try{
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),60000);
    let response;
    try{
      response=await fetch(CHAT_API+"/chat",{
        method:"POST",
        headers:{"Content-Type":"application/json","Accept":"application/json"},
        body:JSON.stringify({
          text:buildChatPrompt(clean),
          history:conversationHistory.slice(0,-1),
          provider:"auto"
        }),
        signal:controller.signal
      });
    }finally{clearTimeout(timeout);}
    const data=await response.json().catch(()=>({}));
    if(!response.ok||data.ok!==true||typeof data.text!=="string"||!data.text.trim()){
      const detail=data.message||data.error||("HTTP "+response.status);
      throw new Error(detail);
    }
    const answer=data.text.trim();
    pending.querySelector(".bubble p").textContent=answer;
    const provider=(data.provider||"AI").toString();
    const model=(data.model||"automatic routing").toString();
    const note=document.createElement("span");
    note.className="source";
    note.textContent="AI উত্তর · "+provider+" · "+model+" · পূর্ণ যাচাইকৃত গ্রন্থ-পাঠভান্ডার এখনো সংযুক্ত নয়";
    pending.querySelector(".bubble").appendChild(note);
    conversationHistory.push({role:"assistant",text:answer});
    conversationHistory=conversationHistory.slice(-10);
    setStatus("AI সক্রিয় · "+provider,"good");
  }catch(error){
    const message=error.name==="AbortError"
      ?"উত্তর পেতে বেশি সময় লাগছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
      :"AI সংযোগে সমস্যা হয়েছে। ("+String(error.message||"network_error")+")";
    pending.querySelector(".bubble p").textContent=message;
    const note=document.createElement("span");
    note.className="source";
    note.textContent="এটি লাইভ AI উত্তর নয়; সংযোগ ব্যর্থ হওয়ায় কোনো অনুমানভিত্তিক উত্তর দেওয়া হয়নি।";
    pending.querySelector(".bubble").appendChild(note);
    console.error("MOSHARROF AI chat request failed:",error);
    setStatus("AI সংযোগে সমস্যা","bad");
  }finally{
    requestInProgress=false;
    question.disabled=false;
    sendButton.disabled=false;
    sendButton.textContent="↑";
    question.focus();
  }
}
form.addEventListener("submit",event=>{
  event.preventDefault();
  const text=question.value;
  if(!text.trim())return;
  question.value="";
  send(text);
});
question.addEventListener("keydown",event=>{
  if(event.key==="Enter"&&!event.shiftKey){
    event.preventDefault();
    form.requestSubmit();
  }
});
document.querySelectorAll("[data-prompt]").forEach(button=>button.addEventListener("click",()=>send(button.dataset.prompt)));
renderWorks();
checkAIHealth();
