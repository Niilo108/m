(function(){
"use strict";
const first={
 id:"hyva-hallinto",title:"Hyvä hallinto",courses:["YH01","YH04"],topic:"oikeusvaltio",topics:["oikeusvaltio","hallinto"],type:"Kappaleharjoitus",minutes:15,
 prompt:"Valitse yksi hyvän hallinnon periaate. Kirjoita käsittelykappale, jossa perustelet kunnan kesätyösetelien jaon avulla, miten periaate vaikuttaa hakijoiden yhdenvertaisuuteen.",
 material:"Kuvitteellinen tilanne: kunta myöntää nuorille kesätyöseteleitä. Hakijoita on enemmän kuin seteleitä. Kunnan on ratkaistava, millä perusteilla setelit jaetaan ja miten perusteita sovelletaan hakijoihin.",
 verb:"Valitse ja perustele",guide:"Nimeä periaate ja avaa se omin sanoin. Kuvaa kunnan konkreettinen toimintatapa. Näytä kahden hakijan avulla, miten siitä seuraa yhdenvertainen kohtelu.",
 questions:["Mikä oman kappaleesi virke yhdistää nimeämäsi periaatteen kunnan ratkaisuun?","Miten samojen hakuperusteiden soveltaminen näkyisi kahden kesätyösetelin hakijan kohdalla?","Mikä sanavalinta tekee eron yhdenvertaisten perusteiden ja kaikille saman lopputuloksen välille?"],
 sourceName:"Yle Abitreenit · syksy 2026, tehtävä 6",sourceUrl:"https://yle.fi/a/74-20233171",basedOn:"hyva-hallinto-yo"
};
const materialSets=[window.CONTENT_A,window.CONTENT_B].filter(Boolean);
const courses=materialSets.flatMap(x=>x.courses).map(window.YHCurriculum.withCourseTopics).sort((a,b)=>(a.id==="KERTAUS"?9:Number(a.id.slice(-1)))-(b.id==="KERTAUS"?9:Number(b.id.slice(-1))));
const tasks=[first,...(window.EXAMS||[]),...materialSets.flatMap(x=>x.tasks),...window.YHExerciseBank.build(courses),...window.YHAdvancedBank.build(courses)]
 .map(task=>({...task,difficulty:window.YHDifficulty.rating(task)}));
const key="yhteiskuntaopin-yo-valmentaja.2027.v1";
const profileKey=key+".profiles";
const activeKey=key+".active";
const fresh=()=>({drafts:[],topicOrder:{},topicStatus:{},review:[]});
function profiles(){
 try {
   const saved=JSON.parse(localStorage.getItem(profileKey)||"[]");
   return [{id:"alkuperainen",name:"Oma profiili"},...saved];
 } catch {return [{id:"alkuperainen",name:"Oma profiili"}]}
}
function activeProfile(){
 try {
   const id=localStorage.getItem(activeKey);
   return profiles().some(p=>p.id===id)?id:"alkuperainen";
 } catch {return "alkuperainen"}
}
const storageKey=()=>activeProfile()==="alkuperainen"?key:key+"."+activeProfile();
function normalizeState(data){
 const current=Object.assign(fresh(),data);
 for(const draft of current.drafts){
   if(draft.completed && !draft.completedAt) draft.completedAt=draft.updated || draft.created;
 }
 return current;
}
function read(){
 try {return normalizeState(JSON.parse(localStorage.getItem(storageKey())||"{}"))}catch{return fresh()}
}
const state=read();
function applyState(data){
 for(const prop of Object.keys(state)) delete state[prop];
 Object.assign(state,normalizeState(data));
}
function toast(message){const n=document.getElementById("toast");n.textContent=message;n.classList.add("on");clearTimeout(toast.timer);toast.timer=setTimeout(()=>n.classList.remove("on"),3500)}
function persist(data){
 try{localStorage.setItem(storageKey(),JSON.stringify(data));return true}
 catch{toast("Tallennus ei onnistunut. Tarkista selaimen tallennustila ja kopioi tekstisi talteen.");return false}
}
function save(){return persist(state)}
function replaceState(data){if(!persist(data))return false;applyState(data);refresh();return true}
function pickProfile(id){
 if(!profiles().some(p=>p.id===id))return;
 window.YHWriting.stop();
 try{localStorage.setItem(activeKey,id)}catch{toast("Profiilia ei voitu vaihtaa.");return}
 applyState(read());go("asetukset");
}
function createProfile(name){
 const trimmed=name.trim();
 if(!trimmed){toast("Kirjoita profiilille nimi.");return}
 const profile={id:crypto.randomUUID(),name:trimmed};
 try{localStorage.setItem(profileKey,JSON.stringify([...profiles().slice(1),profile]))}
 catch{toast("Profiilia ei voitu luoda.");return}
 pickProfile(profile.id);
}
function esc(text){return String(text??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c])}
function go(path){if(path===getRoute())refresh();else location.hash=path}
function getRoute(){return location.hash.slice(1).replace(/^\/+/,"")||"etusivu"}
function taskById(id){return tasks.find(t=>t.id===id)}
function courseName(id){return courses.find(c=>c.id===id)?.title||id}
function courseVisual(id){return `<img src="art/${["YH01","YH02","YH03","YH04","KERTAUS"].includes(id)?id.toLowerCase():"kertaus"}.webp" alt="" width="512" height="512">`}
function prettyDate(value){const d=new Date(value);return Number.isNaN(+d)?"":d.toLocaleDateString("fi-FI",{day:"numeric",month:"numeric",year:"numeric",timeZone:"Europe/Helsinki"})}
function startTask(taskId,optionalInitialText){
 const task=taskById(taskId);if(!task){toast("Tehtävää ei löytynyt.");return}
 let draft=state.drafts.filter(d=>d.taskId===taskId&&!d.completed&&(!optionalInitialText||!d.text||d.text===optionalInitialText)).sort(byDate)[0];
 if(!draft){const now=new Date().toISOString();draft={id:crypto.randomUUID(),taskId,mode:task.type==="Kappaleharjoitus"?"Käsittelykappale":"Kokonainen vastaus",plan:"",text:optionalInitialText||"",versions:[],feedbacks:[],created:now,updated:now,completed:false};state.drafts.push(draft)}
 else if(optionalInitialText&&!draft.text)draft.text=optionalInitialText;
 save();go("tyopaja/"+draft.id);return draft
}
function byDate(a,b){return String(b.updated).localeCompare(String(a.updated))}
function latest(){return state.drafts.filter(d=>!d.completed&&taskById(d.taskId)).sort(byDate)[0]}
window.YH={state,save,go,refresh,esc,icon,courses,tasks,taskById,courseName,startTask,toast,courseVisual,prettyDate,profiles,activeProfile,pickProfile,createProfile,replaceState,emptyState:fresh};
const nav=[
 ["etusivu","grid","Etusivu"],["kurssit","book","Kurssit"],["tehtavat","layers","Tehtäväpankki"],["tyopaja","pen","Esseetyöpaja"],
 ["vastaukset","files","Omat vastaukset"],["tehdyt","circlecheck","Tehdyt tehtävät"],["osaaminen","target","Osaamiskartta"],["edistyminen","chart","Edistyminen"],["virheet","flag","Virhepankki"],["kertaus","history","Kertausjono"],["suunnitelma","calendar","Lukusuunnitelma"],["asetukset","sliders","Asetukset"]
];
const routeLabels={kurssi:"Kurssit",...Object.fromEntries(nav.map(([id,,title])=>[id,title]))};
function navLinks(items,current){return items.map(([id,symbol,label])=>`<a href="#${id}" class="nav-link ${id===current?"is-active":""}" ${id===current?'aria-current="page"':""}>${icon(symbol,19)}<span>${label}</span></a>`).join("")}
function shell(parts){
 const id=parts[0],current=id==="kurssi"?"kurssit":id;
 document.getElementById("sidebar").innerHTML=`<a class="brand" href="#etusivu" aria-label="Yhteiskuntaopin yo-valmentaja, etusivu"><span class="brand-icon">${icon("book",24)}</span><span>Yhteiskuntaopin<br>yo-valmentaja</span></a>
 <nav aria-label="Päävalikko"><div class="nav-group"><span class="nav-label">Työtila</span>${navLinks(nav.slice(0,4),current)}</div><div class="nav-group"><span class="nav-label">Oma opiskelu</span>${navLinks(nav.slice(4),current)}</div></nav>
 <div class="sidebar-foot"><span class="foot-icon">${icon("cap",21)}</span><span><strong>Kevään yo-koe</strong><small>${prettyDate(window.YHPlanning.settings().examDate+"T12:00:00Z")}</small></span></div>`;
 document.getElementById("topbar").innerHTML=`<div class="path"><button type="button" class="mobile-menu" aria-label="Avaa valikko" aria-controls="sidebar" aria-expanded="false">${icon("menu",22)}</button><span class="desktop-path">${icon("home",16)}<span class="path-separator">/</span>Työtila<span class="path-separator">/</span></span><strong>${esc(routeLabels[id]||"Etusivu")}</strong></div><span class="exam-term">${icon("calendar",15)}Kevät 2027</span>`;
 document.querySelector(".mobile-menu").addEventListener("click",()=>menu(true));
 document.querySelector("#sidebar").onclick=e=>{if(e.target.closest("a"))menu(false)};
 document.title=(routeLabels[id]||"Etusivu")+" · Yhteiskuntaopin yo-valmentaja"
}
function menu(open){
 const btn=document.querySelector(".mobile-menu");document.body.classList.toggle("menu-open",open);document.getElementById("scrim").hidden=!open;btn?.setAttribute("aria-expanded",String(open));
 if(open)document.querySelector("#sidebar .is-active")?.focus()
}
document.getElementById("scrim").onclick=()=>{menu(false);document.querySelector(".mobile-menu")?.focus()};
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&document.body.classList.contains("menu-open")){menu(false);document.querySelector(".mobile-menu")?.focus()}});
function summaryRow(symbol,value,label,theme){return `<div class="summary-row"><span class="summary-symbol ${theme}">${icon(symbol,17)}</span><span>${label}</span><strong>${value}</strong></div>`}
function courseCard(c){
 const done=c.topics.filter(t=>state.topicStatus[t.id]==="Hallussa").length;
 return `<a class="home-course" href="#kurssi/${c.id}"><div class="course-picture ${c.id.toLowerCase()}">${courseVisual(c.id)}<span class="course-tag">${c.id==="KERTAUS"?"Kertaus":c.id}</span></div><div class="home-course-info"><h3>${esc(c.title)}</h3><div class="course-progress" aria-hidden="true"><span style="width:${Math.round(100*done/c.topics.length)}%"></span></div><small>${done} / ${c.topics.length} aihetta hallussa</small></div></a>`
}
function action(symbol,label,detail,theme,attrs){return `<button class="quick-action" ${attrs}><span class="quick-symbol ${theme}">${icon(symbol,21)}</span><span><strong>${label}</strong><small>${esc(detail)}</small></span></button>`}
function home(){
 const recent=latest(),t=recent?taskById(recent.taskId):first;
 const totalDone=state.drafts.filter(d=>d.completed).length, draftCount=state.drafts.filter(d=>!d.completed).length;
 return `<section class="home">
 <div class="home-heading"><div class="eyebrow"><span class="heading-rule"></span>Opiskelunäkymä</div><h1>Oma työpöytä</h1><p>Harjoittele perusteltujen esseiden kirjoittamista kevään 2027 yo-kokeeseen.</p></div>
 <div class="dashboard-lead"><article class="hero"><img class="hero-art" src="art/hero.webp" alt="" fetchpriority="high"><div class="hero-ink"></div><div class="hero-content"><div class="hero-kicker">${icon(recent?"edit":"feather",15)}${recent?"Viimeisin luonnos":"Suositeltu aloitusharjoitus"}</div><h2>${esc(t.title)}</h2><p>${recent?esc(recent.text.trim().slice(0,100)||(recent.plan.trim().slice(0,100))||"Jatka harjoitusta siitä, mihin viimeksi jäit."):'Kirjoita kappale yhdenvertaisuudesta kunnan kesätyösetelien jaossa.'}</p><div class="hero-meta"><span>${esc(t.courses.map(c=>c==="KERTAUS"?"Kertaus":c).join(" + "))}</span><i></i>${icon("clock",14)} ${t.minutes} min</div><button class="hero-button" ${recent?`data-draft="${esc(recent.id)}"`:`data-start="hyva-hallinto"`}>${icon("pen",17)}${recent?"Jatka luonnosta":"Aloita kappaletreeni"}</button></div></article>
 <section class="summary-card"><h2>Opiskelutilanne</h2><div class="summary-rows">${summaryRow("circlecheck",totalDone,"Tehtyjä harjoituksia","sage")}${summaryRow("file",draftCount,"Luonnoksia","blue")}${summaryRow("bookmark",state.review.length,"Kerrattavia aiheita","gold")}</div><a class="quiet-link" href="#edistyminen">${icon("chart",15)}Näytä edistyminen</a></section></div>
 <div class="quick-actions">${action("edit","Jatka luonnosta",recent?t.title:"Omat keskeneräiset vastaukset","sage",recent?`data-draft="${esc(recent.id)}"`:'data-go="vastaukset"')}${action("layers","Aloita harjoitus","Valitse tehtävä pankista","blue",'data-go="tehtavat"')}${action("history","Kertaa tänään",state.review.length?`${state.review.length} aihetta jonossa`:"Avaa oma kertausjono","gold",'data-go="kertaus"')}</div>
 ${window.YHPlanning.home()}
 <div class="home-section-head"><h2>Omat kurssit</h2><a class="quiet-link" href="#kurssit">${icon("grid",15)}Kaikki kurssit</a></div>
 <div class="home-courses">${courses.map(courseCard).join("")}</div>
 <div class="home-section-head bank-head"><h2>Lyhyet kirjoitusharjoitukset</h2><a class="quiet-link" href="#tehtavat">Tehtäväpankki</a></div>
 <div class="short-list">${tasks.filter(x=>x.type==="Kappaleharjoitus"&&x.id!==first.id).slice(0,3).map(x=>`<button data-start="${esc(x.id)}"><span class="short-icon">${icon("pen",19)}</span><span><strong>${esc(x.title)}</strong><small>${esc(x.courses.join(" + "))} · ${esc(x.type)}</small></span><span class="short-time">${icon("clock",15)}${x.minutes} min</span></button>`).join("")}</div></section>`
}
function refresh(){
 window.YHWriting.stop();
 document.documentElement.dataset.theme=window.YHPlanning.settings().theme;
 const parts=getRoute().split("/"),id=parts[0],main=document.getElementById("sisalto");menu(false);shell(parts);
 if(id==="tyopaja"&&!parts[1]){const d=latest();if(d){location.replace("#tyopaja/"+d.id);return}startTask(first.id);return}
 if(["kurssit","kurssi","tehtavat"].includes(id)&&window.renderLearning){main.innerHTML=window.renderLearning(parts);window.bindLearning(parts)}
 else if(id==="tyopaja"&&window.renderWorkshop){main.innerHTML=window.renderWorkshop(parts[1]);window.bindWorkshop(parts[1])}
 else if(["suunnitelma","asetukset"].includes(id)){
   main.innerHTML=window.YHPlanning.render(id);
   window.YHPlanning.bind(main.querySelector(".yh-page"));
 }
 else if(["osaaminen","edistyminen","virheet"].includes(id)){
   main.innerHTML=window.YHInsights.render(id,parts[1]);
   window.YHInsights.bind(main.querySelector(".yh-page"));
   if(id==="edistyminen"){
     main.insertAdjacentHTML("beforeend",'<details class="card yh-card yh-legacy"><summary>Tehdyt harjoitukset ja toistuvat palauteteemat</summary>'+window.renderPersonal(parts)+'</details>');
     window.bindPersonal(parts);
   }
 }
 else if(["vastaukset","tehdyt","kertaus"].includes(id)&&window.renderPersonal){main.innerHTML=window.renderPersonal(parts);window.bindPersonal(parts)}
 else {main.innerHTML=home();window.YHPlanning.bind(main.querySelector(".yh-dashboard"));for(const b of main.querySelectorAll("[data-go],[data-start],[data-draft]"))b.addEventListener("click",()=>{if(b.dataset.start)startTask(b.dataset.start);else go(b.dataset.go||"tyopaja/"+b.dataset.draft)})}
}
window.addEventListener("hashchange",()=>{refresh();window.scrollTo(0,0);document.getElementById("sisalto").focus({preventScroll:true})});
window.addEventListener("storage",e=>{if(e.key===storageKey()||e.key===activeKey||e.key===profileKey){window.YHWriting.stop(false);applyState(read());refresh()}});
refresh()
})()
