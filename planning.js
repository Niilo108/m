(() => {
  'use strict';
  const app=()=>window.YH;
  const i=window.YHInsights;
  const w=window.YHWriting;
  const e=x=>app().esc(x);
  const examDate='2027-04-02';
  const dateSource='https://www.ylioppilastutkinto.fi/fi/tutkinnon-suorittaminen/koepaivat/kevaan-2027-koepaivat';
  const grades=['I','A','B','C','M','E','L'];
  const weekdays=['Maanantai','Tiistai','Keskiviikko','Torstai','Perjantai','Lauantai','Sunnuntai'];
  const kinds=['Kurssisisällöt','Esseen kirjoittaminen','Palautteen käsittely','Kertaus'];
  const statuses=[['planned','Suunniteltu'],['active','Kesken'],['done','Tehty']];
  const defaults={examDate,grade:'L',minutes:180,priority:['YH01','YH04'],days:[0,2,4,6],theme:'light'};
  const settings=()=>({...defaults,...app().state.settings});
  const getSessions=()=>app().state.sessions||[];
  const daysUntil=()=>Math.round((Date.parse(settings().examDate)-Date.parse(i.today()))/86400000);
  const sourceLink='<a href="'+dateSource+'" target="_blank" rel="noopener noreferrer">YTL:n viralliset koepäivät</a>';
  const courses=()=>app().courses.map(c=>[c.id,c.title]);
  const tasks=()=>app().tasks.map(t=>[t.id,t.title]);
  const selectedCourse=task=>settings().priority.find(c=>task.courses.includes(c)) || task.courses[0];
  const findDraft=id=>app().state.drafts.find(d=>d.id===id);
  const targetMinutes=start=>app().state.weekTargets?.[start] || settings().minutes;
  const sessionsInWeek=start=>getSessions().filter(s=>!s.deleted && i.week(s.date)===start);
  const allActivity=()=>i.rows().flatMap(r=>r.activity.map(a=>({...a,draftId:r.d.id})));
  const endOfWeek=start=>i.addDays(start,6);
  const minutesForWeek=start=>Math.round((allActivity().filter(a=>i.week(a.day)===start).reduce((sum,a)=>sum+a.seconds,0)) / 60)+
    sessionsInWeek(start).filter(s=>s.status==='done' && !hasLoggedDraft(s)).reduce((sum,s)=>sum+s.minutes,0);
  const hasLoggedDraft=s=>Boolean(s.draftId&&findDraft(s.draftId)?.activity?.some(a=>i.week(a.day)===i.week(s.date)));
  const statusOf=s=>{
    const d=findDraft(s.draftId);
    if(s.status==='done' || d?.completed)return 'done';
    return d?.text || s.status==='active'?'active':'planned';
  };
  function rankedTasks(limit,options={}) {
    const rs=i.rows(), config=settings(), state=app().state, urgency=daysUntil();
    const thisWeek=i.week(i.today());
    const remaining=Math.max(0,targetMinutes(thisWeek)-minutesForWeek(thisWeek));
    const activeErrors=(state.errors||[]).filter(err=>!err.mastered);
    const byTopic=new Map();
    const activeWeek=sessionsInWeek(i.week(i.today())).filter(s=>statusOf(s)!=='done');
    return app().tasks.flatMap(task=>{
      const taskRows=rs.filter(r=>r.task.id===task.id);
      const drafts=state.drafts.filter(d=>d.taskId===task.id);
      const pending=[...drafts].filter(d=>!d.completed && d.text).sort((a,b)=>b.updated.localeCompare(a.updated))[0];
      const revised=[...drafts].filter(d=>{
        const latest=d.versions.at(-1);
        return (latest?.assessment || d.feedbacks.some(f=>f.version===latest?.number)) && latest?.text===d.text && d.versions.length>0;
      }).sort((a,b)=>b.updated.localeCompare(a.updated))[0];
      const plan=activeWeek.find(s=>s.taskId===task.id);
      const duration=revised?Math.min(30,task.minutes):task.minutes;
      if(duration>limit || (options.filter && !options.filter(task)))return [];
      let points=0, reasons=[];
      const add=(value,reason)=>{points+=value;reasons.push([value,reason]);};
      if(revised)add(38,'Viimeisin arvioitu versio odottaa muokkausta.');
      else if(pending)add(30,'Sinulla on tähän tehtävään keskeneräinen vastaus.');
      for(const topic of i.topics(task)){
        if(!byTopic.has(topic))byTopic.set(topic,i.summarize(rs.filter(r=>i.topics(r.task).includes(topic))));
      }
      const coverage=i.topics(task).map(t=>byTopic.get(t));
      const known=coverage.filter(m=>m.estimate!==null);
      if(known.some(m=>m.estimate<70))add(24,'Aiheen pisteet osoittavat, että lisäharjoittelu kannattaa.');
      else if(taskRows.some(r=>r.scored?.score<70))add(16,'Aiempi tuloksesi tästä tehtävästä jäi alle 70 prosentin.');
      if(coverage.some(m=>m.date && m.date<i.addDays(i.today(),-21)))add(18,'Aiheen edellisestä harjoituksesta on yli kolme viikkoa.');
      if(activeErrors.some(err=>i.topics(task).includes(err.topic)))add(21,'Aihe liittyy virhepankin harjoiteltavaan kohtaan.');
      if(i.topics(task).some(t=>state.review.includes(t)))add(15,'Aihe odottaa kertausjonossa.');
      if(plan)add(plan.date===i.today()?22:6,'Tehtävä on tämän viikon lukusuunnitelmassa.');
      if(task.courses.some(c=>config.priority.includes(c)))add(9,'Tehtävä harjoittaa painottamaasi kurssia.');
      if(i.essay(task))add(urgency>=0 && urgency<=21?14:7,'Harjoitus kehittää esseekirjoittamista.');
      if(taskRows.length===0)add(8,'Tehtävä tarjoaa uuden harjoittelutilanteen.');
      if(remaining && duration<=remaining)add(4,'Harjoitus mahtuu viikon jäljellä olevaan tavoiteaikaan.');
      const reason=reasons.sort((a,b)=>b[0]-a[0])[0]?.[1] || 'Harjoitus mahtuu käytettävissä olevaan aikaan.';
      return [{task,draft:revised||pending,duration,points,reason,revision:Boolean(revised)}];
    }).sort((a,b)=>b.points-a.points||a.duration-b.duration||a.task.id.localeCompare(b.task.id));
  }
  function defaultWeek(start) {
    const config=settings();
    const minutes=targetMinutes(start);
    const base=[45,75,30].map(n=>Math.round(n*minutes/180));
    base.push(minutes-base.reduce((s,n)=>s+n,0));
    const validDays=config.days;
    const picked=new Set();
    return kinds.map((kind,index)=>{
      const date=i.addDays(start,validDays[Math.floor(index*validDays.length/kinds.length)]);
      const matches=rankedTasks(base[index],{filter:t=>index===1?i.essay(t):index===3?t.type==='Käsitekertaus'||t.options||t.items:!t.options&&!t.items});
      const choice=index===2?matches.find(x=>x.revision):matches.find(x=>!picked.has(x.task.id));
      if(choice)picked.add(choice.task.id);
      return {id:'viikko-'+start+'-'+index,date,kind,title:choice?.task.title || kind,minutes:base[index],
        course:choice?selectedCourse(choice.task):config.priority[index%config.priority.length]||'',taskId:choice?.task.id||'',draftId:choice?.draft?.id||'',status:'planned'};
    });
  }
  let view='week', current=i.week(i.today()), editId='', chosenTime=30;
  function showSessions(start,end) {
    const explicit=getSessions().filter(s=>!s.deleted && s.date>=start && s.date<=end);
    const existing=new Set(getSessions().map(s=>s.id));
    const defaults=[];
    for(let d=i.week(start);d<=end;d=i.addDays(d,7)){
      if(d< i.week(i.today()) || d>settings().examDate)continue;
      defaults.push(...defaultWeek(d).filter(s=>!existing.has(s.id) && s.date>=start && s.date<=end && s.date<=settings().examDate));
    }
    return [...explicit,...defaults].sort((a,b)=>a.date.localeCompare(b.date)||a.kind.localeCompare(b.kind));
  }
  function launchControl(session) {
    return session.taskId?'<button type="button" class="button secondary" data-session-open="'+e(session.id)+'">'+(session.draftId?'Avaa vastaus':'Aloita harjoitus')+'</button>':'';
  }
  function sessionCard(s) {
    const status=statusOf(s);
    return '<details class="yh-session"><summary><span>'+e(s.title)+'</span><small>'+e(statuses.find(([k])=>k===status)?.[1])+' · '+s.minutes+' min</small></summary>'+
      '<p>'+e(s.kind)+' · '+e(s.course || 'Oma opiskelu')+'</p>'+
      '<div class="yh-actions">'+launchControl(s)+'<button class="button secondary" type="button" data-session-edit="'+e(s.id)+'">Muokkaa tai siirrä</button>'+
      (status==='done'?'':'<button class="button secondary" type="button" data-session-done="'+e(s.id)+'">Merkitse tehdyksi</button>')+'</div></details>';
  }
  function editForm(s) {
    return '<form id="yh-session-form" class="card yh-card"><h2>'+(s?.id?'Muokkaa opiskelukertaa':'Lisää opiskelukerta')+'</h2><div class="yh-fields">'+
      '<label>Otsikko<input name="title" required maxlength="200" value="'+e(s?.title)+'"></label>'+
      '<label>Päivä<input type="date" name="date" required value="'+e(s?.date || i.today())+'"></label><label>Minuutit<input name="minutes" type="number" min="1" max="1440" required value="'+(s?.minutes || 30)+'"></label>'+
      i.select('kind','Opiskelutapa',kinds.map(k=>[k,k]),s?.kind || kinds[0])+i.select('course','Kurssi',[['','Valinnainen'],...courses()],s?.course || '')+
      i.select('taskId','Tehtävä',[['','Ei sivuston tehtävää'],...tasks()],s?.taskId || '')+i.select('status','Tila',statuses,s?.status || 'planned')+
      '<label>Aihe<select name="topic"><option value="">Valinnainen</option>'+[...new Map(app().courses.flatMap(c=>c.topics).map(t=>[t.id,t.title]))].map(([id,title])=>'<option value="'+e(id)+'" '+(s?.topic===id?'selected':'')+'>'+e(title)+'</option>').join('')+'</select></label></div>'+
      '<div class="yh-actions"><button class="button primary">Tallenna</button><button type="button" class="button secondary" data-session-cancel>Peruuta</button>'+
      (s?.id?'<button type="button" class="button secondary" data-session-delete="'+e(s.id)+'">Poista opiskelukerta</button>':'')+'</div></form>';
  }
  function plan() {
    const weeks=view==='week';
    const monthStart=current.slice(0,7)+'-01';
    const first=weeks?i.week(current):i.week(monthStart);
    const length=weeks?7:42;
    const last=i.addDays(first,length-1);
    const timeline=showSessions(first,last);
    const date=current+'T12:00:00Z';
    const label=weeks?i.dayLabel(first)+' – '+i.dayLabel(last):new Intl.DateTimeFormat('fi-FI',{year:'numeric',month:'long'}).format(new Date(date));
    const actualWeek=weeks?first:i.week(i.today());
    const countdown=daysUntil();
    const practice=i.rows().filter(row=>row.date>=first && row.date<=last);
    const linked=new Set(timeline.map(s=>s.draftId).filter(Boolean));
    const historical=practice.filter(row=>!linked.has(row.d.id));
    const displayed=editId && timeline.find(s=>s.id===editId);
    return i.heading('Lukusuunnitelma','<p>Kokeeseen '+(countdown>=0?countdown+' päivää':'asetettu koepäivä on ohitettu')+' · Tavoite '+e(settings().grade)+'</p>')+
      '<div class="yh-actions"><button class="button secondary" data-calendar="week" aria-pressed="'+weeks+'">Viikko</button><button class="button secondary" data-calendar="month" aria-pressed="'+!weeks+'">Kuukausi</button>'+
      '<button class="button secondary" data-calendar="prev">Edellinen</button><button class="button secondary" data-calendar="today">Tänään</button><button class="button secondary" data-calendar="next">Seuraava</button>'+
      '<button class="button primary" data-session-new>Lisää opiskelukerta</button>'+i.escapeLink('asetukset','Asetukset')+'</div>'+
      '<section class="card yh-card"><h2>'+e(label)+'</h2><p>Viikon tavoite · '+minutesForWeek(actualWeek)+' / '+targetMinutes(actualWeek)+' min</p>'+
      (weeks?'<form id="yh-week-target" class="yh-actions"><label>Tämän viikon tavoite (min)<input type="number" name="minutes" min="15" max="10080" value="'+targetMinutes(actualWeek)+'" required></label><button class="button secondary">Tallenna viikon tavoite</button></form>':'')+
      '<div class="yh-calendar">'+Array.from({length},(_,index)=>{
        const day=i.addDays(first,index), dateName=weekdays[index%7]+' '+i.dayLabel(day);
        return '<article class="yh-day '+(day===i.today()?'is-today':'')+' '+(!weeks&&day.slice(0,7)!==current.slice(0,7)?'outside':'')+'"><h3>'+e(dateName)+'</h3>'+
          timeline.filter(s=>s.date===day).map(sessionCard).join('')+
          historical.filter(row=>row.date===day).map(r=>'<p><a href="#tyopaja/'+e(r.d.id)+'">'+e(r.task.title)+'</a> · '+(r.completed?'Tehty':'Kesken')+'</p>').join('')+'</article>';
      }).join('')+'</div></section>'+(editId==='new'||displayed?editForm(displayed):'');
  }
  function settingsPage() {
    const config=settings();
    return i.heading('Asetukset')+'<form class="card yh-card" id="yh-settings"><h2>Opiskelutavoite</h2><div class="yh-fields">'+
      '<label>Koepäivä<input type="date" name="examDate" value="'+e(config.examDate)+'" required></label>'+
      i.select('grade','Tavoitearvosana',grades.map(g=>[g,g]),config.grade)+
      '<label>Viikoittainen opiskeluaika (min)<input type="number" name="minutes" min="15" max="10080" required value="'+config.minutes+'"></label>'+
      i.select('theme','Ulkoasu',[['light','Vaalea'],['dark','Tumma']],config.theme)+'</div><p>'+sourceLink+'</p>'+
      '<fieldset><legend>Painotettavat kurssit</legend>'+courses().map(([id,title])=>'<label class="yh-check"><input type="checkbox" name="priority" value="'+e(id)+'" '+(config.priority.includes(id)?'checked':'')+'>'+e(title)+'</label>').join('')+'</fieldset>'+
      '<fieldset><legend>Opiskelupäivät</legend>'+weekdays.map((title,n)=>'<label class="yh-check"><input type="checkbox" name="days" value="'+n+'" '+(config.days.includes(n)?'checked':'')+'>'+title+'</label>').join('')+'</fieldset>'+
      '<button class="button primary">Tallenna asetukset</button></form>'+window.YHBackup.render();
  }
  function suggestion() {
    const choice=rankedTasks(chosenTime)[0];
    if(!choice)return '<p>Käytettävään aikaan voi kerrata yhden käsitteen kertausjonosta.</p>'+i.escapeLink('kertaus','Avaa kertausjono');
    return '<p><strong>'+e(choice.task.title)+'</strong> · '+choice.duration+' min</p><p>'+e(choice.reason)+'</p>'+
      (choice.draft?i.escapeLink('tyopaja/'+choice.draft.id,choice.revision?'Muokkaa vastausta':'Jatka vastausta'):
        '<button class="button primary" type="button" data-recommended="'+e(choice.task.id)+'">Aloita harjoitus</button>');
  }
  function home() {
    const date=i.today();
    const currentWeek=i.week(date);
    const planToday=showSessions(date,date);
    const rows=i.rows();
    const ratings=rows.flatMap(r=>r.assessments.filter(a=>a.version.assessment)).sort((a,b)=>b.date.localeCompare(a.date)||b.version.number-a.version.number);
    const latest=ratings[0];
    const draft=[...app().state.drafts].filter(d=>!d.completed && d.text && i.essay(app().taskById(d.taskId)||{})).sort((a,b)=>b.updated.localeCompare(a.updated))[0];
    const improvements=[...new Set([...(app().state.errors||[]).filter(x=>!x.mastered).map(x=>x.title),...ratings.map(x=>x.version.assessment.improve).filter(x=>x?.trim())])].slice(0,3);
    const mastery=i.summarize(rows);
    const queued=app().state.review.map(i.findTopic).filter(Boolean);
    return '<div class="yh-dashboard yh-page"><div class="yh-stats">'+i.stat('Päivää kokeeseen',Math.max(0,daysUntil()))+
      i.stat('Viikon opiskelutavoite',minutesForWeek(currentWeek)+' / '+targetMinutes(currentWeek)+' min')+
      i.stat('Osaamisen kehityssuunta',mastery.delta==null?'Odottaa tuloksia':w.number(mastery.delta)+' %-yks.')+'</div>'+
      '<div class="yh-plots"><section class="card yh-card"><h2>Paljonko sinulla on aikaa?</h2><div class="yh-actions">'+[5,10,20,30,45,60,90].map(n=>'<button class="button secondary" data-budget="'+n+'" aria-pressed="'+(n===chosenTime)+'">'+n+' min</button>').join('')+'</div>'+
      '<form id="yh-budget"><label>Oma aika (min)<input type="number" name="minutes" min="1" max="1440" value="'+chosenTime+'" required></label><button class="button secondary">Suosittele harjoitusta</button></form><div id="yh-suggestion">'+suggestion()+'</div></section>'+
      '<section class="card yh-card"><h2>Tänään</h2>'+(planToday.length?planToday.map(sessionCard).join(''):'<p>Tälle päivälle ei ole opiskelukertoja.</p>')+
      i.escapeLink('suunnitelma','Avaa lukusuunnitelma')+'</section></div>'+
      '<div class="yh-plots"><section class="card yh-card"><h2>Omat esseet</h2>'+
      (draft?'<p>Keskeneräinen · <a href="#tyopaja/'+e(draft.id)+'">'+e(app().taskById(draft.taskId).title)+'</a></p>':'<p>Keskeneräisiä esseitä ei vielä ole.</p>')+
      (latest?'<p>Viimeksi arvioitu · <a href="#tyopaja/'+e(latest.d.id)+'">'+e(latest.task.title)+'</a> · '+w.percentText(latest.score)+'</p>':'<p>Ensimmäinen tallentamasi arviointi näkyy tässä.</p>')+'</section>'+
      '<section class="card yh-card"><h2>Kerrattavaa</h2>'+(improvements.length?'<ul>'+improvements.map(x=>'<li>'+e(x)+'</li>').join('')+'</ul>':'<p>Tallennetut kehityskohteet näkyvät tässä.</p>')+
      (queued.length?'<p>'+queued.slice(0,5).map(t=>e(t.title)).join(' · ')+'</p>':'')+i.escapeLink('kertaus','Avaa kertausjono')+'</section></div></div>';
  }
  function saveSession(session){
    const sessions=app().state.sessions ||= [];
    const old=sessions.findIndex(s=>s.id===session.id);
    if(old===-1)sessions.push(session);
    else sessions[old]=session;
    app().save();
  }
  function bind(root) {
    const lookup=id=>getSessions().find(s=>s.id===id)||defaultWeek(i.week(i.today())).find(s=>s.id===id)||
      (/^viikko-\d{4}-\d{2}-\d{2}-\d$/.test(id)?defaultWeek(id.slice(7,17)).find(s=>s.id===id):null);
    const rerender=scroll=>{app().refresh();if(scroll)document.getElementById(scroll)?.scrollIntoView({block:'start'});};
    root.addEventListener('click',ev=>{
      const b=ev.target.closest('button');
      if(!b)return;
      const d=b.dataset;
      if(d.calendar){
        if(d.calendar==='today')current=i.today();
        else if(d.calendar==='week'||d.calendar==='month')view=d.calendar;
        else {
          const direction=d.calendar==='next'?1:-1;
          current=view==='week'?i.addDays(current,7*direction):new Date(Date.UTC(+current.slice(0,4),+current.slice(5,7)-1+direction,1)).toISOString().slice(0,10);
        }
        editId='';rerender();
      }
      if('sessionNew' in d || d.sessionEdit){editId=d.sessionEdit ||'new';rerender('yh-session-form');}
      if('sessionCancel' in d){editId='';rerender();}
      if(d.sessionDelete){const s=lookup(d.sessionDelete);if(s){saveSession({...s,deleted:true,updated:new Date().toISOString()});editId='';rerender();}}
      if(d.sessionDone){const s=lookup(d.sessionDone);if(s){saveSession({...s,status:'done',updated:new Date().toISOString()});rerender();}}
      if(d.sessionOpen){
        const s=lookup(d.sessionOpen);
        if(!s)return;
        const draft=findDraft(s.draftId)||app().startTask(s.taskId);
        if(draft){
          saveSession({...s,draftId:draft.id,course:s.course||selectedCourse(app().taskById(s.taskId)),status:s.status==='done'?'done':'active',updated:new Date().toISOString()});
          app().go('tyopaja/'+draft.id);
        }
      }
      if(d.budget){chosenTime=+d.budget;root.querySelector('[name=minutes]').value=chosenTime;root.querySelectorAll('[data-budget]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));root.querySelector('#yh-suggestion').innerHTML=suggestion();}
      if(d.recommended)app().startTask(d.recommended);
    });
    root.addEventListener('submit',ev=>{
      const form=ev.target;
      const data=new FormData(form);
      if(form.id==='yh-session-form'){
        ev.preventDefault();
        const old=editId==='new'?null:lookup(editId);
        const title=String(data.get('title')).trim();
        if(!title){app().toast('Kirjoita opiskelukerran otsikko.');return;}
        const taskId=String(data.get('taskId'));
        saveSession({...Object.fromEntries(data),title,id:old?.id || crypto.randomUUID(),draftId:taskId===old?.taskId?old?.draftId||'':'',
          minutes:+data.get('minutes'),updated:new Date().toISOString()});
        current=String(data.get('date'));editId='';rerender();
      }
      if(form.id==='yh-budget'){
        ev.preventDefault();
        chosenTime=+data.get('minutes');
        root.querySelectorAll('[data-budget]').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.budget===chosenTime)));
        root.querySelector('#yh-suggestion').innerHTML=suggestion();
      }
      if(form.id==='yh-week-target'){
        ev.preventDefault();
        (app().state.weekTargets ||= {})[i.week(current)]=+data.get('minutes');
        app().save();rerender();app().toast('Viikon tavoite tallennettu.');
      }
      if(form.id==='yh-settings'){
        ev.preventDefault();
        const days=data.getAll('days').map(Number);
        if(!days.length){app().toast('Valitse vähintään yksi opiskelupäivä.');return;}
        app().state.settings={examDate:String(data.get('examDate')),grade:String(data.get('grade')),minutes:+data.get('minutes'),
          priority:data.getAll('priority'),days,theme:String(data.get('theme'))};
        app().save();rerender();app().toast('Asetukset tallennettu.');
      }
    });
    window.YHBackup.bind(root);
  }
  window.YHPlanning={render:id=>'<div class="yh-page">'+(id==='asetukset'?settingsPage():plan())+'</div>',bind,home,settings,rankedTasks,minutesForWeek,hasLoggedDraft,statusOf};
})();
