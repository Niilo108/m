(() => {
  'use strict';

  const api = () => window.YH;
  const e = value => api().esc(String(value ?? ''));
  const icon = (name, size = 18) => api().icon(name, size);
  const dateLabel = value => value ? api().prettyDate(value) : '';
  const numberLabel = (count, one, many) => count + ' ' + (count === 1 ? one : many);
  const courseLabel = id => id === 'KERTAUS' ? 'Kertauskurssi' : id;
  const orderedDrafts = () => [...api().state.drafts].sort((a, b) =>
    new Date(b.updated || b.created).getTime() - new Date(a.updated || a.created).getTime());
  const topicList = () => api().courses.flatMap(course => course.topics.map(topic => ({course, topic})));
  const courseCodes = courses => (courses || []).map(id => '<span class="per-course" data-course="' + e(id) + '">' + e(courseLabel(id)) + '</span>').join(' ');
  const routeButton = (route, text) => '<button class="button secondary" type="button" data-per-route="' + e(route) + '">' + e(text) + '</button>';
  const startButton = (task, text = 'Aloita harjoitus', style = 'primary') => task ?
    '<button type="button" class="button ' + style + '" data-per-start="' + e(task.id) + '">' + icon('pen', 16) + e(text) + '</button>' : '';
  const heading = (title, subtitle) => '<header class="per-heading"><h1>' + title + '</h1><p>' + subtitle + '</p></header>';
  const empty = (glyph, title, message, action = '') => '<div class="per-empty"><span class="per-symbol">' + icon(glyph, 25) +
    '</span><h3>' + e(title) + '</h3><p>' + e(message) + '</p>' + action + '</div>';
  let filter = 'kaikki';

  function history(draft) {
    const versions = draft.versions || [];
    const feedbacks = draft.feedbacks || [];
    if (!versions.length && !feedbacks.length) return '';
    const items = versions.slice().reverse().map(version => {
      const feedback = feedbacks.filter(f => f.version === version.number);
      const change = feedbacks.find(f => f.change?.to === version.number)?.change;
      const comparison = change ? '<div class="per-feedback"><strong>Oma arvio muutoksesta</strong><p>' +
        e(change.effect) + '</p>' + (change.note ? '<p>' + e(change.note) + '</p>' : '') + '</div>' : '';
      const quiz = version.quiz ? '<div class="per-feedback"><strong>' + (version.quiz.max ? version.quiz.score+' / '+version.quiz.max+' oikein' : version.quiz.isCorrect ? 'Oikea vastaus' : 'Vastauksen perustelu') +
        '</strong><p class="ws-pre">' + e(version.quiz.explanation) + '</p></div>' : '';
      return '<div class="per-version"><h4>Versio ' + e(version.number) + '</h4><span class="per-meta">' +
        e(version.mode) + ' · ' + e(dateLabel(version.date)) + '</span><p class="per-quote">' + e(version.text) + '</p>' + quiz + comparison + (version.assessment ? '<div class="per-feedback"><strong>Arviointi · '+
        e(window.YHWriting.percentText(window.YHWriting.percent(version.assessment)))+'</strong><p class="ws-pre">'+e(version.assessment.feedback)+'</p></div>' : '') +
        feedback.map(f => '<div class="per-feedback"><strong>Ohjattu palaute · ' + e(f.focus) + '</strong>' +
          (f.strongQuote ? '<p>Toimiva kohta</p><blockquote>' + e(f.strongQuote) + '</blockquote>' : '') +
          (f.reason ? '<p>' + e(f.reason) + '</p>' : '') + (f.editQuote ? '<p>Muokattava kohta</p><blockquote>' + e(f.editQuote) + '</blockquote>' : '') +
          (f.question ? '<p>' + e(f.question) + '</p>' : '') + '</div>').join('') + '</div>';
    }).join('');
    return '<details class="per-history"><summary>Näytä versiot ja palautteet</summary>' + items + '</details>';
  }

  function answerCard(draft, compact = false, completion = null) {
    const task = api().taskById(draft.taskId);
    if (!task) return '';
    const versions = draft.versions?.length || 0;
    const finished = draft.completed || Boolean(completion);
    const feedbacks = (draft.feedbacks?.length || 0) + (draft.versions || []).reduce((count,v)=>count+Number(Boolean(v.quiz))+Number(Boolean(v.assessment)),0);
    return '<article class="per-answer card"><div class="per-answer-top"><div class="per-tags">' + courseCodes(task.courses) +
      '</div><span class="per-status' + (finished ? ' done' : '') + '">' + (finished ? icon('check', 14) + 'Valmis' : 'Kesken') +
      '</span></div><h3>' + e(task.title) + '</h3><p class="per-meta">' + e(draft.mode || task.type) + ' · Muokattu ' +
      e(dateLabel(draft.updated || draft.created)) + '</p>' +
      (completion ? '<p class="per-result-score">'+e(window.YHInsights.scoreLabel(completion.scored))+'</p>' : '') + '<div class="per-answer-bottom"><div class="per-counts"><span>' +
      icon('layers', 16) + numberLabel(versions, 'versio', 'versiota') + '</span><span>' +
      icon('message', 16) + numberLabel(feedbacks, 'palaute', 'palautetta') + '</span></div>' +
      routeButton('tyopaja/' + draft.id, finished ? 'Avaa vastaus' : 'Jatka luonnosta') + '</div>' +
      (compact ? '' : history(draft)) + '</article>';
  }

  function answers() {
    const drafts = orderedDrafts();
    const visible = drafts.filter(d => filter === 'kaikki' || (filter === 'valmiit' ? d.completed : !d.completed));
    const choices = [['kaikki', 'Kaikki', drafts.length], ['kesken', 'Keskeneräiset', drafts.filter(d => !d.completed).length],
      ['valmiit', 'Valmiit', drafts.filter(d => d.completed).length]];
    return heading('Omat vastaukset', 'Jatka luonnosta tai palaa aiemman version perusteluihin ja palautteeseen.') +
      '<div class="per-filters" role="group" aria-label="Suodata vastauksia">' + choices.map(([value, label, count]) =>
        '<button type="button" data-per-filter="' + value + '" aria-pressed="' + (value === filter) + '">' + label + ' <span>' + count + '</span></button>').join('') +
      '</div><section class="per-answers" aria-label="Vastaukset">' + (visible.length ? visible.map(d => answerCard(d)).join('') :
        empty('files', drafts.length ? 'Tässä näkymässä ei ole vastauksia' : 'Ensimmäinen vastauksesi alkaa työpajassa',
          drafts.length ? 'Löydät muut vastaukset valitsemalla Kaikki.' : 'Kirjoita ensimmäinen kappale hyvän hallinnon periaatteesta. Luonnoksesi tallentuu tänne.',
          drafts.length ? '' : startButton(api().taskById('hyva-hallinto'), 'Aloita kappaletreeni'))) + '</section>' +
      '<p class="per-storage">' + icon('info', 17) + '<span>Luonnokset, versiot, palautteet ja opiskeluvalinnat tallentuvat tämän laitteen selaimeen. Selaintietojen tyhjentäminen poistaa ne.</span></p>';
  }

  function completedCard(entry) {
    const {task,latest,scored,attempts}=entry;
    const i=window.YHInsights;
    const draft=scored?.d || latest.d || attempts.find(attempt=>attempt.d)?.d;
    const topic=i.findTopic(task.topic);
    const action=draft?routeButton('tyopaja/'+draft.id,'Avaa vastaus'):routeButton('suunnitelma','Avaa lukusuunnitelma');
    const history=attempts.length>1 ? '<details class="per-history"><summary>'+numberLabel(attempts.length,'suoritus','suoritusta')+'</summary><ul class="per-attempts">'+
      attempts.map(attempt=>'<li><span>'+e(i.dayLabel(attempt.date))+' · '+e(i.scoreLabel(attempt.scored))+'</span>'+
        (attempt.d?'<a href="#tyopaja/'+e(attempt.d.id)+'">Avaa vastaus</a>':'<small>Lukusuunnitelma</small>')+'</li>').join('')+'</ul></details>' : '';
    return '<article class="card per-answer per-completed"><div class="per-answer-top"><div class="per-tags">'+courseCodes(task.courses)+'</div>'+
      '<span class="per-status done">'+icon('circlecheck',15)+'Tehty</span></div><h2>'+e(task.title)+'</h2>'+
      '<p class="per-meta">'+e([topic?.title,task.type,window.YHDifficulty.label(task.difficulty)].filter(Boolean).join(' · '))+'</p>'+
      '<div class="per-result"><div><small>'+e(scored?'Viimeisin pisteytetty tulos':'Arviointi')+'</small><strong>'+e(i.scoreLabel(scored))+'</strong></div>'+
      '<div><small>Viimeksi tehty</small><span>'+e(i.dayLabel(latest.date))+'</span></div></div>'+
      '<div class="per-actions">'+action+'</div>'+history+'</article>';
  }

  function completed(parts) {
    const i=window.YHInsights;
    const course=api().courses.find(c=>c.id===parts[1]);
    const topic=parts[2] ? i.findTopic(parts[2]) : null;
    const records=[...i.completedTasks({course:course?.id,topic:topic?.id}).values()];
    const courses=api().courses.map(c=>[c.id,c.id==='KERTAUS'?c.title:c.id+' '+c.title]);
    const controls='<div class="per-completed-controls"><div class="per-completed-course">'+
      i.select('completed-course','Kurssi',[['','Kaikki kurssit'],...courses],course?.id||'')+'</div>'+
      (topic?'<span class="per-filter-topic">'+e(topic.title)+'</span>'+routeButton('tehdyt'+(course?'/'+course.id:''),'Näytä kaikki aiheet'):'')+
      '<a class="button secondary" href="#tehtavat'+e(course?'/'+course.id+(topic?'/'+topic.id:''):'')+'">Avaa tehtäväpankki</a></div>';
    return heading('Tehdyt tehtävät','Avaa tallennettu vastaus tai tarkista tehtävän viimeisimmät pisteet.')+controls+
      '<h2 class="per-subhead">Suoritukset <span>'+records.length+'</span></h2>'+
      (records.length?'<div class="per-answers">'+records.map(completedCard).join('')+'</div>':
        empty('circlecheck','Tällä rajauksella ei ole tehtyjä tehtäviä',
          'Valmiit vastaukset, tarkistetut monivalinnat ja tallennetut arvioinnit näkyvät täällä.',
          routeButton('tehtavat'+(course?'/'+course.id+(topic?'/'+topic.id:''):''),'Siirry harjoittelemaan')));
  }

  function review() {
    const all = topicList();
    const data = api().state;
    const byId = new Map(all.map(row => [row.topic.id, row]));
    const queue = data.review.map(id => byId.get(id)).filter(Boolean);
    const available = all.filter(row => !data.review.includes(row.topic.id));
    const options = api().courses.map(course => {
      const rows = available.filter(row => row.course.id === course.id);
      return rows.length ? '<optgroup label="' + e(courseLabel(course.id) + ' · ' + course.title) + '">' +
        rows.map(({topic}) => '<option value="' + e(topic.id) + '">' + e(topic.title) + '</option>').join('') + '</optgroup>' : '';
    }).join('');
    const pickTask = topic => {
      const relevant = api().tasks.filter(t => [t.topic, ...(t.topics || [])].includes(topic.id));
      return relevant.sort((a, b) => a.minutes - b.minutes)[0];
    };
    return heading('Kertausjono', 'Valitse aihe, palauta käsitteet mieleen ja kokeile niitä harjoituksessa.') +
      '<form class="per-add card" data-per-add><div><label for="per-topic">Lisää aihe kertausjonoon</label>' +
      '<select id="per-topic" name="aihe"' + (available.length ? '' : ' disabled') + '><option value="">' +
      (available.length ? 'Valitse aihe' : 'Kaikki aiheet ovat jonossa') + '</option>' + options + '</select></div>' +
      '<button class="button primary" type="submit"' + (available.length ? '' : ' disabled') + '>' + icon('plus', 17) +
      'Lisää jonoon</button></form><h2 class="per-subhead">Kerrattavat aiheet <span>' + queue.length + '</span></h2>' +
      (queue.length ? '<div class="per-queue">' + queue.map(({course, topic}) => {
        const task = pickTask(topic);
        return '<article class="card per-queue-item"><div class="per-tags">' + courseCodes([course.id]) +
          '<span class="per-meta">' + e(data.topicStatus[topic.id] || 'Harjoiteltava') + '</span></div><h3>' + e(topic.title) +
          '</h3><p>' + e(topic.description) + '</p><div class="per-concepts">' + (topic.concepts || []).map(c => '<span>' + e(c) + '</span>').join('') +
          '</div>' + (task ? '<p class="per-revision-task">' + icon('clock', 16) + e(task.title) + ' · ' + e(task.minutes) + ' min</p>' : '') +
          '<div class="per-actions">' + startButton(task, 'Harjoittele aihetta', 'secondary') +
          '<button class="per-text-btn" type="button" data-per-reviewed="' + e(topic.id) + '">' + icon('check', 17) + 'Merkitse kerratuksi</button></div></article>';
      }).join('') + '</div>' : empty('review', 'Valitse ensimmäinen kerrattava aihe',
        'Voit lisätä aiheen yllä olevasta valikosta tai suoraan kurssisivulta. Jos haluat kerrata heti, aloita lyhyestä oikeusturvaharjoituksesta.',
        startButton(api().taskById('oikeusturva-paatos'), 'Kertaa oikeusturvaa', 'secondary')));
  }

  function recurring(drafts) {
    const map = new Map();
    for (const draft of drafts) {
      for (const focus of new Set((draft.feedbacks || []).map(f => f.focus).filter(Boolean))) {
        if (!map.has(focus)) map.set(focus, []);
        map.get(focus).push(draft.taskId);
      }
    }
    return [...map.entries()].filter(([, ids]) => ids.length >= 2).sort((a, b) => b[1].length - a[1].length);
  }

  function recommend(focus, ids, drafts) {
    const topics = new Set(ids.flatMap(id => {
      const task = api().taskById(id);
      return task ? [task.topic, ...(task.topics || [])] : [];
    }));
    const types = {
      'Perustelut': ['Kappaleharjoitus', 'Väite'], 'Käsitteet': ['Käsitekertaus', 'Oikeustapaus'],
      'Aineiston tulkinta': ['Aineistotehtävä'], 'Näkökulmat': ['Väite', 'Kappaleharjoitus'],
      'Tehtävän rajaus': ['Kappaleharjoitus', 'Väite']
    }[focus] || ['Kappaleharjoitus'];
    const attempted = new Set(drafts.map(d => d.taskId));
    const candidates = api().tasks.filter(t => types.includes(t.type) && t.minutes <= 25);
    const rank = t => (topics.has(t.topic) ? 200 : 0) + (ids.includes(t.id) ? 100 : 0) +
      (attempted.has(t.id) ? 40 : 0) + types.indexOf(t.type) * 5 + t.minutes;
    return candidates.sort((a, b) => rank(a) - rank(b))[0];
  }

  function metric(value, text, glyph) {
    return '<div class="per-metric card"><span class="per-symbol">' + icon(glyph, 21) + '</span><strong>' + value +
      '</strong><span>' + text + '</span></div>';
  }

  function progress() {
    const drafts = orderedDrafts();
    const completions = new Map(window.YHInsights.rows().filter(row=>row.completed).map(row=>[row.d.id,row]));
    const done = drafts.filter(d=>completions.has(d.id));
    const queued = api().state.review;
    const topics = topicList();
    const queuedRows = queued.map(id => topics.find(row => row.topic.id === id)).filter(Boolean);
    const foci = recurring(drafts);
    const focusInstructions = {
      'Perustelut': 'Yhdistä väite, esimerkki ja seuraus yhdessä kappaleessa.',
      'Käsitteet': 'Määrittele keskeinen käsite ja sovella sitä tilanteeseen.',
      'Aineiston tulkinta': 'Poimi aineistosta havainto ja selitä, mihin päätelmäsi perustuu.',
      'Näkökulmat': 'Selitä, miten sama ratkaisu vaikuttaa kahteen eri toimijaan.',
      'Tehtävän rajaus': 'Alleviivaa käskyverbi mielessäsi ja muotoile siihen suora vastaus.'
    };
    const practiceContent = foci.length ? foci.map(([focus, ids]) => {
      const next = recommend(focus, ids, drafts);
      return '<article class="per-focus"><div class="per-focus-head"><h3>' + e(focus) + '</h3><span>' + ids.length + ' vastauksessa</span></div><p>' +
        e(focusInstructions[focus] || '') + '</p>' + (next ? '<div class="per-next"><div><small>Seuraava harjoitus</small><strong>' +
          e(next.title) + '</strong><span>' + e(next.type) + ' · ' + e(next.minutes) + ' min</span></div>' + startButton(next, 'Aloita', 'secondary') + '</div>' : '') + '</article>';
    }).join('') : '<p class="per-note">Kun valitset saman harjoittelukohteen vähintään kahden eri vastauksen palautteessa, saat tähän uuden täsmäharjoituksen.</p>';
    return heading('Edistyminen', 'Seuraa tehtyjä harjoituksia ja valitse seuraava kirjoitustavoitteesi.') +
      '<div class="per-metrics">' + metric(done.length, 'Tehtyjä harjoituksia', 'circlecheck') +
      metric(queuedRows.length, 'Aiheita kertausjonossa', 'review') + metric(topics.filter(row => api().state.topicStatus[row.topic.id] === 'Hallussa').length,
        'Aiheita hallussa', 'book') + '</div><div class="per-progress-cols"><section class="per-panel card"><h2>Toistuvat harjoittelukohteet</h2>' + practiceContent +
      '</section><section class="per-panel card"><h2>Kerrattavat aiheet</h2>' +
      (queuedRows.length ? '<ul class="per-topic-list">' + queuedRows.map(({topic, course}) => '<li>' + courseCodes([course.id]) +
        '<span>' + e(topic.title) + '</span></li>').join('') + '</ul>' : '<p class="per-note">Lisää kertausjonoon aihe, johon haluat palata seuraavalla opiskelukerralla.</p>') +
      routeButton('kertaus', 'Avaa kertausjono') + '</section></div><h2 class="per-subhead">Tehdyt harjoitukset <span>' + done.length + '</span></h2>' +
      (done.length ? '<div class="per-answers">' + done.map(d => answerCard(d, true, completions.get(d.id))).join('') + '</div>' :
        empty('pen', 'Ensimmäinen valmis harjoitus näkyy tässä', 'Merkitse vastauksesi valmiiksi työpajassa, kun olet käsitellyt palautteen.',
          drafts.length ? routeButton('vastaukset', 'Avaa omat vastaukset') : startButton(api().taskById('hyva-hallinto'), 'Aloita kappaletreeni')));
  }

  window.renderPersonal = parts => {
    const path = Array.isArray(parts) ? parts : String(parts).split('/');
    const page = path[0];
    return '<div class="per-page" data-personal="' + e(page) + '">' +
      (page === 'vastaukset' ? answers() : page === 'kertaus' ? review() : page==='tehdyt'?completed(path):progress()) + '</div>';
  };

  window.bindPersonal = () => {
    const root = document.querySelector('[data-personal]');
    if (!root || root.dataset.bound) return;
    root.dataset.bound = 'true';
    function updateQueue(message) {
      const success = api().save() !== false;
      api().refresh();
      if (success) api().toast(message);
      document.querySelector('#per-topic')?.focus({preventScroll:true});
    }
    root.querySelector('[name="completed-course"]')?.addEventListener('change',ev=>{
      api().go('tehdyt'+(ev.target.value?'/'+ev.target.value:''));
    });
    root.addEventListener('submit', event => {
      if (!event.target.matches('[data-per-add]')) return;
      event.preventDefault();
      const id = event.target.elements.aihe.value;
      if (!id) {
        api().toast('Valitse lisättävä aihe.');
        event.target.elements.aihe.focus();
        return;
      }
      if (!api().state.review.includes(id)) {
        api().state.review.push(id);
        updateQueue('Aihe lisättiin kertausjonoon.');
      }
    });
    root.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      const {perRoute, perStart, perFilter, perReviewed} = button.dataset;
      if (perRoute) return api().go(perRoute);
      if (perStart) return api().startTask(perStart);
      if (perFilter) {
        filter = perFilter;
        api().refresh();
        document.querySelector('[data-per-filter="' + filter + '"]')?.focus({preventScroll:true});
      }
      if (perReviewed) {
        api().state.review = api().state.review.filter(id => id !== perReviewed);
        updateQueue('Aihe on kerrattu ja poistettu jonosta.');
      }
    });
  };
})();
