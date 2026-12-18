(() => {
  'use strict';
  const app=()=>window.YH;
  const w=window.YHWriting;
  const e=value=>app().esc(value);
  const average=values=>values.length?values.reduce((sum,n)=>sum+n,0)/values.length:null;
  const essay=task=>['Essee','Yo-essee','Kappaleharjoitus'].includes(task.type);
  const category=task=>task.options||task.items?'Monivalinnat':essay(task)?'Esseet ja kappaleet':task.type==='Käsitekertaus'?'Käsitetehtävät':'Muut kirjalliset';
  const topics=task=>[task.topic,...(task.topics||[])];
  const inRange=(date,from='',to='9999')=>Boolean(date && date>=from && date<=to);
  const addDays=(day,n)=>new Date(Date.parse(day+'T12:00:00Z')+n*86400000).toISOString().slice(0,10);
  const week=day=>addDays(day,-(new Date(day+'T12:00:00Z').getUTCDay()+6)%7);
  const today=()=>w.day();
  const dayLabel=d=>d?app().prettyDate(d+'T12:00:00Z'):'—';
  const fromStamp=d=>d && Number.isFinite(Date.parse(d))?w.day(d):'';
  const assessmentStamp=a=>a.version.assessment?.updated || a.version.date;
  const byRecent=(a,b)=>b.date.localeCompare(a.date)||
    assessmentStamp(b).localeCompare(assessmentStamp(a))||b.version.number-a.version.number;
  const taskMatches=(task,{course,topic,type})=>task &&
    (!course || task.courses.includes(course)) && (!topic || topics(task).includes(topic)) && (!type || task.type===type);
  const findTopic=id=>app().courses.flatMap(c=>c.topics).find(t=>t.id===id);
  const escapeLink=(href,label)=>'<a class="button secondary" href="#'+e(href)+'">'+e(label)+'</a>';
  const select=(name,label,opts,value)=>'<label>'+e(label)+'<select name="'+name+'">'+opts.map(([key,text])=>'<option value="'+e(key)+'" '+(key===value?'selected':'')+'>'+e(text)+'</option>').join('')+'</select></label>';
  const heading=(title,body='')=>'<header class="yh-heading"><h1>'+title+'</h1>'+body+'</header>';
  const stat=(label,value)=>'<div class="yh-stat"><strong>'+e(value)+'</strong><span>'+e(label)+'</span></div>';
  function rows(filters={}) {
    const {from,to}=filters;
    return app().state.drafts.flatMap(d=>{
      const task=app().taskById(d.taskId);
      if(!taskMatches(task,filters))return [];
      const versions=d.versions || [];
      const activity=(d.activity||[]).filter(a=>inRange(a.day,from,to));
      const submitted=fromStamp(d.completedAt || (d.completed ? d.updated : ''));
      const assessments=versions.flatMap(version=>{
        const date=version.assessment?.date || fromStamp(version.date);
        if (!inRange(date,from,to) || (!version.assessment && !version.quiz))return [];
        const score=w.percent(version.assessment) ?? (version.quiz ? w.percent(version.quiz) ?? Number(version.quiz.isCorrect)*100 : null);
        return [{date,version,score,task,d}];
      }).sort(byRecent);
      const lastWritten=fromStamp(d.updated);
      const submittedInRange=inRange(submitted,from,to)?submitted:'';
      const completedDate=[submittedInRange,assessments[0]?.date||''].sort().at(-1);
      const completed=Boolean(completedDate);
      if(!completed && !activity.length && !(inRange(lastWritten,from,to) && d.text))return [];
      const date=[...activity.map(a=>a.day),completedDate,inRange(lastWritten,from,to)?lastWritten:''].sort().at(-1);
      const scored=assessments.filter(a=>a.score!==null);
      const first=assessments.find(a=>a.version.number===1 && a.score!==null);
      const revised=scored.filter(a=>a.version.number>1 && (!first || (a.version.text!==first.version.text && a.version.mode===first.version.mode))).sort((a,b)=>b.version.number-a.version.number)[0];
      const legacyWords=!d.activity?.length && !task.options && !task.items && inRange(lastWritten,from,to)?(d.text?.trim().match(/\S+/gu)||[]).length:0;
      return [{d,task,date,activity,assessments,completed,completedDate,scored:scored[0],pair:first && revised ? {first,revised,delta:revised.score-first.score}:null,
        words:activity.reduce((sum,a)=>sum+a.words,legacyWords),seconds:activity.reduce((sum,a)=>sum+a.seconds,0)}];
    });
  }
  function scoreLabel(result) {
    if (!result) return 'Pisteitä ei tallennettu';
    const {assessment,quiz}=result.version;
    if (Number.isFinite(assessment?.score) && assessment.max>0) return w.number(assessment.score)+' / '+w.number(assessment.max)+' p.';
    if (w.percent(assessment)!==null) return w.percentText(result.score);
    if (quiz) return (quiz.max ? quiz.score : Number(quiz.isCorrect))+' / '+(quiz.max || 1)+' p.';
    return w.percentText(result.score);
  }

  function completedTasks(filters={},attempts=rows(filters)) {
    const groups=new Map();
    const add=(task,attempt)=>{
      if(!groups.has(task.id))groups.set(task.id,{task,attempts:[],scored:null});
      const group=groups.get(task.id);
      group.attempts.push(attempt);
      if(attempt.scored && (!group.scored || byRecent(attempt.scored,group.scored)<0))group.scored=attempt.scored;
    };
    const countedDrafts=new Set();
    for(const row of attempts) {
      if(!row.completed)continue;
      countedDrafts.add(row.d.id);
      add(row.task,{date:row.completedDate,d:row.d,scored:row.scored});
    }
    for(const session of app().state.sessions || []) {
      if(session.deleted || session.status!=='done' || countedDrafts.has(session.draftId) ||
        !inRange(session.date,filters.from,filters.to))continue;
      const task=app().taskById(session.taskId);
      if(taskMatches(task,filters))add(task,{date:session.date,d:null,scored:null});
    }
    const compare=(a,b)=>b.date.localeCompare(a.date)||String(b.d?.updated||'').localeCompare(String(a.d?.updated||''));
    for(const group of groups.values()) {
      group.attempts.sort(compare);
      group.latest=group.attempts[0];
    }
    return new Map([...groups].sort(([,a],[,b])=>compare(a.latest,b.latest)));
  }

  function summarize(rs) {
    const distinct=new Map();
    rs.filter(r=>r.scored).map(r=>r.scored).sort(byRecent).forEach(r=>{if(!distinct.has(r.task.id))distinct.set(r.task.id,r);});
    const scored=[...distinct.values()];
    const scores=scored.map(r=>r.score);
    const weighted=scored.slice(0,8).map((r,i)=>[r.score,8-i]);
    const estimate=weighted.length<2?null:weighted.reduce((s,[v,n])=>s+v*n,0)/weighted.reduce((s,[,n])=>s+n,0);
    const recent=average(scores.slice(0,3)), earlier=average(scores.slice(3,6));
    const delta=recent===null||earlier===null?null:recent-earlier;
    const date=rs.map(r=>r.date).sort().at(-1);
    const aged=date && date<addDays(today(),-21);
    const review=!date?'Aloita harjoittelu':aged?'Kertaa pian':estimate!=null && estimate<70?'Harjoittele lisää':estimate==null?'Kerää arvioita':'Seuraa kehitystä';
    const level=estimate==null?'unknown':estimate>=85?'strong':estimate>=70?'good':estimate>=50?'practice':'weak';
    const types=Object.entries(scored.reduce((groups,r)=>{(groups[category(r.task)] ||= []).push(r);return groups;},{}));
    return {estimate,count:scores.length,mean:average(scores),review,level,delta,date,types,done:rs.filter(r=>r.completed).length,graded:rs.filter(r=>r.assessments.some(a=>a.version.assessment)).length};
  }

  const levels={
    strong:'Vahva osaaminen', good:'Hyvä osaaminen', practice:'Kaipaa harjoittelua',
    weak:'Kehityskohde', unknown:'Arvio odottaa tuloksia'
  };
  const selfOptions=[['','Arvioimatta'],['1','1 · Tarvitsen harjoitusta'],['2','2'],['3','3'],['4','4'],['5','5 · Hallussa']];

  function masteryScore(summary) {
    const {estimate,level,count}=summary;
    const label=estimate!=null ? levels[level] : count===1 ? 'Suuntaa antava · 1 tulos' : 'Ei pisteytettyjä tuloksia';
    return '<div class="mastery-score" data-level="'+level+'"><div class="mastery-score-label"><span>'+e(label)+'</span>'+
      '<strong>'+e(estimate!=null?w.percentText(estimate):count===1?w.percentText(summary.mean):'—')+'</strong></div>'+
      (estimate==null ? '' : '<meter min="0" max="100" value="'+estimate+'" aria-label="Osaamisarvio"></meter>')+'</div>';
  }

  function resultDetails(summary) {
    const {mean,delta,date,types,graded,count}=summary;
    const trend=delta==null?'Odottaa tuloksia':(delta>0?'+':'')+w.number(delta)+' %-yks.';
    return '<dl class="mastery-details-grid">'+[
      ['Viimeisin harjoitus',dayLabel(date)], ['Arvioidut vastaukset',graded],
      ['Pistekeskiarvo',w.percentText(mean)], ['Kehityssuunta',trend]
    ].map(([label,value])=>'<div><dt>'+e(label)+'</dt><dd>'+e(value)+'</dd></div>').join('')+'</dl>'+
      (count>1 && count<4?'<p class="yh-muted">Suuntaa antava arvio · '+count+' pisteytettyä tehtävää</p>':'')+
      (types.length?'<ul class="mastery-types">'+types.map(([label,group])=>'<li>'+e(label)+' <strong>'+w.percentText(average(group.map(r=>r.score)))+'</strong></li>').join('')+'</ul>':'');
  }

  function masteryCompletions(entries,course,topic) {
    if(!entries.length)return '';
    const list=records=>'<ul class="mastery-results">'+records.map(({task,latest,scored})=>{
      const draft=scored?.d || latest.d;
      const href=draft?'tyopaja/'+draft.id:'tehdyt/'+course.id+'/'+topic.id;
      return '<li><a href="#'+e(href)+'">'+app().icon('circlecheck',16)+'<span>'+e(task.title)+'</span></a>'+
        '<span class="mastery-result-points">'+e(scoreLabel(scored))+'</span></li>';
    }).join('')+'</ul>';
    return '<div class="mastery-completions"><h4>Tehdyt tehtävät</h4>'+list(entries.slice(0,3))+
      (entries.length>3?'<details><summary>Näytä kaikki '+entries.length+' tehtävää</summary>'+list(entries.slice(3))+'</details>':'')+'</div>';
  }

  function masteryCard(course, row, state) {
    const {topic,summary,remaining,done}=row;
    const queued=state.review.includes(topic.id);
    const review=queued?'Kertausjonossa':summary.review;
    const status=state.topicStatus[topic.id];
    const label='Harjoittele aihetta '+topic.title;
    const route=e(course.id+'/'+topic.id);
    let practice='<span class="yh-muted">Ei tehtäviä</span>';
    if(remaining)practice='<a class="button secondary mastery-practice" href="#tehtavat/'+route+'" aria-label="'+e(label)+'">'+app().icon('pen',16)+'Harjoittele aihetta</a>';
    else if(done.length)practice='<a class="button secondary mastery-practice" href="#tehdyt/'+route+'">Aiheen suoritukset</a>';
    return '<article class="card mastery-topic" aria-labelledby="aihe-'+e(topic.id)+'"><header class="mastery-topic-heading">'+
      '<h3 id="aihe-'+e(topic.id)+'">'+e(topic.title)+'</h3>'+
      (status==='Hallussa'?'<span class="mastery-status">'+app().icon('circlecheck',15)+'Hallussa</span>':status==='Kesken'?'<span class="mastery-status">Kesken</span>':'')+
      '</header>'+masteryScore(summary)+
      '<div class="mastery-topic-meta"><span>'+app().icon(queued?'bookmark':'history',15)+e(review)+'</span><span>'+done.length+' tehtyä</span></div>'+
      masteryCompletions(done,course,topic)+'<div class="mastery-topic-actions">'+practice+'<details><summary>Oma arvio ja tulokset</summary>'+resultDetails(summary)+
      select('self-'+topic.id,'Oma arvio',selfOptions,String(state.selfRatings?.[topic.id]||''))+'</details></div></article>';
  }

  function mastery(selectedCourse) {
    const {courses,state,tasks}=app();
    const course=courses.find(c=>c.id===selectedCourse)||courses[0];
    const matches=rows({course:course.id});
    const result=summarize(matches);
    const completions=completedTasks({course:course.id},matches);
    const byId=new Map(course.topics.map(topic=>[topic.id,topic]));
    const savedOrder=state.topicOrder[course.id]||[];
    const ordered=[...new Set([...savedOrder,...byId.keys()])].filter(id=>byId.has(id));
    const courseTasks=tasks.filter(task=>task.courses.includes(course.id));
    const articles=ordered.map(id=>({
      topic:byId.get(id),
      summary:summarize(matches.filter(r=>topics(r.task).includes(id))),
      remaining:courseTasks.some(task=>!completions.has(task.id) && topics(task).includes(id)),
      done:[...completions.values()].filter(entry=>topics(entry.task).includes(id))
    }));
    const studied=articles.filter(({summary,done})=>summary.date || done.length).length;
    const queued=articles.filter(({topic})=>state.review.includes(topic.id)).length;
    const courseSelector='<nav class="mastery-courses" aria-label="Osaamiskartan kurssit">'+courses.map(c=>
      '<a href="#osaaminen/'+e(c.id)+'" '+(c===course?'aria-current="page"':'')+' class="mastery-course">'+
      '<span class="mastery-course-art">'+app().courseVisual(c.id)+'</span><span class="mastery-course-label">'+
      (c.id==='KERTAUS'?'<strong>Kertaus</strong>':'<strong>'+e(c.id)+'</strong><small>'+e(c.id==='YH03'?'Suomi ja Eurooppa':c.title)+'</small>')+
      '</span></a>').join('')+'</nav>';

    return '<div class="mastery">'+heading('Osaamiskartta')+courseSelector+
      '<section class="mastery-overview mastery-'+e(course.id.toLowerCase())+'" aria-labelledby="mastery-course-title"><div class="mastery-cover">'+app().courseVisual(course.id)+'</div>'+
      '<div class="mastery-overview-main">'+(course.id==='KERTAUS'?'':'<p class="mastery-code">'+e(course.id)+'</p>')+
      '<h2 id="mastery-course-title">'+e(course.title)+'</h2>'+
      '<div class="mastery-overview-stats"><div><strong>'+studied+' / '+articles.length+'</strong><span>aihetta harjoiteltu</span>'+
      '<span class="mastery-coverage" aria-hidden="true">'+articles.map(({summary,done})=>'<i'+(summary.date || done.length?' class="is-studied"':'')+'></i>').join('')+'</span></div>'+
      '<div><strong>'+completions.size+'</strong><span>tehtyä tehtävää</span></div><div><strong>'+queued+'</strong><span>aihetta kertausjonossa</span></div></div></div>'+
      '<div class="mastery-overview-score"><h3>Kurssin osaamisarvio</h3>'+masteryScore(result)+
      '<details><summary>Kurssin tulokset</summary>'+resultDetails(result)+'</details></div></section>'+
      '<section class="mastery-contents" aria-labelledby="mastery-topics-title"><div class="mastery-section-heading"><h2 id="mastery-topics-title">Kurssin aiheet</h2>'+
      '<span>'+articles.length+' aihetta</span></div>'+
      '<div class="mastery-topics">'+articles.map(row=>masteryCard(course,row,state)).join('')+'</div></section>'+
      '<details class="card mastery-method"><summary>'+app().icon('info',17)+'Miten osaamisarvio lasketaan?</summary>'+
      '<p>Arvio perustuu kunkin tehtävän viimeisimpään pisteytettyyn tulokseen. Vähintään kaksi eri tehtävää tarvitaan arvioon. Enintään kahdeksan viimeisintä tulosta painotetaan uutuuden mukaan. Uusin saa painon 8, seuraava painon 7 ja niin edelleen. Trendi vertaa kolmea uusinta tulosta enintään kolmeen sitä edeltävään.</p>'+
      '<ul class="mastery-legend">'+[['strong','85–100 %'],['good','70–84 %'],['practice','50–69 %'],['weak','Alle 50 %'],['unknown','Alle kaksi pisteytettyä tehtävää']].map(([level,range])=>
        '<li data-level="'+level+'"><span></span><strong>'+e(levels[level])+'</strong> '+e(range)+'</li>').join('')+'</ul></details></div>';
  }

  let filters={period:'all',from:'',to:'',course:'',topic:'',type:''};
  function plot(title,points,unit,{signed=false,ceiling=0}={}) {
    const max=Math.max(1,ceiling,...points.map(([,value])=>Math.abs(value)));
    return '<section class="card yh-card yh-plot"><h2>'+e(title)+'</h2>'+
      (points.length ? '<div class="yh-bars">'+points.map(([label,value,note])=>'<details><summary><span>'+e(label)+'</span><span class="yh-track" aria-hidden="true"><i '+(value<0?'class="yh-negative"':'')+' style="width:'+Math.abs(value/max)*100+'%"></i></span><strong>'+(signed&&value>0?'+':'')+w.number(value)+' '+e(unit)+'</strong></summary><p>'+e(note || label+' · '+w.number(value)+' '+unit)+'</p></details>').join('')+'</div>' :
        '<p class="yh-muted">Ei vielä tuloksia valitulla rajauksella.</p>')+'</section>';
  }
  function progress() {
    const days=Number(filters.period);
    const from=days?addDays(today(),1-days):filters.period==='custom'?filters.from:'';
    const to=filters.period==='custom'?filters.to || '9999':'9999';
    const rs=rows({...filters,from,to});
    const allEvents=rs.flatMap(r=>r.activity.map(a=>({...a,courses:r.task.courses})));
    const outside=(app().state.sessions||[]).filter(s=>!s.deleted && s.status==='done' && inRange(s.date,from,to)
      && (!filters.course || filters.course===s.course) && (!filters.topic || filters.topic===s.topic)
      && (!filters.type || app().taskById(s.taskId)?.type===filters.type));
    const external=outside.filter(s=>!window.YHPlanning?.hasLoggedDraft(s)).map(s=>({day:s.date,seconds:s.minutes*60,courses:[s.course]}));
    const events=[...allEvents,...external];
    const currentWeek=week(today());
    const totalTime=events.reduce((a,b)=>a+b.seconds,0);
    const weekTime=events.filter(a=>week(a.day)===currentWeek).reduce((a,b)=>a+b.seconds,0);
    const active=new Set([...events.map(a=>a.day),...rs.filter(r=>r.completed).map(r=>r.date)].filter(Boolean));
    const essays=rs.filter(r=>essay(r.task)&&r.d.text);
    const scored=rs.filter(r=>r.scored);
    const essaySeries=essays.flatMap(r=>r.assessments.filter(a=>a.score!==null)).sort((a,b)=>a.date.localeCompare(b.date)||a.version.number-b.version.number);
    const pairs=rs.filter(r=>r.pair);
    const types=[...new Set([...rs.map(r=>r.task.type),...outside.map(s=>app().taskById(s.taskId)?.type || 'Muu opiskelu')])];
    const courseStats=app().courses.filter(c=>!filters.course || filters.course===c.id).map(c=>[
      c.id==='KERTAUS'?'Kertaus':c.id,summarize(rs.filter(r=>r.task.courses.includes(c.id))).estimate
    ]).filter(([,n])=>n!==null);
    const ranked=[...new Map(app().courses.flatMap(c=>c.topics).map(t=>[t.id,t])).values()].map(t=>[t.title,summarize(rs.filter(r=>topics(r.task).includes(t.id))).estimate]).filter(([,s])=>s!==null).sort((a,b)=>b[1]-a[1]);
    const weekly=new Map();
    const times=new Map();
    events.forEach(a=>{
      const key=week(a.day);
      weekly.set(key,(weekly.get(key)||0)+a.seconds);
      for(const course of a.courses){
        const label=course==='KERTAUS'?'Kertaus':course||'Kurssia ei valittu';
        times.set(label,(times.get(label)||0)+a.seconds/a.courses.length);
      }
    });
    const firstScores=rs.map(r=>r.assessments.find(a=>a.version.number===1)?.score).filter(n=>n!=null);
    const revisedScores=rs.map(r=>[...r.assessments].filter(a=>a.version.number>1&&a.score!==null).sort((a,b)=>b.version.number-a.version.number)[0]?.score).filter(n=>n!=null);
    const gradedSkills=w.skills.map((skill,i)=>[skill,essays.flatMap(r=>r.assessments).map(a=>[a.date,a.version.assessment?.skills?.[i]]).filter(([,v])=>v).sort((a,b)=>a[0].localeCompare(b[0]))]);
    return heading('Edistyminen')+'<form class="card yh-card yh-filters" id="yh-stats">'+
      select('period','Ajanjakso',[['all','Koko harjoitteluaika'],['7','Viimeiset 7 päivää'],['30','Viimeiset 30 päivää'],['90','Viimeiset 90 päivää'],['custom','Oma ajanjakso']],filters.period)+
      (filters.period==='custom'?'<label>Alkupäivä<input type="date" name="from" value="'+e(filters.from)+'"></label><label>Loppupäivä<input type="date" name="to" value="'+e(filters.to)+'"></label>':'')+
      select('course','Kurssi',[['','Kaikki'],...app().courses.map(c=>[c.id,c.title])],filters.course)+
      select('topic','Aihe',[['','Kaikki'],...[...new Map(app().courses.filter(c=>!filters.course||c.id===filters.course).flatMap(c=>c.topics).map(t=>[t.id,t.title]))]],filters.topic)+
      select('type','Tehtävätyyppi',[['','Kaikki'],...[...new Set(app().tasks.map(t=>t.type))].map(t=>[t,t])],filters.type)+'</form>'+
      (!rs.length&&!events.length?'<p class="card yh-card">Tilastot muodostuvat, kun kirjoitat, merkitset harjoituksia valmiiksi tai tallennat arvioinnin.</p>':'')+
      '<div class="yh-stats">'+stat('Tehtyjä harjoituksia',rs.filter(r=>r.completed).length+outside.filter(s=>!rs.some(r=>r.completed && r.d.id===s.draftId)).length)+stat('Kirjoitettuja esseitä ja kappaleita',essays.length)+
      stat('Arvioituja esseitä ja kappaleita',essays.filter(r=>r.assessments.length).length)+stat('Pisteprosentti keskimäärin',w.percentText(average(scored.map(r=>r.scored.score))))+
      stat('Opiskeluaika',w.duration(totalTime))+stat('Tällä viikolla',w.duration(weekTime))+stat('Kirjoitettuja sanoja',rs.reduce((s,r)=>s+r.words,0))+stat('Aktiivisia opiskelupäiviä',active.size)+
      stat('Ensimmäisten yritysten keskiarvo',w.percentText(average(firstScores)))+stat('Korjattujen keskiarvo',w.percentText(average(revisedScores)))+
      stat('Keskimääräinen piste-ero',pairs.length?w.number(average(pairs.map(r=>r.pair.delta)))+' prosenttiyksikköä':'—')+'</div>'+
      (ranked.length?'<div class="card yh-card"><h2>Aihealueet</h2><p>Vahvimmat · '+ranked.slice(0,3).map(([t,n])=>e(t)+' '+w.percentText(n)).join(' · ')+'</p><p>Eniten harjoiteltavat · '+ranked.slice(-3).reverse().map(([t,n])=>e(t)+' '+w.percentText(n)).join(' · ')+'</p></div>':'')+
      '<div class="yh-plots">'+plot('Esseevastausten pisteet',essaySeries.map(a=>[dayLabel(a.date)+' · v'+a.version.number,a.score,a.task.title]),'%',{ceiling:100})+
      plot('Kurssit vertailussa',courseStats,'%',{ceiling:100})+plot('Opiskeluaika viikoittain',[...weekly].sort().map(([date,s])=>[dayLabel(date),s/60]),'min')+
      plot('Tehtävätyyppien jakauma',types.map(t=>[t,rs.filter(r=>r.task.type===t && r.completed).length+outside.filter(s=>!rs.some(r=>r.completed&&r.d.id===s.draftId)&&(app().taskById(s.taskId)?.type||'Muu opiskelu')===t).length]).filter(([,n])=>n),'kpl')+
      plot('Opiskeluaika kursseittain',[...times].map(([c,s])=>[c,s/60]),'min')+plot('Muutos ensimmäisestä versiosta',pairs.map(r=>[r.task.title,r.pair.delta,w.percentText(r.pair.first.score)+' → '+w.percentText(r.pair.revised.score)]),'%-yks.',{signed:true})+'</div>'+
      '<section class="card yh-card"><h2>Esseetaidot</h2><p>Versiokohtaiset arviot asteikolla 1–5. Avaa taito nähdäksesi sen kehityksen.</p><div class="yh-list">'+
      gradedSkills.map(([skill,items])=>'<details><summary>'+e(skill)+' · '+(items.length?w.number(average(items.map(([,v])=>v)))+' / 5':'Arvioimatta')+'</summary>'+
        plot(skill,items.map(([date,v])=>[dayLabel(date),v]),'/ 5',{ceiling:5})+'</details>').join('')+'</div></section>';
  }

  function errors() {
    const entries=app().state.errors||[];
    return heading('Virhepankki')+'<form id="yh-error-form" class="card yh-card"><h2>Kirjaa kehityskohde</h2><div class="yh-fields">'+
      '<label>Virhe tai kehityskohde<input name="title" required maxlength="200"></label>'+
      select('course','Kurssi',[['','Valitse kurssi'],...app().courses.map(c=>[c.id,c.title])],'')+
      select('topic','Aihe',[['','Valitse aihe'],...[...new Map(app().courses.flatMap(c=>c.topics).map(t=>[t.id,t.title]))]],'')+
      '<label>Alkuperäinen tekstikohta<textarea name="quote" rows="2"></textarea></label><label>Korjaus<textarea name="fix" rows="2"></textarea></label></div>'+
      '<button class="button primary">Tallenna virhepankkiin</button></form>'+
      (entries.length?'<div class="yh-list">'+entries.map(item=>'<article class="card yh-card"><h3>'+e(item.title)+'</h3><div class="yh-tags"><span>'+e(item.course)+'</span><span>'+e(findTopic(item.topic)?.title || '')+'</span><span>'+item.occurrences.length+' esiintymää</span><span>Harjoiteltu '+dayLabel(item.last)+'</span></div>'+
      (item.quote?'<blockquote>'+e(item.quote)+'</blockquote>':'')+(item.fix?'<p class="ws-pre">'+e(item.fix)+'</p>':'')+
      '<div class="yh-actions"><button type="button" class="button secondary" data-error="status" data-id="'+e(item.id)+'">'+(item.mastered?'Hallussa · merkitse harjoiteltavaksi':'Harjoiteltava · merkitse hallituksi')+'</button><button type="button" class="button secondary" data-error="practice" data-id="'+e(item.id)+'">Merkitse harjoitelluksi</button>'+
      (item.taskId?escapeLink('tehtavat/'+item.course+'/'+item.topic,'Harjoittele aihetta'):'')+'</div></article>').join('')+'</div>':'<p class="card yh-card">Lisää ensimmäinen kehityskohde tästä tai tallennetun arvioinnin yhteydestä.</p>');
  }

  function addError(data,key) {
    const entries=app().state.errors ||= [];
    const same=entries.find(x=>x.title.trim().toLocaleLowerCase('fi')===data.title.trim().toLocaleLowerCase('fi') && x.course===data.course && x.topic===data.topic);
    if(same) {
      if(!same.occurrences.includes(key))same.occurrences.push(key);
      same.last=today();same.mastered=false;
      if(data.fix)same.fix=data.fix;
      if(data.quote)same.quote=data.quote;
    } else entries.unshift({...data,id:crypto.randomUUID(),last:today(),mastered:false,occurrences:[key]});
    app().save();
  }
  function recordError(d,version,task) {
    const grade=version.assessment;
    if(!grade?.improve.trim())return;
    addError({title:grade.improve.trim(),course:task.courses[0],topic:task.topic,taskId:task.id,
      quote:d.feedbacks.find(f=>f.version===version.number)?.editQuote || version.text,fix:grade.next},d.id+'/'+version.number);
    app().toast('Kehityskohde tallennettu virhepankkiin.');
  }
  function bind(root) {
    root.addEventListener('change',ev=>{
      const {name,value}=ev.target;
      if(ev.target.closest('#yh-stats')){
        filters[name]=value;
        if(name==='course')filters.topic='';
        app().refresh();
        root.querySelector('#yh-stats [name="'+name+'"]')?.focus();
      } else if(name?.startsWith('self-')){
        (app().state.selfRatings ||= {})[name.slice(5)]=Number(value)||null;
        app().save();
      }
    });
    root.querySelector('#yh-error-form')?.addEventListener('submit',ev=>{
      ev.preventDefault();
      const f=Object.fromEntries(new FormData(ev.target));
      if(!f.title.trim() || !f.course || !f.topic){app().toast('Valitse kurssi ja aihe ja kirjoita kehityskohde.');return;}
      addError(f,crypto.randomUUID());app().refresh();
    });
    root.addEventListener('click',ev=>{
      const button=ev.target.closest('[data-error]');
      if(!button)return;
      const item=app().state.errors.find(x=>x.id===button.dataset.id);
      if(button.dataset.error==='status')item.mastered=!item.mastered;
      item.last=today();app().save();app().refresh();
    });
  }

  window.YHInsights={rows,completedTasks,scoreLabel,summarize,essay,topics,week,today,dayLabel,addDays,fromStamp,findTopic,select,heading,stat,escapeLink,recordError,
    render:(route,course)=>'<div class="yh-page">'+(route==='osaaminen'?mastery(course):({edistyminen:progress,virheet:errors}[route])())+'</div>',bind};
})();
