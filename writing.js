(() => {
  'use strict';
  const app = () => window.YH;
  const e = value => app().esc(value);
  const skills = ['Tehtävänannon ymmärtäminen', 'Asiatietojen hallinta', 'Käsitteiden täsmällisyys', 'Vastauksen rakenne', 'Argumentointi ja perustelut', 'Syy-seuraussuhteiden selittäminen', 'Näkökulmien monipuolisuus', 'Aineiston hyödyntäminen', 'Kriittinen pohdinta', 'Johtopäätökset'];
  const planItems = [
    ['question', 'Mitä tehtävässä kysytään?'], ['verbs','Käskyverbit ja niiden merkitys'], ['concepts','Keskeiset käsitteet'],
    ['perspectives','Käsiteltävät näkökulmat'], ['opening','Johdannon suunnitelma'], ['examples','Esimerkit ja aineistohavainnot'], ['conclusion','Johtopäätökset']
  ];
  const notes = [['notes','Omat muistiinpanot'],['strengths','Vastauksen vahvuudet'],['improve','Tärkeimmät kehityskohteet'],['next','Seuraavalla kirjoituskerralla huomioitavat asiat']];
  const day = (value = new Date()) => new Date(value).toLocaleDateString('sv-SE', {timeZone:'Europe/Helsinki'});
  const percent = grade => Number.isFinite(grade?.score) && grade.max > 0 ? 100 * grade.score / grade.max : Number.isFinite(grade?.percent) ? grade.percent : null;
  const number = value => new Intl.NumberFormat('fi-FI', {maximumFractionDigits:1}).format(value);
  const percentText = value => value == null ? '—' : number(value) + ' %';
  const duration = seconds => {
    const s = Math.floor(seconds || 0);
    return s >= 3600 ? Math.floor(s/3600) + ' t ' + Math.floor(s/60)%60 + ' min' :
      s >= 60 ? Math.floor(s/60) + ' min ' + s%60 + ' s' : s+' s';
  };
  const textarea = (name,label,value,rows=2) => '<label>'+e(label)+'<textarea '+(name==='free'?'id="ws-plan" ':'')+'name="'+name+'" rows="'+rows+'">'+e(value || '')+'</textarea></label>';
  const plan = draft => {
    const outline = draft.outline || {};
    const fields = planItems.map(([name,label]) => textarea(name,label,outline[name]));
    const paragraphs = (outline.paragraphs || []).map((p,i) => '<div class="yh-paragraph">'+textarea('paragraph','Käsittelykappale '+(i+1),p)+
      '<div class="yh-actions"><button type="button" class="button secondary" data-par="up" '+(i===0?'disabled':'')+'>Ylemmäs</button><button type="button" class="button secondary" data-par="down" '+(i===outline.paragraphs.length-1?'disabled':'')+'>Alemmas</button><button type="button" class="button secondary" data-par="remove">Poista</button></div></div>').join('');
    return '<details class="ws-plan" id="yh-plan" '+(draft.plan || Object.keys(outline).length?'open':'')+'><summary>Esseesuunnitelma</summary>'+
      '<div class="yh-fields">'+fields.slice(0,5).join('')+'</div><h3>Käsittelykappaleet</h3><div class="yh-paragraphs">'+paragraphs+'</div>'+
      '<button class="button secondary" type="button" data-par="add">Lisää kappale</button><div class="yh-fields">'+fields.slice(5).join('')+'</div>'+
      textarea('free', 'Vapaa suunnitelma', draft.plan, 3)+'</details>';
  };
  function tools(draft) {
    return '<div class="yh-writing-tools"><button type="button" class="button secondary" id="yh-focus" aria-pressed="false">Koko näytön kirjoitustila</button>'+
      '<button type="button" class="button secondary" id="yh-pin" aria-pressed="'+Boolean(draft.pinPrompt)+'">Pidä tehtävänanto näkyvissä</button>'+
      '<label>Tekstikoko<select id="yh-font">'+[16,18,20,22].map(n=>'<option '+(n===(draft.fontSize||16)?'selected':'')+' value="'+n+'">'+n+' px</option>').join('')+'</select></label>'+
      '<span id="yh-time">'+duration((draft.activity || []).reduce((s,a)=>s+a.seconds,0))+' kirjoitusaikaa</span>'+
      '<label>Ajastin (min)<input type="number" id="yh-timer-min" min="1" max="180" value="25"></label>'+
      '<button type="button" class="button secondary" id="yh-timer">Käynnistä ajastin</button><output id="yh-remaining" aria-live="off"></output></div>';
  }
  function support(task) {
    const checks = ['Vastasinko tehtävänannon kaikkiin osiin?', 'Määrittelinkö keskeiset käsitteet?', 'Perustelinko väitteeni konkreettisilla esimerkeillä?'];
    if (task.type !== 'Käsitekertaus') checks.push('Selitinkö syy-seuraussuhteet?', 'Punnitsinko useampaa näkökulmaa ja teinkö perustellun johtopäätöksen?');
    if (task.material || task.chart || task.materialUrl) checks.push('Hyödynsinkö aineistoa ja perustelinko siitä tekemäni päätelmät?');
    if (task.type === 'Oikeustapaus') checks.push('Yhdistinkö sovellettavan säännön tapauksen tosiseikkoihin?');
    return '<details class="ws-plan"><summary>Kirjoittajan tarkistuslista</summary><ul>'+checks.map(q=>'<li>'+e(q)+'</li>').join('')+'</ul></details>';
  }
  function assessment(draft, task, selection) {
    const saved = draft.versions.find(v=>v.number===selection);
    const rating = saved?.assessment || {};
    const options = ['<option value="">Nykyinen vastaus</option>', ...[...draft.versions].reverse().map(v=>'<option value="'+v.number+'" '+(saved===v?'selected':'')+'>Versio '+v.number+(v.assessment?' · arvioitu':'')+'</option>')];
    return '<section class="yh-assessment" id="yh-assessment"><h3>Palaute ja arviointi</h3>'+
      '<label>Arvioitava vastaus<select id="yh-assessment-version">'+options.join('')+'</select></label>'+
      (saved ? '<details><summary>Näytä arvioitava teksti</summary><p class="ws-pre">'+e(saved.text)+'</p></details>' : '')+
      '<form id="yh-grade">'+textarea('feedback','Tekoälyltä saatu palaute',rating.feedback,6)+
      '<div id="yh-match"></div><div class="yh-fields">'+
      ['score','max','percent'].map((name,i)=>'<label>'+['Saadut pisteet','Enimmäispisteet','Pisteprosentti'][i]+'<input type="number" min="'+(i===1?1:0)+'" step="any" '+(i===2?'max="100"':'')+' name="'+name+'" value="'+e(rating[name] ?? (name==='max' && (saved?.mode || draft.mode)==='Kokonainen vastaus' ? task.exam?.max : ''))+'"></label>').join('')+
      '<label>Arviointipäivä<input name="date" type="date" value="'+e(rating.date || day())+'" required></label></div>'+
      '<div class="yh-fields">'+notes.map(([name,label])=>textarea(name,label,rating[name])).join('')+'</div>'+
      '<details class="ws-plan"><summary>Esseetaidot asteikolla 1–5</summary><div class="yh-fields">'+skills.map((name,i)=>'<label>'+e(name)+'<select name="skill-'+i+'"><option value="">Arvioimatta</option>'+[1,2,3,4,5].map(n=>'<option value="'+n+'" '+(rating.skills?.[i]===n?'selected':'')+'>'+n+'</option>').join('')+'</select></label>').join('')+'</div></details>'+
      '<button class="button primary">Tallenna arviointi</button><p role="status" id="yh-grade-status"></p></form></section>';
  }
  function matches(text) {
    const found = new Map();
    const parse = s => Number(s.replace(',', '.'));
    for (const [,score,max] of text.matchAll(/(?<![\d/\x2d])(\d+(?:[.,]\d+)?)\s*\/\s*(\d+(?:[.,]\d+)?)(?![\d/]|[.,]\d)/g)) {
      if (parse(max)>0 && parse(score)<=parse(max)) found.set(parse(score)+'/'+parse(max),{score:parse(score),max:parse(max),percent:100*parse(score)/parse(max)});
    }
    for (const [,value] of text.matchAll(/(?<![\d-])(\d+(?:[.,]\d+)?)\s*%/g)) {
      const rate=parse(value);
      if (rate<=100 && ![...found.values()].some(p=>Math.abs(p.percent-rate)<.51)) found.set(rate+' %',{percent:rate});
    }
    return [...found.entries()];
  }
  function bindAssessment(root, draft, task, versionFor, saveVersion, render) {
    const panel = root.querySelector('#yh-assessment');
    if (!panel) return;
    const form = panel.querySelector('form');
    const chosen = panel.querySelector('select');
    const picker = panel.querySelector('#yh-match');
    const status = panel.querySelector('#yh-grade-status');
    const fields = form.elements;
    const numeric = name => fields[name].value === '' ? null : fields[name].valueAsNumber;
    let pending = false;
    function calculate() {
      const score=numeric('score'), max=numeric('max');
      if (score !== null && max > 0 && score <= max) fields.percent.value = +(100 * score / max).toFixed(2);
      fields.percent.readOnly = score !== null && max > 0;
    }
    chosen.addEventListener('change',()=>render('yh-assessment',Number(chosen.value)));
    fields.feedback.addEventListener('input',()=>{
      const candidates = matches(fields.feedback.value);
      function fill(candidate) {
        fields.score.value = candidate.score ?? '';
        if (candidate.max) fields.max.value = candidate.max;
        fields.percent.value = +candidate.percent.toFixed(2);
        calculate();
      }
      pending = candidates.length > 1;
      picker.replaceChildren();
      if (candidates.length===1) fill(candidates[0][1]);
      if (pending) {
        const label=document.createElement('label');
        label.textContent='Palautteessa on useita pistetietoja. Valitse oikea.';
        const select=document.createElement('select');
        select.add(new Option('Valitse pistetieto',''));
        candidates.forEach(([text],i)=>select.add(new Option(text,String(i))));
        select.add(new Option('Syötä tiedot itse','manual'));
        select.addEventListener('change',()=>{
          pending=!select.value;
          if (!pending && select.value !== 'manual') fill(candidates[Number(select.value)][1]);
        });
        label.append(select);
        picker.append(label);
      }
    });
    fields.score.addEventListener('input',calculate);
    fields.max.addEventListener('input',calculate);
    calculate();
    form.addEventListener('submit',ev=>{
      ev.preventDefault();
      if (pending) {status.textContent='Valitse ensin oikea pistetieto.'; return;}
      const score=numeric('score'), max=numeric('max'), rate=numeric('percent');
      if (score !== null && (!max || score>max)) {status.textContent='Tarkista pistemäärä ja enimmäispisteet.';return;}
      if (!chosen.value && !(draft.text || '').trim()) {status.textContent='Kirjoita ensin arvioitava vastaus.';return;}
      const rating={feedback:fields.feedback.value,score,max,percent:rate,date:fields.date.value,
        skills:skills.map((_,i)=>Number(fields['skill-'+i].value)||null),updated:new Date().toISOString()};
      notes.forEach(([name])=>rating[name]=fields[name].value);
      if (!rating.feedback.trim() && score === null && rate === null && !rating.skills.some(Boolean) && !notes.some(([name])=>rating[name].trim())) {
        status.textContent='Lisää palaute, pisteet tai oma arvio.';return;
      }
      const version=chosen.value ? versionFor(draft,chosen.value) : saveVersion(draft);
      version.assessment=rating;
      render('yh-assessment',version.number,'Arviointi tallennettu versioon '+version.number+'.');
    });
  }
  const deadlines = new Map();
  let settleTracking = () => {};
  function bindEditor(root,draft,save) {
    const editor=root.querySelector('#ws-editor');
    if (!editor) return;
    const response=editor.querySelector('#ws-response');
    const planPanel=editor.querySelector('#yh-plan');
    let outline=draft.outline;
    planPanel.addEventListener('input',ev=>{
      const name=ev.target.name;
      if(name==='free'){draft.plan=ev.target.value;save();return;}
      outline=draft.outline ||= {paragraphs:[]};
      if(name==='paragraph'){
        const rows=[...planPanel.querySelectorAll('.yh-paragraph')];
        outline.paragraphs[rows.indexOf(ev.target.closest('.yh-paragraph'))]=ev.target.value;
      } else outline[name]=ev.target.value;
      save();
    });
    planPanel.addEventListener('click',ev=>{
      const button=ev.target.closest('[data-par]');
      if(!button)return;
      outline=draft.outline ||= {};
      const paragraphs=outline.paragraphs ||= [];
      const rows=[...planPanel.querySelectorAll('.yh-paragraph')];
      const index=rows.indexOf(button.closest('.yh-paragraph'));
      const action=button.dataset.par;
      if(action==='add')paragraphs.push('');
      else if(action==='remove')paragraphs.splice(index,1);
      else {
        const next=index+(action==='up'?-1:1);
        [paragraphs[index],paragraphs[next]]=[paragraphs[next],paragraphs[index]];
      }
      save();
      const nextPlan=document.createElement('div');
      nextPlan.innerHTML=plan(draft);
      const area=planPanel.querySelector('.yh-paragraphs');
      area.replaceWith(nextPlan.querySelector('.yh-paragraphs'));
      const target=action==='add'?paragraphs.length-1:Math.max(0,index+(action==='up'?-1:action==='down'?1:0));
      planPanel.querySelectorAll('[name="paragraph"]')[target]?.focus();
    });
    const setFocus=active=>{
      editor.classList.toggle('yh-focus',active);
      const button=editor.querySelector('#yh-focus');
      button.setAttribute('aria-pressed',String(active));
      button.textContent=active?'Poistu koko näytöstä':'Koko näytön kirjoitustila';
    };
    editor.querySelector('#yh-focus').onclick=()=>setFocus(!editor.classList.contains('yh-focus'));
    editor.addEventListener('keydown',ev=>{
      if(!editor.classList.contains('yh-focus'))return;
      if(ev.key==='Escape' && !editor.querySelector('dialog[open]')){setFocus(false);editor.querySelector('#yh-focus').focus();}
      if(ev.key==='Tab'&&!editor.querySelector('dialog[open]')){
        const controls=[...editor.querySelectorAll('button,a[href],summary,textarea,select,input')].filter(el=>!el.disabled&&el.getClientRects().length);
        const first=controls[0],last=controls.at(-1);
        if(ev.shiftKey&&ev.target===first){ev.preventDefault();last.focus();}
        if(!ev.shiftKey&&ev.target===last){ev.preventDefault();first.focus();}
      }
    });
    const pin=editor.querySelector('#yh-pin');
    const workgrid=editor.closest('.ws-workgrid');
    const setPin=()=>{workgrid.classList.toggle('yh-pinned',Boolean(draft.pinPrompt));pin.setAttribute('aria-pressed',String(Boolean(draft.pinPrompt)));};
    pin.onclick=()=>{draft.pinPrompt=!draft.pinPrompt;setPin();save();};setPin();
    const font=editor.querySelector('#yh-font');
    const resize=()=>{response.style.fontSize=font.value+'px';};
    font.onchange=()=>{draft.fontSize=Number(font.value);resize();save();};resize();
    let lastInput=0, measured=0, deadline=deadlines.get(draft.id)||0;
    const words=text=>(text.trim().match(/\S+/gu)||[]).length;
    let lastWords=words(draft.text);
    function activity(seconds=0,written=0) {
      if(!seconds && !written)return;
      const date=day();
      const log=draft.activity ||= [];
      let current=log.find(entry=>entry.day===date);
      if(!current){current={day:date,seconds:0,words:0};log.push(current);}
      current.seconds+=seconds;current.words+=written;
      app().save();
    }
    function accrue() {
      if(!lastInput)return;
      const end=Math.min(Date.now(),lastInput+60000);
      const seconds=Math.max(0,Math.floor((end-measured)/1000));
      measured+=seconds*1000;
      activity(seconds);
    }
    function tick() {
      if(document.hidden){accrue();lastInput=0;}
      else accrue();
      editor.querySelector('#yh-time').textContent=duration((draft.activity || []).reduce((s,a)=>s+a.seconds,0))+' kirjoitusaikaa';
      if(!deadline)return;
      const left=Math.max(0,deadline-Date.now());
      editor.querySelector('#yh-remaining').textContent=left?duration(Math.ceil(left/1000)):'Aika päättyi';
      if(!left){deadline=0;deadlines.delete(draft.id);editor.querySelector('#yh-timer').textContent='Käynnistä ajastin';app().toast('Kirjoitusaika päättyi.');}
    }
    editor.querySelector('#yh-timer').onclick=ev=>{
      const field=editor.querySelector('#yh-timer-min');
      if(!field.checkValidity() || !Number(field.value)){field.reportValidity();return;}
      deadline=deadline?0:Date.now()+60000*Number(field.value);
      if(deadline)deadlines.set(draft.id,deadline);else deadlines.delete(draft.id);
      ev.target.textContent=deadline?'Pysäytä ajastin':'Käynnistä ajastin';
      if(!deadline)editor.querySelector('#yh-remaining').textContent='';
      tick();
    };
    response.addEventListener('input',()=>{
      accrue();
      if(!lastInput || Date.now()>lastInput+60000)measured=Date.now();
      lastInput=Date.now();
      const count=words(response.value);
      activity(0,Math.max(0,count-lastWords));
      lastWords=count;
    });
    response.addEventListener('blur',()=>{accrue();lastInput=0;});
    if(deadline){editor.querySelector('#yh-timer').textContent='Pysäytä ajastin';tick();}
    const timer=setInterval(tick,1000);
    const stop=()=>{accrue();lastInput=0;};
    window.addEventListener('pagehide',stop);
    document.addEventListener('visibilitychange',tick);
    settleTracking=(flush=true)=>{
      if(flush)stop();
      clearInterval(timer);
      document.removeEventListener('visibilitychange',tick);
      window.removeEventListener('pagehide',stop);
      settleTracking=()=>{};
    };
  }
  window.YHWriting={skills,day,number,percent,percentText,duration,plan,tools,support,assessment,bindAssessment,bindEditor,stop:flush=>settleTracking(flush)};
})();
