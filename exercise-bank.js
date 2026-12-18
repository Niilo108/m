(() => {
  'use strict';

  const content = {};
  const rows = block => block.trim().split('\n').map(line => line.split('|').map(cell => cell.trim()));

  function topic(id, essay, brief, terms, cases, material = '') {
    content[id] = {essay, brief, terms: rows(terms), cases: rows(cases), material};
  }

  // Keep the option order stable when a learner returns to an unfinished quiz.
  function answerPosition(id, index, length) {
    let seed = 2166136261;
    for (const char of id + '/' + index) seed = Math.imul(seed ^ char.charCodeAt(0), 16777619);
    seed = Math.imul(seed ^ (seed >>> 16), 0x7feb352d);
    return ((seed ^ (seed >>> 15)) >>> 0) % length;
  }

  function build(courses) {
    return courses.flatMap(course => course.topics.flatMap(area => {
      const exercise = content[area.id];
      if (!exercise) return [];
      const common = {courses: [course.id], topic: area.id, sourceName: area.sourceName, sourceUrl: area.sourceUrl};
      const id = 'treeni-' + area.id + '-';
      const definitions = exercise.terms.map(([term, definition], n, list) => {
        const options = [term, list[(n+1)%list.length][0], list[(n+3)%list.length][0]];
        const correct = answerPosition(area.id,n,options.length);
        [options[0], options[correct]] = [options[correct], options[0]];
        return {question:'Mikä käsite sopii kuvaukseen? ' + definition, options, correct};
      });
      const applications = exercise.cases.map(([question, answer, mistake], n) => {
        const correct = answerPosition(area.id,n+exercise.terms.length,2);
        return {question, options:correct ? [mistake, answer] : [answer, mistake], correct};
      });
      const wrongClaims = exercise.cases
        .filter((_, index) => [0,2,4].includes(index))
        .map(([context, model, wrong]) => ({context, model, wrong}));
      const material = exercise.material || '';
      return [
        {...common, id:id+'essee', title:area.title + (material ? ' · aineistoessee' : ' · essee'),
          type:'Essee', minutes:material ? 45 : 35, verb:'Analysoi ja perustele', prompt:exercise.essay,
          ...(material ? {material} : {}),
          guide:'Rajaa vastaus kysymykseen. Yhdistä käsitteet, perustelu ja esimerkki. Tee lopuksi perusteltu johtopäätös.',
          questions:['Muodostavatko väitteesi ja perustelusi johdonmukaisen kokonaisuuden?', material ? 'Mikä aineistokohta tukee päätelmääsi ja mitä aineistosta ei voi päätellä?' : 'Millä ehdolla tai kenen näkökulmasta päätelmäsi voisi muuttua?']},
        {...common, id:id+'kappale', title:area.title + ' · yksi kappale',
          type:'Kappaleharjoitus', minutes:10, verb:'Selitä ja perustele', prompt:exercise.brief,
          guide:'Kirjoita yksi kappale. Aloita pääajatuksella, selitä yhteys tai mekanismi ja havainnollista esimerkillä.',
          questions:['Mistä lukija näkee, miten esimerkkisi tukee pääajatusta?', 'Selititkö syyn ja seurauksen välisen yhteyden?']},
        {...common, id:id+'monivalinta', title:area.title + ' · monivalinta',
          type:'Monivalinta', minutes:7, verb:'Valitse', prompt:'Valitse yksi vastaus jokaiseen kohtaan. Tarkistuksen jälkeen näet pisteet ja oikeat vastaukset.',
          guide:'Aloita käsitteistä ja sovella niitä lopun tilanteisiin.', items:[...definitions,...applications]},
        {...common, id:id+'vaitteet', title:area.title + ' · korjaa väitteet',
          type:'Väitteiden korjaus', minutes:8, verb:'Korjaa ja perustele',
          prompt:'Kirjoita jokaisesta kohdasta korjattu väite ja lyhyt perustelu. Numeroi vastaukset. Voit tarkistaa mallikorjaukset, kun olet tallentanut version.',
          guide:'Nimeä käsitteellinen virhe, korjaa se täsmällisesti ja perustele muutos.',
          claims:wrongClaims,
          questions:['Korjasitko väitteen virheen kokonaan?', 'Kerro, mikä sääntö tai syy-yhteys tekee korjauksestasi perustellun.']}
      ];
    }));
  }

  window.YHExerciseBank={topic,build};
})();
