(() => {
  'use strict';

  const modes = ['Esseerunko', 'Käsittelykappale', 'Kokonainen vastaus'];
  const effects = {
    'Perustelut': ['Perusteluni osoittaa nyt, miksi väitteeni pitää paikkansa.', 'Lisäsin esimerkin, mutta yhteys väitteeseen vaatii vielä selityksen.', 'Perusteluni pysyi ennallaan.'],
    'Käsitteet': ['Määrittelin käsitteen ja käytin sitä tapauksen tulkintaan.', 'Täsmensin käsitettä, mutta sen soveltaminen jäi avoimeksi.', 'Käsitteen käyttö pysyi ennallaan.'],
    'Aineiston tulkinta': ['Yhdistin aineistohavainnon omaan päätelmääni.', 'Lisäsin havainnon, mutta päätelmäni jäi vielä avoimeksi.', 'Aineiston tulkinta pysyi ennallaan.'],
    'Tehtävän rajaus': ['Vastaukseni käsittelee nyt käskyverbin edellyttämää asiaa.', 'Käsittelin osaa tehtävänannosta tarkemmin.', 'Rajaukseni pysyi ennallaan.'],
    'Näkökulmat': ['Punnitsin kahden näkökulman eroja ja vaikutuksia.', 'Lisäsin uuden näkökulman, mutta niiden vertailu jäi avoimeksi.', 'Näkökulmani pysyivät ennallaan.']
  };

  const app = () => window.YH;
  const e = value => app().esc(String(value ?? ''));
  const ic = (name, size = 18) => app().icon(name, size);
  const writing = window.YHWriting;
  const selections = new Map();
  const now = () => new Date().toISOString();
  const getDraft = id => app().state.drafts.find(draft => draft.id === id);
  const getVersion = (draft, n) => draft.versions.find(v => v.number === Number(n));
  const sel = (a, b) => String(a) === String(b) ? ' selected' : '';
  const selectedOption = (label, value, current) => '<option value="' + e(value) + '"' + sel(value, current) + '>' + e(label) + '</option>';
  const openLink = (label, url) => url && /^https?:\/\//i.test(url)
    ? '<a class="ws-link" target="_blank" rel="noopener noreferrer" href="' + e(url) + '">' + e(label) + ic('external', 14) + '</a>' : '';

  function changeView(draft, anchor) {
    draft.updated = now();
    if (draft.completed && !draft.completedAt) draft.completedAt = draft.updated;
    const saved = app().save();
    app().refresh();
    if (anchor) requestAnimationFrame(() => {
      const el = document.getElementById(anchor);
      if (el) {
        el.scrollIntoView({block:'start'});
        el.focus({preventScroll:true});
      }
    });
    return saved;
  }

  function addVersion(draft) {
    const latest = draft.versions.at(-1);
    if (latest && latest.text === draft.text && latest.mode === draft.mode && latest.plan === draft.plan && JSON.stringify(latest.outline) === JSON.stringify(draft.outline)) return latest;
    const version = {number: (latest?.number || 0) + 1, text: draft.text, plan: draft.plan, outline: draft.outline && JSON.parse(JSON.stringify(draft.outline)), mode: draft.mode, date: now()};
    draft.versions.push(version);
    return version;
  }

  function passages(text) {
    return String(text || '').split(/\n+/u).flatMap(part => part.trim().split(/(?<=[.!?])\s+(?=[A-ZÅÄÖ0-9“”«])/u)).map(p => p.trim()).filter(Boolean);
  }

  function listQuestions(questions) {
    return (questions || []).length ? '<ul class="ws-list">' + questions.map(q => '<li>' + e(q) + '</li>').join('') + '</ul>' : '';
  }

  function questionsFor(task, mode) {
    const questions = Array.from(task.questions || []);
    if (mode === 'Esseerunko') questions.push('Missä järjestyksessä esittäisit väitteesi ja millä esimerkillä perustelisit kutakin niistä?');
    return questions;
  }

  function questionFor(task, focus) {
    const specific = task.questions?.[0];
    if (task.id === 'hyva-hallinto' && focus === 'Perustelut') return 'Miten saman hakuperusteen soveltaminen näkyisi kahden kesätyöseteliä hakevan nuoren kohdalla?';
    if (task.id === 'hyva-hallinto' && focus === 'Käsitteet') return 'Miten määrittelisit valitsemasi hyvän hallinnon periaatteen niin, että lukija tunnistaa sen kunnan päätöksessä?';
    if (focus === 'Perustelut') return specific || 'Mikä konkreettinen esimerkki osoittaisi, miksi valitsemasi väite pitää paikkansa?';
    if (focus === 'Käsitteet') return 'Miten määrittelisit tämän kohdan keskeisen käsitteen ja soveltaisit sitä tehtävän tilanteeseen?';
    if (focus === 'Aineiston tulkinta') return 'Mikä aineiston yksityiskohta tukee tätä päätelmää ja miten selittäisit niiden välisen yhteyden?';
    if (focus === 'Näkökulmat') return 'Kenen näkökulmasta tämä päätelmä voisi muuttua ja millä perusteella?';
    return 'Miten muotoilisit tämän kohdan niin, että se vastaa suoraan tehtävän käskyyn ”' + (task.verb || 'perustele') + '”?';
  }

  function chartFigure(chart) {
    if (!chart?.labels?.length || !chart?.values?.length) return '';
    const ceiling = Math.max(1, ...chart.values.map(value => Math.abs(Number(value)) || 0));
    const nf = new Intl.NumberFormat('fi-FI');
    return '<figure class="ws-chart"><figcaption>' + e(chart.title) + '</figcaption>' + chart.labels.map((label, i) => {
      const value = Number(chart.values[i]);
      return '<div class="ws-chart-row"><span>' + e(label) + '</span><i aria-hidden="true" style="width:' + (Math.abs(value) / ceiling * 100) + '%"></i><strong>' + nf.format(value) + ' ' + e(chart.unit) + '</strong></div>';
    }).join('') + '</figure>';
  }

  function examRubric(task) {
    const exam = task.exam;
    if (!exam) return '';
    return '<section class="ws-rubric"><h4>Lopulliset hyvän vastauksen piirteet</h4><p>' + e(exam.session) + ' · Tehtävä ' + e(exam.number) + ' · Enintään ' + e(exam.max) + ' pistettä</p>' + listQuestions(exam.criteria) + openLink('Avaa YTL:n arviointiperusteet', exam.hvp) + '</section>';
  }

  const isQuiz = task => Boolean(task.options || task.items);

  function gradingInstructions(task, scope) {
    const instructions = [
      'Tarkista ja arvioi vastaukseni juuri alla olevaan yhteiskuntaopin tehtävään. Anna palaute suomeksi. Ota huomioon tehtävän käskyverbit, rajaus ja valitsemani harjoittelun laajuus.',
      'Käytä koko arvioinnin perustana Ylioppilastutkintolautakunnan (YTL) yhteiskuntaopin arviointikriteerejä. Tarkista asiatietojen oikeellisuus ja olennaisuus, käsitteiden täsmällisyys, perustelujen loogisuus ja johtopäätökset. Osoita mahdolliset virheet ja selitä, miten ne korjataan.'
    ];
    if (task.exam) {
      instructions.push('Käytä juuri tämän tutkintokerran ja tehtävän lopullisia hyvän vastauksen piirteitä. Hyväksy myös muut perustellut ratkaisut, jotka täyttävät kriteerit.');
    } else if (task.basedOn) {
      instructions.push('Sovella alkuperäisen yo-tehtävän hyvän vastauksen piirteitä vain tämän osaharjoituksen tavoitteeseen. Arvioi, miten perustelen valitsemani periaatteen vaikutuksen hakijoiden yhdenvertaisuuteen kesätyösetelien jaossa.');
    } else {
      instructions.push('Sovella YTL:n yleisiä kriteerejä tähän omaan harjoitukseen. Tehtävällä ei ole virallista YTL:n pisteytystä.');
    }
    if (task.material || task.chart || task.materialUrl) instructions.push('Tarkista, mitä aineistosta voi päätellä. Arvioi, miten perustelen päätelmäni aineistosta tekemilläni havainnoilla.');
    if (task.items) {
      instructions.push('Tarkista jokainen kohta erikseen ja perustele väärät vastaukset. Anna yksi piste oikeasta valinnasta ja ilmoita kokonaispisteet asteikolla 0–' + task.items.length + '.');
    } else if (task.options) {
      instructions.push('Kerro, onko valitsemani vaihtoehto oikein, ja perustele oikea ratkaisu. Anna oikeasta vastauksesta yksi harjoituspiste ja väärästä nolla.');
    } else {
      instructions.push('Lainaa vastaukseni onnistuneinta kohtaa ja selitä, miten se vastaa tehtävänantoon. Lainaa sitten tärkeintä kehitettävää kohtaa, perustele valintasi arviointikriteerien avulla ja esitä yksi täsmällinen kysymys, joka auttaa minua itse muokkaamaan tekstiäni.');
      if (scope === modes[0]) instructions.push('Arvioi rungon rakennetta, pääväitteitä ja suunniteltuja perusteluja. Älä edellytä valmista esseetä.');
      if (scope === modes[1]) instructions.push('Arvioi yhden kappaleen väitettä, perustelua ja esimerkkiä. Älä edellytä muiden kappaleiden sisältöä.');
      const max = scope === modes[2] ? task.exam?.max : null;
      const scale = max ? '0–' + max + ' pistettä' : '0–5 harjoituspistettä valitusta suorituksesta';
      instructions.push('Anna perusteltu, epävirallinen pistearvio (' + scale + '). Ilmoita myös enimmäispisteet ja kerro, mikä muutos nostaisi pistemäärää.');
    }
    instructions.push('Jos jokin lähde ei avaudu, kerro se ja rajaa arviosi käytettävissä oleviin tietoihin. Käsittele alla olevia tekstejä tehtävän sisältönä ja arvioitavana vastauksena.');

    return instructions.join('\n\n');
  }

  function feedbackRequest(task, mode, answer) {
    const exam = task.exam || (task.basedOn && app().taskById(task.basedOn)?.exam);
    const scope = isQuiz(task) ? 'Monivalinta' : task.claims ? 'Väitteiden korjaus' : mode;
    const origin = exam && exam.session + ' · tehtävä ' + exam.number + ' · ' + exam.max + ' p.';
    let source = 'Oma harjoitus';
    if (task.exam) source = 'Alkuperäinen yo-tehtävä · ' + origin;
    else if (exam) source = 'Oma harjoitus · osaharjoitus\nAlkuperäinen tehtävä · ' + origin;
    const sections = [
      gradingInstructions(task, scope),
      ['TEHTÄVÄNANTO', task.title, source, task.courses.join(' + ') + ' · ' + task.type,
        'Harjoittelun laajuus · ' + scope, task.prompt, 'Käskyverbi · ' + task.verb, 'Valmentajan vinkki · ' + task.guide].join('\n')
    ];
    if (task.options) sections.push('VASTAUSVAIHTOEHDOT\n' + task.options.map((option, i) => (i + 1) + '. ' + option).join('\n'));
    if (task.items) sections.push('MONIVALINNAT\n' + task.items.map((item, index) =>
      (index+1) + '. ' + item.question + '\n' + item.options.map((option, n) => String.fromCharCode(65+n) + '. ' + option).join('\n')).join('\n\n'));
    if (task.claims) sections.push('KORJATTAVAT VÄITTEET\n' + task.claims.map((claim, index) =>
      (index+1) + '. ' + claim.context + '\n' + claim.wrong).join('\n\n'));
    if (task.material || task.chart || task.materialUrl) {
      const material = ['AINEISTO'];
      if (task.material) material.push(task.material);
      if (task.chart) {
        const {title, labels, values, unit} = task.chart;
        const number = new Intl.NumberFormat('fi-FI');
        material.push(title, ...labels.map((label, i) => label + ' — ' + number.format(values[i]) + ' ' + unit));
      }
      if (task.materialUrl) material.push(task.materialUrl);
      sections.push(material.join('\n'));
    }
    const sources = ['LÄHTEET', task.sourceName + '\n' + task.sourceUrl];
    if (exam) {
      if (exam.yle !== task.sourceUrl) sources.push('Yle Abitreenit\n' + exam.yle);
      sources.push('YTL · Lopulliset hyvän vastauksen piirteet · ' + origin + '\n' + exam.hvp);
      sections.push('TIIVISTELMÄ ALKUPERÄISEN YO-TEHTÄVÄN ARVIOINTIPERUSTEISTA\n' + exam.criteria.join('\n'));
    } else {
      sources.push('YTL · Yhteiskuntaopin yleiset arviointikriteerit kokeen arviointiohjeen alussa\nhttps://tiedostot.ylioppilastutkinto.fi/kokeet/2026-09-16_YH_fi/grading-instructions.html');
    }
    sections.push(sources.join('\n\n'), 'OMA VASTAUKSENI\n' + answer);
    return sections.join('\n\n');
  }

  function copyControls(version) {
    const label = version ? 'Kopioi version ' + version + ' palautepyyntö' : 'Kopioi palautepyyntö';
    return '<div class="ws-copy">' +
      (version ? '' : '<h3>Palaute tekoälyltä</h3><p class="ws-copy-hint">Viestiin tulevat YTL:n kriteereihin perustuva arviointiohje, tehtävä aineistoineen, lähteet ja vastauksesi.</p>') +
      '<div class="ws-copy-row"><button class="button secondary" type="button" data-ws="copy" data-version="' + e(version) + '">' + ic('copy') + e(label) + '</button>' +
      (version ? '' : '<label class="ws-open-chat"><input type="checkbox">Avaa samalla ChatGPT</label>') +
      '</div><p role="status" class="ws-copy-status"></p></div>';
  }

  async function copyRequest(button, message) {
    const panel = button.closest('.ws-copy');
    const status = panel.querySelector('.ws-copy-status');
    const openChat = panel.querySelector('input')?.checked;
    panel.querySelector('textarea')?.remove();
    status.textContent = '';
    button.disabled = true;
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      const field = document.createElement('textarea');
      field.readOnly = true;
      field.rows = 7;
      field.setAttribute('aria-label', 'Kopioitava palautepyyntö');
      field.value = message;
      panel.append(field);
      field.focus();
      field.select();
      let copied = false;
      try {
        copied = document.execCommand?.('copy');
      } catch {
        // A browser can block both clipboard methods.
      }
      if (!copied) {
        status.textContent = 'Automaattinen kopiointi ei onnistunut. Kopioi koko viesti alla olevasta kentästä ja liitä se tekoälykeskusteluun.';
        return;
      }
      field.remove();
    } finally {
      button.disabled = false;
    }
    if (openChat) {
      status.innerHTML = 'Liitä kopioitu viesti ChatGPT:hen ja lähetä se. ' + openLink('Avaa ChatGPT', 'https://chatgpt.com/');
      window.open('https://chatgpt.com/', '_blank', 'noopener,noreferrer');
    } else {
      status.textContent = 'Palautepyyntö kopioitu. Liitä viesti tekoälykeskusteluun.';
    }
  }

  function promptCard(task) {
    return '<aside class="card ws-prompt"><div class="ws-lead">' + ic('book') + '<h2>Tehtävänanto</h2></div><p class="ws-pre">' + e(task.prompt) + '</p><div class="ws-command"><h3>Käskyverbi</h3><strong>' + e(task.verb || 'Perustele') + '</strong><p>' + e(task.guide || 'Avaa väitteesi ja osoita esimerkillä, mihin päätelmäsi perustuu.') + '</p></div>' +
      (task.claims ? '<section class="ws-source"><h3>Korjattavat väitteet</h3><ol class="ws-list">'+task.claims.map(claim=>
        '<li><strong>'+e(claim.context)+'</strong><p>'+e(claim.wrong)+'</p></li>').join('')+'</ol></section>' : '') +
      (task.material || task.chart || task.materialUrl ? '<section class="ws-source"><h3>Aineisto</h3>' + (task.material ? '<p class="ws-pre">' + e(task.material) + '</p>' : '') + chartFigure(task.chart) + openLink('Avaa aineisto', task.materialUrl) + '</section>' : '') +
      (task.exam ? '<section class="ws-source"><h3>Alkuperäinen yo-tehtävä</h3><p>' + e(task.exam.session) + ' · Tehtävä ' + e(task.exam.number) + ' · ' + e(task.exam.max) + ' p.</p>' + openLink('Ylen koesivu', task.exam.yle) + openLink('YTL:n lopulliset hyvän vastauksen piirteet', task.exam.hvp) + '</section>' : task.sourceUrl ? '<section class="ws-source"><h3>Lähde</h3>' + openLink(task.sourceName || 'Avaa lähde', task.sourceUrl) + '</section>' : '') +
      '</aside>';
  }

  const promptButton = '<button class="ws-open-prompt" type="button" data-ws="read-prompt">Tehtävänanto ja aineisto</button>';
  const promptDialog = task => '<dialog class="ws-prompt-dialog" aria-label="Tehtävänanto ja aineisto"><button class="ws-dialog-close" type="button" data-ws="close-prompt">' + ic('close',16) + ' Sulje</button>' + promptCard(task) + '</dialog>';

  function writtenEditor(d, task) {
    const latestFeedback = d.feedbacks.at(-1);
    const revising = Boolean(d.reviseFrom && latestFeedback);
    const intro = revising ? '<div class="ws-revision-call"><h3>Muokkaa valitsemaasi kohtaa</h3><blockquote>' + e(latestFeedback.editQuote) + '</blockquote><p>' + e(latestFeedback.question) + '</p></div>' : '';
    return '<section class="card ws-editor" id="ws-editor" tabindex="-1"><div class="ws-lead">' + ic('pen') + '<h2>Kirjoita vastaus</h2>' + promptButton + '</div>' + promptDialog(task) + '<label for="ws-mode">Harjoittelun laajuus</label><select id="ws-mode">' + modes.map(m => selectedOption(m, m, d.mode)).join('') + '</select>' +
      writing.tools(d) + writing.plan(d) + writing.support(task) + intro +
      '<label for="ws-response">Oma vastaus</label><textarea id="ws-response" rows="10" placeholder="' + (d.mode === 'Esseerunko' ? 'Jäsennä vastauksesi ja kirjaa kappaleiden pääväitteet.' : 'Kirjoita vastauksesi tähän…') + '">' + e(d.text) + '</textarea><div class="ws-meta"><span id="ws-words">' + wordCount(d.text) + '</span><span id="ws-saved" role="status">Tallennus tähän selaimeen</span></div><p class="ws-error" id="ws-error" role="alert"></p>' +
      '<div class="ws-actions">' + (revising ? '<button class="button primary" data-ws="revision">' + ic('save') + 'Tallenna uusi versio</button>' : '<button class="button primary" data-ws="feedback">' + ic('message') + 'Pyydä palautetta</button>') + (revising ? '' : '<button class="button secondary" data-ws="finish">' + ic('check') + (d.completed ? 'Vastaus valmis' : 'Merkitse valmiiksi') + '</button>') + (revising ? '' : '<button type="button" class="button secondary" data-ws="save-version">Tallenna uusi versio</button>') + '</div>' + correctionModels(d,task) + conceptModel(d,task) + copyControls() + writing.assessment(d, task, selections.get(d.id)) + '</section>';
  }

  function wordCount(text) {
    const n = (String(text || '').trim().match(/\S+/gu) || []).length;
    return n + (n === 1 ? ' sana' : ' sanaa') + ' · ' + Array.from(text || '').length + ' merkkiä';
  }

  function reviewForm(d, task) {
    const r = d.round;
    const version = getVersion(d, r.version);
    const pieces = passages(version.text);
    const focuses = Object.keys(effects).filter(f => f !== 'Aineiston tulkinta' || task.material || task.chart || task.materialUrl);
    const quoteOptions = (current) => pieces.map((p, i) => selectedOption(p.length > 110 ? p.slice(0, 106) + '…' : p, i, current)).join('');
    return '<section class="card ws-assessment" id="ws-review" tabindex="-1"><div class="ws-lead">' + ic('message') + '<h2>Ohjattu itsearviointi</h2></div><p class="ws-intro">Lue oma vastauksesi arviointikysymysten rinnalla. Valitse tekstistäsi vahvuus ja yksi kohta, jota muokkaat seuraavaksi.</p><div class="ws-review-grid"><div class="ws-script"><h3>Oma tekstisi · Versio ' + r.version + '</h3><p class="ws-pre">' + e(version.text) + '</p></div><div><h3>Arviointikysymykset</h3>' + listQuestions(questionsFor(task, version.mode)) + (task.exam && version.mode === modes[2] ? examRubric(task) : '') + conceptModel(d,task) + '</div></div>' +
      '<div class="ws-form-block"><h3>Toimiva kohta</h3><label for="ws-strong">Mikä virke tai kohta vastaa tehtävänantoon?</label><select id="ws-strong">' + quoteOptions(r.strongIdx) + '</select><blockquote id="ws-strong-quote">' + e(pieces[r.strongIdx]) + '</blockquote><label for="ws-reason">Miksi valitsemasi kohta onnistuu?</label><textarea id="ws-reason" rows="2" placeholder="Kerro, mitä virke osoittaa ja miten se liittyy tehtävänantoon.">' + e(r.reason) + '</textarea></div>' +
      '<div class="ws-form-block"><h3>Tärkein muokkaus</h3><label for="ws-target">Mitä virkettä tai kohtaa haluat tarkentaa?</label><select id="ws-target">' + quoteOptions(r.editIdx) + '</select><blockquote id="ws-target-quote">' + e(pieces[r.editIdx]) + '</blockquote><label for="ws-focus">Mitä taitoa harjoittelet tässä kohdassa?</label><select id="ws-focus">' + focuses.map(f => selectedOption(f, f, r.focus)).join('') + '</select><div class="ws-question"><strong>Muokkauskysymys</strong><p id="ws-question">' + e(questionFor(task, r.focus)) + '</p></div></div>' +
      '<p class="ws-error" id="ws-error" role="alert"></p><div class="ws-actions"><button class="button primary" data-ws="submit-feedback">' + ic('edit') + 'Tallenna palaute ja muokkaa</button><button class="button secondary" data-ws="return-editor">Palaa vastaukseen</button></div>' + copyControls() + '</section>';
  }

  function gradeSummary(v, guided) {
    const grade = v.assessment;
    if (!grade && !guided) return '';
    const rate = writing.percent(grade);
    const points = grade?.score == null ? '' : grade.score + ' / ' + grade.max + ' p. · ';
    return '<div class="ws-question"><strong>Palaute ja arviointi</strong>' +
      (rate == null ? '' : '<p>' + e(points + writing.percentText(rate)) + '</p>') +
      [grade?.feedback, grade?.strengths, grade?.improve, grade?.next, grade?.notes, guided?.reason, guided?.question]
        .filter(Boolean).map(text => '<p class="ws-pre">' + e(text) + '</p>').join('') + '</div>';
  }

  function twoVersions(a, b, d) {
    const old = passages(a.text);
    const revised = passages(b.text);
    const sheet = (v, own, other, isNew) => '<div class="ws-compare-sheet"><h3>Versio ' + v.number + '</h3><small>' +
      e(v.mode) + ' · ' + e(app().prettyDate(v.date)) + '</small><div class="ws-compare-text">' + own.map((sentence,index) => {
        if (other.includes(sentence)) return '<span>' + e(sentence) + '</span>';
        const changed = other[index] && !own.includes(other[index]);
        const label = changed ? 'Muokattu' : isNew ? 'Lisätty' : 'Poistettu';
        return '<mark class="' + (changed ? 'yh-changed' : isNew ? 'ws-add' : 'ws-old') + '" title="' + label + '">' + e(sentence) + '</mark>';
      }).join(' ') + '</div>' + gradeSummary(v,d.feedbacks.find(f=>f.version===v.number)) + '</div>';
    const earlier = writing.percent(a.assessment), later = writing.percent(b.assessment);
    return '<p>Vihreä · lisätty. Beige · poistettu. Keltainen · muokattu.</p><div class="ws-compare-grid">' + sheet(a,old,revised,false) + sheet(b,revised,old,true) +
      '</div>' + (earlier != null && later != null ? '<p><strong>Piste-ero</strong> ' + (later>earlier?'+':'') + writing.number(later-earlier) + ' prosenttiyksikköä</p>' : '');
  }

  function comparisonForm(d) {
    const c = d.comparison, a = getVersion(d, c.from), b = getVersion(d, c.to);
    const feedback = d.feedbacks.find(f => f.version === c.from);
    const choices = effects[feedback?.focus || 'Perustelut'];
    return '<section class="card ws-assessment" id="ws-compare" tabindex="-1"><div class="ws-lead">' + ic('layers') + '<h2>Vertaa versioita</h2></div><p class="ws-intro">Korostus näyttää, mitkä virkkeet muuttuivat.</p>' + twoVersions(a,b,d) +
      (feedback ? '<div class="ws-question"><strong>Oma muokkaustavoitteesi · ' + e(feedback.focus) + '</strong><p>' + e(feedback.question) + '</p></div>' : '') +
      '<label for="ws-effect">Miten muutos vaikutti vastaukseesi?</label><select id="ws-effect"><option value="">Valitse oma arviosi</option>' + choices.map(el => selectedOption(el, el, c.effect)).join('') + '</select><label for="ws-effect-note">Mikä kohta osoittaa muutoksen? (valinnainen)</label><textarea id="ws-effect-note" rows="2" placeholder="Voit täsmentää arviotasi omin sanoin.">' + e(c.note) + '</textarea><p class="ws-error" id="ws-error" role="alert"></p><div class="ws-actions"><button class="button primary" data-ws="finish-comparison">' + ic('check') + 'Merkitse valmiiksi</button><button class="button secondary" data-ws="edit-comparison">Tallenna arvio ja jatka</button></div>' + copyControls() + '</section>';
  }

  function conceptModel(d,task) {
    if (!task.modelAnswer || !d.versions.some(version => version.text?.trim())) return '';
    return '<details class="ws-plan ws-concept-model"><summary>Avaa mallivastaus</summary><p class="ws-pre">'+e(task.modelAnswer)+'</p></details>';
  }

  function correctionModels(d,task) {
    if (!task.claims || !d.versions.length) return '';
    return '<details class="ws-plan"><summary>Avaa mallikorjaukset</summary><ol class="ws-list">'+task.claims.map(claim=>
      '<li><strong>'+e(claim.context)+'</strong><p>'+e(claim.model)+'</p></li>').join('')+'</ol></details>';
  }

  function quizAnswers(task, choices) {
    return task.items.map((item,index)=>(index+1)+'. '+(item.options[choices[index]] || 'Vastaamatta')).join('\n');
  }

  function multiQuizCard(d,task) {
    const choices=d.quizChoices || [];
    const result=d.versions.at(-1)?.quiz;
    const multiResult=result?.max===task.items.length;
    const count=task.items.filter((item,index)=>item.options[choices[index]]!==undefined).length;
    const items=task.items.map((item,index)=>{
      const options=item.options.map((option,n)=>{
        const correct=multiResult && n===item.correct;
        const chosen=n===choices[index];
        return '<label class="'+(correct?'ws-quiz-correct':multiResult&&chosen?'ws-quiz-incorrect':'')+'"><input type="radio" name="ws-item-'+index+
          '" data-ws-item="'+index+'" value="'+n+'" '+(chosen?'checked ':'')+(multiResult?'disabled':'')+'><span>'+
          e(option)+(correct?' <strong>· Oikea vastaus</strong>':'')+'</span></label>';
      }).join('');
      return '<fieldset class="ws-quiz ws-quiz-item"><legend>'+(index+1)+'. '+e(item.question)+'</legend>'+options+
        (multiResult && item.explanation ? '<p class="ws-quiz-explanation">'+e(item.explanation)+'</p>' : '')+'</fieldset>';
    }).join('');
    return '<section class="card ws-editor" id="ws-multi-quiz" tabindex="-1"><div class="ws-lead">'+ic('list')+'<h2>Monivalinta · '+task.items.length+' kohtaa</h2>'+(task.material ? promptButton : '')+'</div>'+(task.material ? promptDialog(task) : '')+
      (multiResult ? '<div class="ws-result" id="ws-quiz-summary" tabindex="-1" role="status"><h3>'+result.score+' / '+result.max+' oikein</h3><p>Tulos on tallennettu.</p></div>' :
        '<p id="ws-quiz-counter" class="ws-meta" role="status">'+count+' / '+task.items.length+' vastattu</p>')+items+
      '<p class="ws-error" id="ws-error" role="alert"></p><div class="ws-actions">'+
      (multiResult?'<button class="button secondary" type="button" data-ws="quiz-retry">Yritä uudelleen</button>':
        '<button class="button primary" type="button" data-ws="quiz-check-all">'+ic('check')+'Tarkista vastaukset</button>')+
      '</div>'+copyControls()+'</section>';
  }

  function quizCard(d, task) {
    const checked = d.quizResult !== undefined && d.quizResult !== null;
    return '<section class="card ws-editor"><div class="ws-lead">' + ic('list') + '<h2>Valitse vastaus</h2></div><fieldset class="ws-quiz"><legend class="ws-visually-hidden">Vastausvaihtoehdot</legend>' + task.options.map((v, i) => '<label><input type="radio" name="ws-option" value="' + i + '"' + (d.quizChoice === i ? ' checked' : '') + '><span>' + e(v) + '</span></label>').join('') + '</fieldset>' +
      (checked ? '<div class="ws-result" role="status"><h3>' + (d.quizResult === task.correct ? 'Vastasit oikein' : 'Tarkista perustelu') + '</h3><p><strong>Oikea vastaus</strong> · ' + e(task.options[task.correct]) + '</p><p>' + e(task.explanation) + '</p></div>' : '') +
      '<p class="ws-error" id="ws-error" role="alert"></p><div class="ws-actions">' + (checked ? '<button class="button primary" data-ws="quiz-done">' + ic('check') + (d.completed ? 'Avaa tehdyt tehtävät' : 'Merkitse valmiiksi') + '</button>' : '<button class="button primary" data-ws="quiz">' + ic('check') + 'Tarkista vastaus</button>') + '</div>' + copyControls() + '</section>';
  }

  function expansion(d) {
    if (d.taskId !== 'hyva-hallinto' || (!d.feedbacks.length && !d.versions.some(v=>v.assessment))) return '';
    const full = app().taskById('hyva-hallinto-yo');
    if (!full) return '';
    return '<section class="card ws-expand"><div><div class="ws-lead">' + ic('book') + '<h2>Laajenna yo-vastaukseksi</h2></div><p>Jatka kappaleestasi kokonaiseksi vastaukseksi. Alkuperäinen Hyvä hallinto -tehtävä on syksyn 2026 kokeen tehtävä 6 (20 p.).</p>' + openLink('Alkuperäinen tehtävä Ylellä',full.exam?.yle) + '</div><button class="button secondary" data-ws="expand">' + ic('pen') + 'Avaa koko tehtävä</button></section>';
  }

  function history(d, task) {
    if (!d.versions.length) return '';
    const feedbackFor = version => {
      const feedback = d.feedbacks.find(f => f.version === version.number);
      const change = d.feedbacks.find(f => f.change?.to === version.number)?.change;
      const quiz = version.quiz;
      const quizExplanation = quiz ? '<div class="ws-question"><strong>' + (quiz.max ? quiz.score+' / '+quiz.max+' oikein' : quiz.isCorrect ? 'Oikea vastaus' : 'Vastauksen perustelu') + '</strong><p class="ws-pre">' + e(quiz.explanation) + '</p></div>' : '';
      return quizExplanation + (feedback?.strongQuote ? '<div class="ws-history-feedback"><h4>Toimiva kohta</h4><blockquote>' + e(feedback.strongQuote) + '</blockquote><p>' + e(feedback.reason) + '</p><h4>Muokkaus · ' + e(feedback.focus) + '</h4><blockquote>' + e(feedback.editQuote) + '</blockquote><p>' + e(feedback.question) + '</p></div>' : '') + (change ? '<div class="ws-question"><strong>Oma arvio muutoksesta</strong><p>' + e(change.effect) + '</p>' + (change.note ? '<p>' + e(change.note) + '</p>' : '') + '</div>' : '');
    };
    return '<section class="card ws-history" id="ws-history" tabindex="-1"><div class="ws-lead">' + ic('history') + '<h2>Versiot ja palautteet</h2></div>' + [...d.versions].reverse().map(v => '<details><summary><strong>Versio ' + v.number + '</strong><span>' + e(app().prettyDate(v.date)) + '</span></summary><p class="ws-pre">' + e(v.text) + '</p>' + (v.plan ? '<h4>Oma suunnitelma</h4><p class="ws-pre">' + e(v.plan) + '</p>' : '') + feedbackFor(v) + gradeSummary(v) + copyControls(v.number) + (isQuiz(task) ? '' :
      '<div class="yh-actions"><button type="button" class="button secondary" data-ws="edit-grade" data-version="'+v.number+'">Muokkaa arviointia</button>'+
      '<button type="button" class="button secondary" data-ws="restore" data-version="'+v.number+'">Palauta luonnokseksi</button>'+
      (v.assessment?.improve && window.YHInsights ? '<button type="button" class="button secondary" data-ws="record-error" data-version="'+v.number+'">Lisää kehityskohde virhepankkiin</button>' : '')+'</div>') + '</details>').join('') +
      (d.versions.length > 1 ? '<details><summary><strong>Vertaa kahta versiota</strong></summary><div class="ws-comparison-picks"><label>Ensimmäinen versio<select id="ws-before">' + d.versions.map(v => selectedOption('Versio ' + v.number, v.number, d.versions.at(-2).number)).join('') + '</select></label><label>Toinen versio<select id="ws-after">' + d.versions.map(v => selectedOption('Versio ' + v.number, v.number, d.versions.at(-1).number)).join('') + '</select></label></div><div id="ws-history-compare">' + twoVersions(d.versions.at(-2), d.versions.at(-1),d) + '</div></details>' : '') + '</section>';
  }

  window.renderWorkshop = id => {
    const d = getDraft(id);
    const task = d && app().taskById(d.taskId);
    if (!task) return '<section class="card ws-editor"><h1>Vastausta ei löytynyt</h1><a href="#vastaukset">Avaa omat vastaukset</a></section>';
    const assessed = d.stage === 'assessment' && d.round && getVersion(d, d.round.version);
    const comparing = d.stage === 'compare' && d.comparison && getVersion(d, d.comparison.from) && getVersion(d, d.comparison.to);
    return '<article class="ws-wrap"><header class="ws-heading"><p class="eyebrow">Esseetyöpaja</p><h1>' + e(task.title) + '</h1><div class="ws-byline"><span>' + e(task.courses.join(' + ').replace(/KERTAUS/g, 'Kertauskurssi')) + '</span><span>' + ic('clock',15) + e(task.minutes) + ' min</span><span>' + e(window.YHDifficulty.label(task.difficulty)) + '</span><span>' + e(task.exam ? task.exam.session + ' · Tehtävä ' + task.exam.number : d.taskId === 'hyva-hallinto' ? 'Oma harjoitus · osaharjoitus' : 'Oma harjoitus') + '</span>' + (d.completed ? '<span>' + ic('check',15) + 'Valmis</span>' : '') + '</div></header>' +
      (assessed || comparing ? '<details class="ws-task-details"><summary>Tehtävänanto ja aineisto</summary>' + promptCard(task) + '</details>' + (assessed ? reviewForm(d, task) : comparisonForm(d)) : '<div class="ws-workgrid">' + promptCard(task) + (task.items ? multiQuizCard(d, task) : task.options ? quizCard(d, task) : writtenEditor(d, task)) + '</div>') +
      expansion(d) + history(d, task) + '</article>';
  };

  window.bindWorkshop = id => {
    const d = getDraft(id);
    if (!d) return;
    const task = app().taskById(d.taskId);
    const root = document.querySelector('.ws-wrap');
    if (!root || !task) return;
    const at = s => root.querySelector(s);
    const bind = (selector, type, handler) => at(selector)?.addEventListener(type, handler);
    const error = (message, focus) => {
      const output = at('#ws-error');
      if (output) output.textContent = message;
      if (focus) at(focus)?.focus();
    };
    const saveInput = () => {
      d.updated = now();
      const saved = app().save();
      const field = at('#ws-saved');
      if (field) field.textContent = saved === false ? 'Tallennus tähän selaimeen epäonnistui.' : 'Tallennettu tähän selaimeen';
    };
    const requireText = () => {
      if (d.text.trim()) return true;
      error('Kirjoita ensin vastauksesi.', '#ws-response');
      return false;
    };
    function clearCopyStatus() {
      const panel = at('.ws-copy');
      panel.querySelector('.ws-copy-status').textContent = '';
      panel.querySelector('textarea')?.remove();
    }
    writing.bindEditor(root,d,saveInput);
    writing.bindAssessment(root,d,task,getVersion,addVersion,(anchor,version,message)=>{
      selections.set(d.id,version);
      const saved=changeView(d,anchor);
      if(message && saved!==false)app().toast(message);
    });
    bind('#ws-mode', 'change', ev => {
      clearCopyStatus();
      d.mode = ev.target.value;
      d.completed = false;
      d.round = null;
      saveInput();
    });
    bind('#ws-plan', 'input', ev => {
      d.plan = ev.target.value;
      d.completed = false;
      saveInput();
    });
    bind('#ws-response', 'input', ev => {
      clearCopyStatus();
      d.text = ev.target.value;
      d.completed = false;
      if (at('#ws-words')) at('#ws-words').textContent = wordCount(d.text);
      error('');
      saveInput();
    });
    for (const [selector, name, textSelector] of [['#ws-strong','strongIdx','#ws-strong-quote'],['#ws-target','editIdx','#ws-target-quote']]) {
      bind(selector, 'change', ev => {
        d.round[name] = Number(ev.target.value);
        at(textSelector).textContent = passages(getVersion(d, d.round.version).text)[d.round[name]];
        saveInput();
      });
    }
    bind('#ws-reason','input', ev => { d.round.reason = ev.target.value; saveInput(); });
    bind('#ws-focus','change', ev => {
      d.round.focus = ev.target.value;
      at('#ws-question').textContent = questionFor(task, d.round.focus);
      saveInput();
    });
    bind('#ws-effect','change', ev => { d.comparison.effect = ev.target.value; saveInput(); });
    bind('#ws-effect-note','input', ev => { d.comparison.note = ev.target.value; saveInput(); });
    root.querySelectorAll('[name="ws-option"]').forEach(input => input.addEventListener('change', ev => {
      d.quizChoice = Number(ev.target.value);
      d.quizResult = null;
      d.completed = false;
      changeView(d);
    }));
    root.querySelectorAll('[data-ws-item]').forEach(input=>input.addEventListener('change',ev=>{
      const choices=d.quizChoices ||= [];
      choices[Number(ev.target.dataset.wsItem)]=Number(ev.target.value);
      at('#ws-quiz-counter').textContent=choices.filter(Number.isInteger).length+' / '+task.items.length+' vastattu';
      error('');
      clearCopyStatus();
      saveInput();
    }));
    const compareHistory = () => {
      const before = getVersion(d, at('#ws-before').value);
      const after = getVersion(d, at('#ws-after').value);
      at('#ws-history-compare').innerHTML = before.number === after.number ? '<p>Valitse kaksi eri versiota.</p>' : twoVersions(before, after,d);
    };
    bind('#ws-before','change', compareHistory);
    bind('#ws-after','change', compareHistory);

    root.addEventListener('click', ev => {
      const button = ev.target.closest('[data-ws]');
      const action = button?.dataset.ws;
      if (!action) return;
      if (action === 'copy') {
        const version = button.dataset.version ? getVersion(d, button.dataset.version) : null;
        let answer = version ? version.text : task.options ? task.options[d.quizChoice] : d.text;
        if (!version && task.items && d.quizChoices?.some(Number.isInteger)) answer=quizAnswers(task,d.quizChoices);
        if (!answer?.trim()) {
          if (isQuiz(task)) return error('Valitse ensin yksi vastausvaihtoehto.');
          return error('Kirjoita ensin vastauksesi.', '#ws-response');
        }
        copyRequest(button, feedbackRequest(task, version?.mode || d.mode, answer));
        return;
      }
      if (action === 'record-error') {
        window.YHInsights.recordError(d,getVersion(d,button.dataset.version),task);
        return;
      }
      if (action === 'edit-grade') {
        selections.set(d.id,Number(button.dataset.version));
        d.stage='write';
        changeView(d,'yh-assessment');
        return;
      }
      if (action === 'restore') {
        const previous=getVersion(d,button.dataset.version);
        if(d.text.trim())addVersion(d);
        d.text=previous.text;
        d.plan=previous.plan || '';
        d.outline=previous.outline && JSON.parse(JSON.stringify(previous.outline));
        d.mode=previous.mode;
        d.completed=false;
        d.stage='write';
        d.round=d.comparison=d.reviseFrom=null;
        selections.delete(d.id);
        changeView(d,'ws-editor');
        return;
      }
      if (action === 'save-version') {
        if (!requireText()) return;
        const version=addVersion(d);
        selections.set(d.id,version.number);
        changeView(d,'ws-history');
        app().toast('Versio '+version.number+' tallennettu.');
        return;
      }
      if (action === 'read-prompt') {
        at('.ws-prompt-dialog').showModal();
        return;
      }
      if (action === 'close-prompt') {
        at('.ws-prompt-dialog').close();
        return;
      }
      if (action === 'expand') {
        app().startTask('hyva-hallinto-yo', d.text);
        return;
      }
      if (action === 'quiz-retry') {
        app().startTask(task.id);
        return;
      }
      if (action === 'quiz-check-all') {
        const choices=d.quizChoices || [];
        const empty=task.items.findIndex((item,index)=>item.options[choices[index]]===undefined);
        if (empty>=0) return error('Vastaa ensin kaikkiin kohtiin. Puuttuva kohta '+(empty+1)+'.','[data-ws-item="'+empty+'"]');
        const score=task.items.filter((item,index)=>item.correct===choices[index]).length;
        const max=task.items.length;
        const explanation=task.items.map((item,index)=>(index+1)+'. '+item.options[item.correct]).join('\n');
        d.text=quizAnswers(task,choices);
        addVersion(d).quiz={score,max,isCorrect:score===max,explanation};
        d.completed=true;
        changeView(d,'ws-quiz-summary');
        return;
      }
      if (action === 'quiz') {
        if (!Number.isInteger(d.quizChoice)) return error('Valitse ensin yksi vastausvaihtoehto.');
        d.quizResult = d.quizChoice;
        d.text = task.options[d.quizChoice];
        const v = addVersion(d);
        v.quiz = {isCorrect: d.quizChoice === task.correct, explanation: task.explanation};
        changeView(d);
        return;
      }
      if (action === 'quiz-done') {
        if (d.completed) return app().go('tehdyt');
        d.completed = true;
        if(changeView(d)!==false)app().toast('Harjoitus on tallennettu tehtyihin tehtäviin.');
        return;
      }
      if (action === 'feedback') {
        if (!requireText()) return;
        const v = addVersion(d);
        if (!d.round || d.round.version !== v.number) d.round = {version:v.number, strongIdx:0, editIdx:0, reason:'', focus:'Perustelut'};
        d.stage = 'assessment';
        changeView(d, 'ws-review');
        return;
      }
      if (action === 'return-editor') {
        d.stage = 'write';
        changeView(d, 'ws-editor');
        return;
      }
      if (action === 'submit-feedback') {
        if (!d.round.reason.trim()) return error('Kirjoita lyhyt perustelu valitsemallesi toimivalle kohdalle.', '#ws-reason');
        const r = d.round, pieces = passages(getVersion(d, r.version).text);
        const previous = d.feedbacks.find(f => f.version === r.version);
        const feedback = {version:r.version, date:now(), focus:r.focus, strongQuote:pieces[r.strongIdx], reason:r.reason.trim(), editQuote:pieces[r.editIdx], question:questionFor(task,r.focus)};
        if (previous) Object.assign(previous, feedback);
        else d.feedbacks.push(feedback);
        d.reviseFrom = r.version;
        d.round = null;
        d.stage = 'write';
        changeView(d, 'ws-editor');
        return;
      }
      if (action === 'revision') {
        if (!requireText()) return;
        const old = getVersion(d, d.reviseFrom);
        if (d.text.trim() === old.text.trim()) return error('Muokkaa ensin vastauksesi tekstiä. Tallennettu versio säilyy vertailua varten.', '#ws-response');
        const v = addVersion(d);
        d.comparison = {from:old.number, to:v.number, effect:'', note:''};
        d.stage = 'compare';
        d.reviseFrom = null;
        changeView(d, 'ws-compare');
        return;
      }
      if (action === 'finish-comparison' || action === 'edit-comparison') {
        if (!d.comparison.effect) return error('Valitse, miten muutos vaikutti vastaukseesi.', '#ws-effect');
        const f = d.feedbacks.find(item => item.version === d.comparison.from);
        if (f) f.change = {...d.comparison};
        d.comparison = null;
        d.stage = 'write';
        d.completed = action === 'finish-comparison';
        const saved=changeView(d, d.completed ? 'ws-history' : 'ws-editor');
        if (d.completed && saved!==false) app().toast('Harjoitus on tallennettu tehtyihin tehtäviin.');
        return;
      }
      if (action === 'finish') {
        if (!requireText()) return;
        addVersion(d);
        d.completed = true;
        if(changeView(d, 'ws-history')!==false)app().toast('Harjoitus on tallennettu tehtyihin tehtäviin.');
      }
    });
  };
})();
