(() => {
  'use strict';

  const packs = [];
  const shortSets = [];
  const rows = block => block.trim().split('\n').map(line => line.split('|').map(cell => cell.trim()));

  // Use a stable shuffle so saved option indices still refer to the same answers.
  function quizItem([question, answer, wrong1, wrong2, wrong3, explanation], key) {
    let seed = 2166136261;
    for (const char of key) seed = Math.imul(seed ^ char.charCodeAt(0), 16777619);
    const options = [answer, wrong1, wrong2, wrong3];
    for (let i = options.length - 1; i > 0; i--) {
      seed ^= seed << 13;
      seed ^= seed >>> 17;
      seed ^= seed << 5;
      const j = (seed >>> 0) % (i + 1);
      [options[i], options[j]] = [options[j], options[i]];
    }
    return {question, options, correct: options.indexOf(answer), explanation};
  }

  function topicContext(courses, group) {
    const area = courses.find(course => course.id === group.course).topics.find(topic => topic.id === group.topics[0]);
    return {
      courses: [group.course], topic: area.id, topics: group.topics,
      sourceName: group.sourceName || area.sourceName, sourceUrl: group.sourceUrl || area.sourceUrl
    };
  }

  function buildShort(courses) {
    return shortSets.flatMap(group => {
      const shared = topicContext(courses, group);
      const id = 'lyhyt-' + group.id + '-';
      return [
        {...shared, id: id + 'quiz', title: group.title + ' · lyhyt monivalinta',
          type: 'Monivalinta', difficulty: 4, minutes: 9, verb: 'Sovella ja valitse',
          prompt: 'Valitse kussakin kohdassa yksi vaihtoehto. Päättele vastaus kysymyksessä annetuista tiedoista.',
          guide: 'Kiinnitä huomiota siihen, mitä ehtoa, vertailukohtaa tai toimivaltaa kysytään. Tarkistuksen jälkeen näet jokaisen kohdan perustelun.',
          items: rows(group.quiz).map((row, index) => quizItem(row, id + index))},
        ...rows(group.concepts).map(([termId, title, prompt, check, modelAnswer]) => ({
          ...shared, id: id + termId, title, type: 'Käsitekertaus', difficulty: 4, minutes: 4,
          verb: 'Määrittele ja sovella', prompt: prompt + ' Vastaa 2–4 virkkeellä.',
          guide: 'Määrittele käsite omin sanoin ja kytke se tehtävän tilanteeseen. Mallivastauksen voit avata, kun olet tallentanut oman version.',
          questions: [check], modelAnswer
        }))
      ];
    });
  }

  function build(courses) {
    return packs.flatMap(pack => {
      const shared = {...topicContext(courses, pack), material: pack.material};
      const id = 'syventava-' + pack.id + '-';
      return [
        {...shared, id: id + 'quiz', title: pack.title + ' · monivalinta',
          type: 'Monivalinta', difficulty: 4, minutes: 16, verb: 'Tulkitse ja valitse',
          prompt: 'Valitse jokaiseen kohtaan yksi perustelluin vaihtoehto. Palaa aineistoon, kun kysymys viittaa lukuihin tai tapauksen tietoihin.',
          guide: 'Vertaa vaihtoehtojen oletuksia. Tarkistuksen jälkeen näet pisteet ja jokaisen kohdan selityksen.',
          items: rows(pack.quiz).map((row, index) => quizItem(row, id + index))},
        {...shared, id: id + 'essee', title: pack.title + ' · aineistoessee',
          type: 'Essee', difficulty: 5, minutes: 45, verb: 'Analysoi ja arvioi',
          prompt: pack.essay, guide: 'Hyödynnä aineistoja erikseen ja yhdessä. Punnitse perustelujasi ja esitä johtopäätös, jonka ehdot lukija voi tarkistaa.',
          questions: pack.criteria},
        ...(pack.decision ? [{
          ...shared, id: id + 'ratkaisu', title: pack.title + ' · ratkaisutehtävä',
          type: pack.decision.type, difficulty: 5, minutes: 25, verb: 'Ratkaise ja perustele',
          prompt: pack.decision.prompt,
          guide: 'Perustele ratkaisusi tapauksen tiedoilla. Käsittele myös vahvin vaihtoehtoinen ratkaisu ja kerro, mikä uusi tieto muuttaisi arviotasi.',
          questions: pack.decision.criteria
        }] : []),
        {...shared, id: id + 'kappale', title: pack.title + ' · yksi kappale',
          type: 'Kappaleharjoitus', difficulty: 4, minutes: 12, verb: 'Selitä ja perustele',
          prompt: pack.paragraph, guide: 'Kirjoita yksi perusteltu käsittelykappale. Liitä aineistohavainto käsitteeseen ja täsmennä, mihin asti perustelusi kantaa.',
          questions: [pack.paragraphCheck || pack.criteria[0], 'Osoitatko, mikä aineiston kohta tukee tai rajaa päätelmääsi?']},
        {...shared, id: id + 'vaitteet', title: pack.title + ' · korjaa väitteet',
          type: 'Väitteiden korjaus', difficulty: 4, minutes: 12, verb: 'Korjaa ja perustele',
          prompt: 'Kirjoita kustakin kohdasta korjattu väite ja perustele korjaus käsitteellä, laskulla tai aineistohavainnolla. Numeroi vastaukset. Mallikorjaukset avautuvat tallennetun version jälkeen.',
          guide: 'Tarkenna, millä ehdoilla korjattu päätelmä pätee.',
          claims: rows(pack.claims).map(([context, wrong, model]) => ({context, wrong, model})),
          questions: ['Korjasitko väitteen keskeisen oletuksen tai tulkinnan?', 'Näkyykö perustelussa, mihin aineistohavaintoon tai periaatteeseen tukeudut?']}
      ];
    }).concat(buildShort(courses));
  }

  window.YHAdvancedBank = {packs, shortSets, build};
})();
