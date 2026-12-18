(() => {
  'use strict';

  const levels = [
    ['Perusteet', 'Tunnista käsite tai palauta mieleen yksittäinen asia.'],
    ['Soveltava', 'Sovella tuttua käsitettä rajattuun tilanteeseen.'],
    ['Analysoiva', 'Yhdistä käsitteitä ja perustele syy-seuraussuhde tai tulkinta.'],
    ['Vaativa', 'Erittele useita tekijöitä, tulkitse aineistoa tai vertaile perusteluja.'],
    ['Erittäin vaativa', 'Yhdistä useita näkökulmia ja punnitse niiden pohjalta perusteltua ratkaisua tai johtopäätöstä.']
  ];

  // The original tasks vary within a type. Rate their actual instructions.
  const originalLevels = {
    'hyva-hallinto': 3, 'hyva-hallinto-yo': 4, 'valikysymykset-yo': 3,
    'oikeusturva-paatos': 2, 'enemmiston-rajat': 4, budjettivalta: 4, luottamus: 1,
    'lukiolaisen-aloite': 4, 'osallistuminen-vaittama': 3, vertausluku: 2,
    'edustavuus-essee': 4, huoltosuhde: 3, 'palvelut-ika': 3,
    'jaavi-avustus': 3, 'harkinta-essee': 4, 'puhelimen-virhe': 3,
    'virhevastuu-taloudessa': 4, 'suullinen-tyosopimus': 2, 'palkasta-sovittu': 3,
    'rikosprosessi-jarjestys': 2, 'kuva-todisteena': 4, 'lakiosa-tapaus': 3,
    'perimisen-vapaus': 4, 'inflaatio-kuviona': 3, 'ostovoiman-kasite': 2,
    'koron-valittyminen': 3, 'kouluremontin-ajoitus': 3, 'uusi-omistaja': 2,
    'eu-lakisaados': 1, 'suomi-neuvostossa': 3, 'sisamarkkina-paaoma': 3,
    'toimitusketju-ruoka': 4, 'vero-paatoksena': 4, 'vero-perusteluketju': 3,
    'nouto-tallinnassa': 4, 'tulli-intressit': 3
  };

  function rating(task) {
    if (task.difficulty) return task.difficulty;
    if (Object.hasOwn(originalLevels, task.id)) return originalLevels[task.id];
    if (task.type === 'Käsitekertaus') return 1;
    if (task.type === 'Monivalinta' || task.type === 'Kappaleharjoitus') return 2;
    if (task.type === 'Essee' && task.material) return 4;
    return 3;
  }

  window.YHDifficulty = {
    levels,
    rating,
    label: level => level + '/5 · ' + levels[level - 1][0]
  };
})();
