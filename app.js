const works = [
  {id:"quran",name:"আল-কুরআন",english:"The Qur'an",symbol:"۞",language:"আরবি",description:"মূল আরবি পাঠ ও গবেষণা",summary:"আল-কুরআন ইসলামের পবিত্র ধর্মগ্রন্থ। এই ডেমোতে পূর্ণ কুরআনের পাঠ নেই; কেবল গ্রন্থ-পরিচিতি ও গবেষণা-নীতির নমুনা আছে।",keywords:["কুরআন","quran","কোরআন","আরবি","আল-কুরআন"],sample:"بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",source:"নমুনা: সূরা আল-ফাতিহার প্রচলিত আরবি সূচনা; সংস্করণ ও পাঠ-যাচাইয়ের কাজ বাকি।"},
  {id:"bible",name:"বাইবেল",english:"The Bible",symbol:"✝",language:"হিব্রু · আরামাইক · গ্রিক",description:"বিভিন্ন ক্যানন ও সংস্করণ",summary:"বাইবেল বহু গ্রন্থের সংকলন। বিভিন্ন খ্রিস্টীয় ঐতিহ্যে ক্যানন ও বইয়ের বিন্যাসে পার্থক্য আছে; তাই সংস্করণ ও ঐতিহ্য স্পষ্ট করে সংরক্ষণ জরুরি।",keywords:["বাইবেল","bible","ইঞ্জিল","খ্রিস্ট","খ্রিস্টান"],sample:"প্রাথমিক পরিচিতি — কোনো নির্দিষ্ট সংস্করণের পূর্ণ পাঠ নয়।",source:"সম্পাদকীয় পরিচিতি; নির্দিষ্ট সংস্করণ-উৎস সংযোজন বাকি।"},
  {id:"tripitaka",name:"ত্রিপিটক",english:"Tipiṭaka",symbol:"☸",language:"পালি · সংস্কৃত · অন্যান্য",description:"বৌদ্ধ ধর্মীয় গ্রন্থসমূহ",summary:"ত্রিপিটক বৌদ্ধ ধর্মীয় সাহিত্যের প্রধান সংকলন; বিনয়, সূত্র ও অভিধর্ম—এই তিন পিটকে প্রচলিতভাবে বিন্যস্ত। বিভিন্ন বৌদ্ধ ধারায় পাঠ ও সংকলনের পার্থক্য আছে।",keywords:["ত্রিপিটক","tripitaka","tipitaka","বৌদ্ধ","বুদ্ধ"],sample:"Vinaya · Sutta · Abhidhamma",source:"গ্রন্থ-পরিচিতির সাধারণ সারাংশ; নির্দিষ্ট সংস্করণ-উৎস সংযোজন বাকি।"},
  {id:"granth",name:"গুরু গ্রন্থ সাহিব",english:"Guru Granth Sahib",symbol:"ੴ",language:"গুরুমুখীসহ একাধিক ভাষা",description:"শিখ ধর্মের পবিত্র গ্রন্থ",summary:"গুরু গ্রন্থ সাহিব শিখ ধর্মের কেন্দ্রীয় পবিত্র গ্রন্থ। এতে গুরুমুখী লিপিতে সংরক্ষিত বিভিন্ন কবি ও সাধকের বাণী রয়েছে; মূল পাঠ ও রাগ-প্রসঙ্গ অক্ষুণ্ণ রাখা গুরুত্বপূর্ণ।",keywords:["গুরু গ্রন্থ সাহিব","guru granth","শিখ","গুরুমুখী"],sample:"ੴ — এক ওংকার",source:"গ্রন্থ-পরিচিতির নমুনা; পূর্ণ পাঠ বা অনুমোদিত অনুবাদ নয়।"}
];
let selectedWork = null;
const workList = document.getElementById("work-list");
const messages = document.getElementById("messages");
const form = document.getElementById("chat-form");
const question = document.getElementById("question");
const selectedLabel = document.getElementById("selected-work-label");

function renderWorks(){
  workList.innerHTML = "";
  works.forEach(work=>{
    const button=document.createElement("button");
    button.type="button"; button.className="work-button"+(selectedWork?.id===work.id?" active":"");
    button.setAttribute("role","listitem");
    button.innerHTML='<span class="work-symbol" aria-hidden="true"></span><span><strong></strong><small></small></span>';
    button.querySelector(".work-symbol").textContent=work.symbol;
    button.querySelector("strong").textContent=work.name;
    button.querySelector("small").textContent=work.language;
    button.addEventListener("click",()=>{selectedWork=work;renderWorks();selectedLabel.textContent=work.name+" · "+work.english;addMessage("assistant",work.name+" নির্বাচিত হয়েছে।\n\n"+work.summary+"\n\nনমুনা: "+work.sample+"\n\n"+work.source);});
    workList.appendChild(button);
  });
}
function addMessage(role,text,source){
  const article=document.createElement("article");article.className="message "+role;
  const avatar=document.createElement("div");avatar.className="avatar";avatar.textContent=role==="assistant"?"M":"আপনি";
  const bubble=document.createElement("div");bubble.className="bubble";
  const p=document.createElement("p");p.textContent=text;bubble.appendChild(p);
  if(source){const s=document.createElement("span");s.className="source";s.textContent=source;bubble.appendChild(s);}
  article.append(avatar,bubble);messages.appendChild(article);messages.scrollTop=messages.scrollHeight;
}
function answerFor(raw){
  const q=raw.toLocaleLowerCase("bn");
  const chosen=selectedWork;
  if(/অনুবাদ|translation|translate/.test(q)) return {text:"এই প্রকল্পে অনুবাদকে আলাদা সংস্করণ হিসেবে রাখা হবে: মূল পাঠ, অনুবাদ-প্রস্তাব, শব্দ/ব্যাকরণ-নোট, প্রমাণ, পর্যালোচকের সিদ্ধান্ত এবং সংস্করণ-ইতিহাস। AI-এর তৈরি খসড়াকে মানব বিশেষজ্ঞের যাচাই ছাড়া 'অনুমোদিত অনুবাদ' বলা হবে না।",source:"প্রকল্প নীতি · docs/data-policy.md"};
  if(/মূল ভাষা|মূল পাঠ|original|লিপি|ভাষা/.test(q)) return {text:"প্রতিটি গ্রন্থের মূল ভাষা ও লিপির পাঠ আলাদা, অপরিবর্তনীয় উৎস-রেকর্ডে রাখা হবে। অনুবাদ বা সারাংশ মূল পাঠকে প্রতিস্থাপন করবে না। সংস্করণ, পাণ্ডুলিপি/সম্পাদকীয় উৎস এবং লাইসেন্সও সংরক্ষণ করা হবে।"+(chosen?"\n\nনির্বাচিত গ্রন্থ: "+chosen.name+" — "+chosen.language:""),source:"প্রকল্প নীতি · docs/architecture.md"};
  if(/সারাংশ|summary|মূল কথা|key point/.test(q)) return chosen?{text:chosen.summary,source:chosen.source}:{text:"প্রথমে বাম পাশ থেকে একটি গ্রন্থ নির্বাচন করুন। এই ডেমোতে কেবল সংক্ষিপ্ত পরিচিতি আছে; পূর্ণ গ্রন্থভিত্তিক সারাংশ এখনো যুক্ত হয়নি।"};
  if(/কপিরাইট|copyright|লাইসেন্স|অনুমতি/.test(q)) return {text:"আধুনিক অনুবাদ বা সম্পাদিত সংস্করণ অনুমতি ছাড়া কপি করা হবে না। পাবলিক ডোমেইন, উপযুক্ত উন্মুক্ত লাইসেন্স, অথবা লিখিত অনুমতি থাকা উৎস ব্যবহার করতে হবে। প্রতিটি ডেটাসেটে উৎস, লাইসেন্স ও সংস্করণ উল্লেখ থাকবে।",source:"প্রকল্প নীতি · docs/data-policy.md"};
  if(/তুলনা|compare|পার্থক্য/.test(q)) return {text:"তুলনা ফিচারে ভিন্ন গ্রন্থ বা ঐতিহ্যের বক্তব্য পাশাপাশি দেখানো যাবে, তবে প্রতিটি বক্তব্যের উৎস ও প্রেক্ষাপট আলাদা থাকবে। ভিন্ন ধর্মীয় ঐতিহ্যকে এক মত হিসেবে উপস্থাপন করা হবে না।"};
  if(/কীভাবে|কি ভাবে|প্রকল্প|সিস্টেম|চ্যাটবট|chatbot/.test(q)) return {text:"সিস্টেমটি ধাপে ধাপে তৈরি হবে: (১) গ্রন্থ ও সংস্করণ ক্যাটালগ, (২) মূল ভাষার পাঠ, (৩) নিজস্ব অনুবাদ ও মানব-পর্যালোচনা, (৪) সারাংশ ও শব্দ-গবেষণা, (৫) উৎস-উদ্ধৃতিসহ AI প্রশ্নোত্তর। এই সংস্করণে UI ও স্থানীয় নমুনা উত্তর আছে; লাইভ AI/API, পূর্ণ ডেটাবেস ও প্রকৃত গ্রন্থ-করপাস এখনো সংযুক্ত নয়।",source:"প্রকল্প রোডম্যাপ · docs/architecture.md"};
  if(chosen && chosen.keywords.some(k=>q.includes(k.toLocaleLowerCase("bn")))) return {text:chosen.summary+"\n\nমূল নমুনা: "+chosen.sample,source:chosen.source};
  return {text:"এই প্রশ্নের নির্ভরযোগ্য উত্তর দেওয়ার মতো যাচাইকৃত গ্রন্থ-তথ্য এখনো ডেমো সংগ্রহে নেই। পূর্ণ সংস্করণে আমি নির্দিষ্ট গ্রন্থ, অধ্যায়/শ্লোক/আয়াত, মূল পাঠ, অনুবাদ-সংস্করণ ও উৎস দেখিয়ে উত্তর দেব। আপাতত গ্রন্থ নির্বাচন করে সারাংশ, মূল ভাষা বা অনুবাদ-নীতি সম্পর্কে প্রশ্ন করতে পারেন।",source:"ডেমো সীমাবদ্ধতা: স্থানীয় নমুনা-তথ্য; লাইভ AI সংযুক্ত নয়।"};
}
function send(text){
  const clean=text.trim();if(!clean)return;
  addMessage("user",clean);
  const result=answerFor(clean);
  window.setTimeout(()=>addMessage("assistant",result.text,result.source),180);
}
form.addEventListener("submit",event=>{event.preventDefault();send(question.value);question.value="";});
question.addEventListener("keydown",event=>{if(event.key==="Enter"&&!event.shiftKey){event.preventDefault();form.requestSubmit();}});
document.querySelectorAll("[data-prompt]").forEach(button=>button.addEventListener("click",()=>send(button.dataset.prompt)));
renderWorks();
