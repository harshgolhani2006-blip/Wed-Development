const $ = (id) => document.getElementById(id);
const jobs = [
  {company:"PixelCraft Studio",mark:"P",role:"Frontend Developer Intern",type:"Internship",skills:["JavaScript","React"],location:"Remote",duration:"3 months",stipend:"₹8,000 / month"},
  {company:"CloudNova",mark:"C",role:"Junior Web Developer",type:"Full-time",skills:["JavaScript","SQL"],location:"Hybrid · Bengaluru",duration:"Entry level",stipend:"₹3–5 LPA"},
  {company:"DataSpring Labs",mark:"D",role:"Python Developer Intern",type:"Internship",skills:["Python","SQL"],location:"Remote",duration:"2 months",stipend:"₹10,000 / month"},
  {company:"AppOrbit",mark:"A",role:"React Developer",type:"Full-time",skills:["React","JavaScript"],location:"On-site · Pune",duration:"Entry level",stipend:"₹4–6 LPA"},
  {company:"CodeBridge",mark:"B",role:"Java Software Intern",type:"Internship",skills:["Java","SQL"],location:"Hybrid · Indore",duration:"4 months",stipend:"₹7,000 / month"},
  {company:"BrightStack",mark:"B",role:"Graduate Software Trainee",type:"Full-time",skills:["Java","Python"],location:"On-site · Hyderabad",duration:"Entry level",stipend:"₹3.5–5 LPA"}
];
const questions = [
 "Tell me about yourself and your interest in this role.",
 "Describe a project you are proud of. What was your contribution?",
 "Tell me about a technical challenge you faced and how you solved it.",
 "How do you learn a new technology when you have limited time?",
 "Why should we select you for this internship or role?"
];
const skills = [
 ["HTML & CSS","Build accessible, responsive page layouts.","Beginner"],
 ["JavaScript","Practice DOM, events, arrays and async concepts.","Beginner"],
 ["Git & GitHub","Track changes and publish project code.","Beginner"],
 ["React","Build reusable components and use hooks.","Intermediate"],
 ["API Integration","Fetch data and handle loading and errors.","Intermediate"],
 ["Portfolio Project","Ship one polished project with a clear README.","Project"]
];
let questionIndex=0;
let completed = JSON.parse(localStorage.getItem("careerpilotSkills") || "[true,true,false,false,false,false]");
let savedJobs = JSON.parse(localStorage.getItem("careerpilotSavedJobs") || "[]");

function toast(message){const t=$("toast");t.textContent=message;t.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove("show"),2500)}
function showSection(id){document.querySelectorAll(".page-section").forEach(s=>s.classList.toggle("hidden",s.id!==id));document.querySelectorAll(".nav-link").forEach(a=>a.classList.toggle("active",a.dataset.section===id));$("crumb").textContent=({overview:"Overview",resume:"Resume Analyzer",opportunities:"Find Opportunities",interview:"Interview Practice",skills:"Skill Roadmap"})[id]||"Overview";$("sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"})}
document.querySelectorAll(".nav-link,.action-card,.upgrade-card a,.panel-head a,.primary-link").forEach(a=>a.addEventListener("click",e=>{const id=(a.getAttribute("href")||"").slice(1);if($(id)){e.preventDefault();showSection(id)}}));
$("menuBtn").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
function renderJobs(target,items){target.innerHTML=items.map(j=>`<div class="${target.id==="featuredJobs"?"job-row":"opportunity-card"}">${target.id==="featuredJobs"?`<div class="company-mark">${j.mark}</div><div class="job-info"><b>${j.role}</b><small>${j.company} · ${j.location}</small></div><span class="job-tag">${j.type}</span>`:`<div class="opp-top"><div class="company-mark">${j.mark}</div><div><b>${j.company}</b><small>${j.location}</small></div></div><div class="opp-title">${j.role}</div><div class="opp-meta"><span>${j.type}</span><span>${j.duration}</span>${j.skills.map(s=>`<span>${s}</span>`).join("")}</div><div class="opp-bottom"><small>${j.stipend}</small><button class="save-btn" data-save="${j.role}">${savedJobs.includes(j.role)?"♥ Saved":"♡ Save role"}</button></div>`}</div>`).join("");}
renderJobs($("featuredJobs"),jobs.slice(0,3));
function filterJobs(){const q=$("jobSearch").value.toLowerCase(),type=$("typeFilter").value,skill=$("skillFilter").value;const list=jobs.filter(j=>(j.role+" "+j.company+" "+j.skills.join(" ")).toLowerCase().includes(q)&&(type==="all"||j.type===type)&&(skill==="all"||j.skills.includes(skill)));$("jobResults").textContent=`${list.length} opportunit${list.length===1?"y":"ies"}`;renderJobs($("jobGrid"),list)}
["jobSearch","typeFilter","skillFilter"].forEach(id=>$(id).addEventListener(id==="jobSearch"?"input":"change",filterJobs));
$("jobGrid").addEventListener("click",e=>{const b=e.target.closest("[data-save]");if(!b)return;const role=b.dataset.save;savedJobs=savedJobs.includes(role)?savedJobs.filter(x=>x!==role):[...savedJobs,role];localStorage.setItem("careerpilotSavedJobs",JSON.stringify(savedJobs));filterJobs();toast(savedJobs.includes(role)?"Role saved to your list":"Role removed from saved list")});
filterJobs();
$("resumeFile").addEventListener("change",e=>{$("fileName").textContent=e.target.files[0]?.name||"No file selected"});
$("analyzeBtn").addEventListener("click",()=>{const file=$("resumeFile").files[0],role=$("targetRole").value.trim();if(!file){toast("Please choose a resume file first.");return}if(!role){toast("Enter your target role.");return}const ext=file.name.split(".").pop().toLowerCase();if(!["pdf","doc","docx","txt"].includes(ext)){toast("Please select a PDF, DOCX or TXT file.");return}const score=Math.min(94,64+(file.size>20000?12:5)+(role.length>5?7:0));$("resumeResult").classList.remove("hidden");$("resumeResult").innerHTML=`<h4>✦ Demo review generated</h4><b>Estimated profile checklist: ${score}/100</b><p>Target role: <b>${escapeHTML(role)}</b></p><ul><li>Use measurable results in at least two project bullet points.</li><li>Place role-relevant technical skills near the top.</li><li>Add GitHub or live-demo links for your strongest projects.</li><li>Keep formatting simple and use clear headings.</li></ul><small>This is a prototype checklist based on file selection and is not an actual document or AI analysis.</small>`;toast("Your demo resume review is ready.")});
function escapeHTML(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function showQuestion(){ $("questionNumber").textContent=`Question ${String(questionIndex+1).padStart(2,"0")} of 05`; $("questionText").textContent=questions[questionIndex];$("answerFeedback").classList.add("hidden");}
$("prevQuestion").addEventListener("click",()=>{questionIndex=(questionIndex+questions.length-1)%questions.length;showQuestion()});
$("nextQuestion").addEventListener("click",()=>{questionIndex=(questionIndex+1)%questions.length;showQuestion()});
$("reviewAnswer").addEventListener("click",()=>{const a=$("answerText").value.trim();if(a.length<30){$("answerFeedback").textContent="Add a little more detail (at least 30 characters) before reviewing. Try including a specific example."; }else{const words=a.split(/\s+/).length;const tips=[];if(words<45)tips.push("Consider adding more context and a specific example.");if(!/\b(I|my|we)\b/i.test(a))tips.push("Make your personal contribution clear using “I” statements.");if(!/\b(result|learn|improv|built|created|solved|achiev)/i.test(a))tips.push("Add an outcome, result or lesson learned.");if(!tips.length)tips.push("Good start. Practice saying it aloud and keep it concise.");$("answerFeedback").textContent=`Writing check: ${words} words. ${tips.join(" ")}`;}$("answerFeedback").classList.remove("hidden")});
function renderSkills(){const done=completed.filter(Boolean).length,pct=Math.round(done/skills.length*100);$("skillList").innerHTML=skills.map((s,i)=>`<div class="skill-item"><button class="skill-check ${completed[i]?"done":""}" data-skill="${i}" aria-label="Toggle ${s[0]}">${completed[i]?"✓":""}</button><div class="skill-info"><b>${s[0]}</b><small>${s[1]}</small></div><span class="level">${s[2]}</span></div>`).join("");$("progressPercent").textContent=pct+"%";$("progressRing")?.style?.setProperty("--progress",pct+"%");document.querySelector(".progress-ring").style.background=`conic-gradient(#765ce8 0 ${pct}%,#efedf6 ${pct}% 100%)`;$("completedSkills").textContent=`${done} of ${skills.length} skills completed`;$("skillCount").textContent=done+4;$("readiness").innerHTML=(Math.min(98,62+done*6))+'<span>%</span>'}
$("skillList").addEventListener("click",e=>{const b=e.target.closest("[data-skill]");if(!b)return;const i=Number(b.dataset.skill);completed[i]=!completed[i];localStorage.setItem("careerpilotSkills",JSON.stringify(completed));renderSkills();toast(completed[i]?"Skill marked complete":"Skill moved back to in progress")});
$("resetSkills").addEventListener("click",()=>{completed=[false,false,false,false,false,false];localStorage.setItem("careerpilotSkills",JSON.stringify(completed));renderSkills();toast("Roadmap progress reset")});
renderSkills();showQuestion();
