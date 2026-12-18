(() => {
  'use strict';
  const app=()=>window.YH;
  const e=x=>app().esc(x);
  const marker='yhteiskuntaopin-yo-valmentaja';
  const copy=data=>JSON.parse(JSON.stringify(data));
  const isObject=x=>x!==null && typeof x==='object' && !Array.isArray(x);
  const string=x=>typeof x==='string';
  const nonempty=x=>string(x)&&x.trim().length>0;
  const number=x=>typeof x==='number' && Number.isFinite(x);
  const integer=(x,min=0)=>Number.isInteger(x)&&x>=min;
  const optional=(x,check)=>x==null||check(x);
  const list=(x,check)=>Array.isArray(x)&&x.every(check);
  const object=(x,check)=>isObject(x)&&Object.values(x).every(check);
  const date=x=>string(x)&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x;
  const stamp=x=>string(x)&&Number.isFinite(Date.parse(x));
  const mode=x=>['Esseerunko','Käsittelykappale','Kokonainen vastaus'].includes(x);
  const validOutline=x=>isObject(x)&&Object.entries(x).every(([k,v])=>k==='paragraphs'?list(v,string):string(v));
  const band=(x,min,max)=>number(x)&&x>=min&&x<=max;
  const validAssessment=a=>isObject(a)&&date(a.date)&&optional(a.updated,stamp)&&
    ['feedback','notes','strengths','improve','next'].every(key=>optional(a[key],string))&&optional(a.skills,x=>list(x,v=>v==null||[1,2,3,4,5].includes(v)))&&
    optional(a.max,n=>number(n)&&n>0)&&optional(a.score,n=>band(n,0,a.max))&&optional(a.percent,n=>band(n,0,100));
  const validQuiz=q=>isObject(q)&&typeof q.isCorrect==='boolean'&&string(q.explanation)&&optional(q.max,n=>integer(n,1)&&integer(q.score)&&q.score<=n);
  const validVersion=v=>isObject(v)&&integer(v.number,1)&&string(v.text)&&string(v.plan)&&mode(v.mode)&&stamp(v.date)&&
    optional(v.outline,validOutline)&&optional(v.assessment,validAssessment)&&optional(v.quiz,validQuiz);
  const validActivity=a=>isObject(a)&&date(a.day)&&integer(a.seconds)&&integer(a.words);
  const validChange=c=>isObject(c)&&integer(c.from,1)&&integer(c.to,1)&&string(c.effect)&&string(c.note);
  const validFeedback=f=>isObject(f)&&integer(f.version,1)&&stamp(f.date)&&['focus','strongQuote','reason','editQuote','question'].every(k=>string(f[k]))&&optional(f.change,validChange);
  const validRound=r=>isObject(r)&&integer(r.version,1)&&integer(r.strongIdx)&&integer(r.editIdx)&&string(r.reason)&&string(r.focus);
  const validDraft=d=>{
    if(!isObject(d)||!nonempty(d.id)||!nonempty(d.taskId)||!string(d.text)||!string(d.plan)||!mode(d.mode)||!stamp(d.updated)||!stamp(d.created)||typeof d.completed!=='boolean'||!optional(d.completedAt,stamp))return false;
    if(!list(d.versions,validVersion)||!list(d.feedbacks,validFeedback)||!optional(d.activity,x=>list(x,validActivity))||!optional(d.outline,validOutline))return false;
    const versions=new Set(d.versions.map(v=>v.number));
    const validReference=n=>versions.has(n);
    const validLinks=c=>validChange(c)&&validReference(c.from)&&validReference(c.to);
    return versions.size===d.versions.length&&d.feedbacks.every(f=>validReference(f.version)&&optional(f.change,validLinks))&&
      optional(d.round,r=>validRound(r)&&validReference(r.version))&&optional(d.comparison,validLinks)&&optional(d.reviseFrom,validReference)&&
      optional(d.quizChoices,x=>list(x,n=>n==null||integer(n)))&&optional(d.quizChoice,n=>integer(n))&&optional(d.quizResult,n=>integer(n))&&optional(d.fontSize,n=>[16,18,20,22].includes(n))&&
      optional(d.pinPrompt,x=>typeof x==='boolean')&&optional(d.stage,s=>['write','assessment','compare'].includes(s));
  };
  const course=c=>['YH01','YH02','YH03','YH04','KERTAUS'].includes(c);
  const validError=x=>isObject(x)&&nonempty(x.id)&&nonempty(x.title)&&course(x.course)&&string(x.topic)&&optional(x.taskId,string)&&
    optional(x.quote,string)&&optional(x.fix,string)&&date(x.last)&&typeof x.mastered==='boolean'&&list(x.occurrences,nonempty);
  const validSession=s=>isObject(s)&&nonempty(s.id)&&nonempty(s.title)&&date(s.date)&&integer(s.minutes,1)&&s.minutes<=10080&&
    ['Kurssisisällöt','Esseen kirjoittaminen','Palautteen käsittely','Kertaus'].includes(s.kind)&&['planned','active','done'].includes(s.status)&&
    (!s.course||course(s.course))&&optional(s.topic,string)&&optional(s.taskId,string)&&optional(s.draftId,string)&&optional(s.updated,stamp)&&optional(s.deleted,x=>typeof x==='boolean');
  const validSettings=s=>isObject(s)&&date(s.examDate)&&integer(s.minutes,15)&&s.minutes<=10080&&['I','A','B','C','M','E','L'].includes(s.grade)&&
    ['light','dark'].includes(s.theme)&&list(s.priority,course)&&list(s.days,n=>integer(n)&&n<=6)&&s.days.length>0;
  function safeShape(value,depth=0){
    if(depth>32)return false;
    if(!value||typeof value!=='object')return true;
    return Object.entries(value).every(([key,v])=>!['__proto__','constructor','prototype'].includes(key)&&safeShape(v,depth+1));
  }
  function parse(raw){
    const data=JSON.parse(raw);
    if(!safeShape(data))throw new Error('Tiedostossa on virheellinen rakenne.');
    if(!isObject(data)||data.format!==marker||data.version!==1)throw new Error('Valitse yo-valmentajan JSON-varmuuskopio.');
    const s=data.study;
    if(!isObject(s)||!list(s.drafts,validDraft)||!object(s.topicOrder,items=>list(items,nonempty))||!object(s.topicStatus,status=>['Harjoiteltava','Kesken','Hallussa'].includes(status))||!list(s.review,nonempty)||
      !optional(s.selfRatings,x=>object(x,n=>n==null||[1,2,3,4,5].includes(n)))||!optional(s.errors,x=>list(x,validError))||!optional(s.sessions,x=>list(x,validSession))||
      !optional(s.settings,validSettings)||!optional(s.weekTargets,x=>isObject(x)&&Object.entries(x).every(([d,n])=>date(d)&&integer(n,15)&&n<=10080))||!optional(s.lastBackup,stamp))throw new Error('Varmuuskopiossa on puuttuvia tai virheellisiä opiskelutietoja.');
    return s;
  }
  function unique(items,key,combine=(old,recent)=>recent) {
    const found=new Map();
    items.forEach(item=>{const id=key(item);found.set(id,found.has(id)?combine(found.get(id),item):item);});
    return [...found.values()];
  }
  const newer=(a,b,key)=>String(a[key]||'')>String(b[key]||'')?a:b;
  function mergeDraft(a,b){
    const preferred=newer(a,b,'updated');
    const versions=[...a.versions];
    const map=new Map();
    const fingerprint=v=>JSON.stringify([v.date,v.text,v.plan,v.mode,v.outline??null]);
    let high=Math.max(0,...versions.map(v=>v.number),...b.versions.map(v=>v.number));
    for(const version of b.versions){
      const same=versions.find(v=>fingerprint(v)===fingerprint(version));
      if(same){
        map.set(version.number,same.number);
        if(version.assessment)same.assessment=newer(same.assessment||{},version.assessment,'updated');
        if(!same.quiz && version.quiz)same.quiz=version.quiz;
      } else {
        const n=versions.some(v=>v.number===version.number)?++high:version.number;
        versions.push({...version,number:n});
        map.set(version.number,n);
      }
    }
    const remap=change=>change&&({...change,from:map.get(change.from),to:map.get(change.to)});
    const imported=b.feedbacks.map(f=>({...f,version:map.get(f.version),change:remap(f.change)}));
    const completedAt=[a,b].map(d=>d.completedAt || (d.completed?d.updated:'')).filter(Boolean).sort().at(0);
    const result={...preferred,completedAt,versions:versions.sort((x,y)=>x.number-y.number),
      feedbacks:unique([...a.feedbacks,...imported],f=>f.version,(x,y)=>newer(x,y,'date')),
      activity:unique([...(a.activity||[]),...(b.activity||[])],v=>v.day,(x,y)=>({day:x.day,seconds:Math.max(x.seconds,y.seconds),words:Math.max(x.words,y.words)}))};
    if(preferred===b){
      if(b.reviseFrom)result.reviseFrom=map.get(b.reviseFrom);
      if(b.round)result.round={...b.round,version:map.get(b.round.version)};
      result.comparison=remap(b.comparison);
    }
    return result;
  }
  function merge(base,incoming){
    const a=copy(base), b=copy(incoming);
    return {...a,...b,drafts:unique([...a.drafts,...b.drafts],d=>d.id,(x,y)=>{
      if(x.taskId!==y.taskId)throw new Error('Sama vastaustunniste kuuluu kahteen eri tehtävään.');
      return mergeDraft(x,y);
    }),
    topicStatus:{...a.topicStatus,...b.topicStatus},topicOrder:{...a.topicOrder,...b.topicOrder},
    review:[...new Set([...a.review,...b.review])],selfRatings:{...a.selfRatings,...b.selfRatings},weekTargets:{...a.weekTargets,...b.weekTargets},
    sessions:unique([...(a.sessions||[]),...(b.sessions||[])],x=>x.id,(x,y)=>newer(x,y,'updated')),
    errors:unique([...(a.errors||[]),...(b.errors||[])],x=>x.course+'/'+x.topic+'/'+x.title.trim().toLocaleLowerCase('fi'),
      (x,y)=>({...newer(x,y,'last'),occurrences:[...new Set([...x.occurrences,...y.occurrences])]})),
    lastBackup:[a.lastBackup,b.lastBackup].filter(Boolean).sort().at(-1)};
  }
  function packageData(){
    return JSON.stringify({format:marker,version:1,study:app().state},null,2);
  }
  function render(){
    const profiles=app().profiles();
    const current=app().activeProfile();
    return '<section class="card yh-card"><h2>Tämän selaimen opiskeluprofiili</h2><p>Jokaisella profiililla on omat tiedot. Valitse profiilisi, kun käytät yhteistä selainta.</p>'+
      window.YHInsights.select('profile','Aktiivinen profiili',profiles.map(x=>[x.id,x.name]),current)+
      '<form id="yh-new-profile"><label>Uuden profiilin nimi<input name="name" required maxlength="70"></label><button class="button secondary">Luo profiili</button></form></section>'+
      '<section class="card yh-card" id="yh-backup"><h2>Varmuuskopiointi</h2><p>Viimeisin varmuuskopio · '+(app().state.lastBackup?e(app().prettyDate(app().state.lastBackup))+' klo '+e(new Date(app().state.lastBackup).toLocaleTimeString('fi-FI',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Helsinki'})):'Ei vielä varmuuskopiota')+'</p>'+
      '<button class="button primary" type="button" data-export>Vie opiskelutiedot</button>'+
      '<form id="yh-import"><h3>Tuo opiskelutiedot</h3><label>JSON-varmuuskopio<input type="file" name="backup" accept=".json,application/json" required></label>'+
      window.YHInsights.select('operation','Palautustapa',[['merge','Yhdistä tiedot'],['replace','Korvaa nykyiset tiedot']],'merge')+
      '<label class="yh-check" hidden><input type="checkbox" name="confirm">Vahvistan, että aktiivisen profiilin nykyiset tiedot korvataan.</label>'+
      '<button class="button secondary">Tuo opiskelutiedot</button><p id="yh-import-status" role="status"></p></form></section>';
  }
  function bind(root){
    root.querySelector('[name=profile]')?.addEventListener('change',ev=>app().pickProfile(ev.target.value));
    root.querySelector('#yh-new-profile')?.addEventListener('submit',ev=>{
      ev.preventDefault();
      app().createProfile(ev.target.elements.name.value);
    });
    root.querySelector('[data-export]')?.addEventListener('click',()=>{
      app().state.lastBackup=new Date().toISOString();
      const url=URL.createObjectURL(new Blob([packageData()],{type:'application/json'}));
      const link=document.createElement('a');
      link.href=url;link.download='yo-valmentaja-'+window.YHWriting.day()+'.json';link.click();
      setTimeout(()=>URL.revokeObjectURL(url),2000);
      app().save();app().refresh();app().toast('Varmuuskopio ladattu.');
    });
    const restore=root.querySelector('#yh-import');
    if(!restore)return;
    const confirmation=restore.elements.confirm;
    restore.elements.operation.addEventListener('change',()=>{
      const replacing=restore.elements.operation.value==='replace';
      confirmation.parentElement.hidden=!replacing;
      confirmation.required=replacing;
      confirmation.checked=false;
    });
    restore.addEventListener('submit',async ev=>{
      ev.preventDefault();
      const status=restore.querySelector('#yh-import-status');
      const file=restore.elements.backup.files[0];
      if(!file || file.size>24*1024*1024){status.textContent='Valitse enintään 24 Mt:n JSON-tiedosto.';return;}
      const replacing=restore.elements.operation.value==='replace';
      if(replacing && !confirmation.checked){status.textContent='Vahvista ensin tietojen korvaaminen.';return;}
      const profile=app().activeProfile();
      try{
        const data=parse(await file.text());
        if(profile!==app().activeProfile()||!restore.isConnected)throw new Error('Profiili vaihtui. Valitse tiedosto uudelleen.');
        const incoming=merge(replacing?app().emptyState():app().state,data);
        if(app().replaceState(incoming))app().toast(replacing?'Opiskelutiedot palautettu.':'Opiskelutiedot yhdistetty.');
        else status.textContent='Tallennus ei onnistunut. Tarkista selaimen tallennustila.';
      } catch(error){status.textContent=error instanceof SyntaxError?'Tiedostoa ei voitu lukea JSON-muodossa.':error.message;}
    });
  }
  window.YHBackup={render,bind,parse,merge,packageData};
})();
