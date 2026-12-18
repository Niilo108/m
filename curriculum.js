(() => {
  'use strict';

  const curriculumUrl = 'https://eperusteet.opintopolku.fi/#/fi/lukiokoulutus/6828810/tiedot';
  const examRubrics = 'https://www.ylioppilastutkinto.fi/fi/tutkinnon-suorittaminen/hyvan-vastauksen-piirteet';

  function newTopic(id, title, bookReference, description, concepts, source) {
    return {id, title, bookReference, description, concepts, source};
  }

  // Existing IDs keep their task links and saved study data.
  function existing(id, bookReference, additions = {}) {
    return {id, bookReference, ...additions};
  }

  const topics = {
    YH01: [
      newTopic('kansalaisuus-demokratia', 'Kansalaisuus ja demokratia', 'Luvut 1–2',
        'Demokratiassa kansalaiset voivat osallistua päätöksentekoon suoraan tai valitsemiensa edustajien kautta. Vaalien lisäksi demokratia edellyttää tilaa keskustelulle, vähemmistöjen oikeuksien suojaa ja vallan valvontaa.',
        ['kansalaisuus', 'kansalaisyhteiskunta', 'suora demokratia', 'edustuksellinen demokratia', 'poliittiset oikeudet']),
      newTopic('yhteiskunnallinen-tasa-arvo', 'Tasa-arvo ja yhdenvertaisuus', 'Luku 3',
        'Tarkastele, milloin samanlainen kohtelu riittää ja milloin tosiasiallinen yhdenvertaisuus vaatii esteiden poistamista. Esimerkiksi esteetön palvelu voi edellyttää erilaisia järjestelyjä eri ihmisille.',
        ['tasa-arvo', 'yhdenvertaisuus', 'syrjintä', 'oikeudenmukaisuus'],
        ['Finlex · Yhdenvertaisuuslaki', 'https://www.finlex.fi/fi/lainsaadanto/2014/1325']),
      existing('oikeusvaltio', 'Luvut 2, 4 ja 17', {
        description: 'Julkisen vallan käytön on perustuttava lakiin. Perusoikeudet ja kansainväliset ihmisoikeussopimukset rajaavat myös enemmistön valtaa. Poliisi ylläpitää järjestystä ja tutkii rikoksia, kun taas riippumattomat tuomioistuimet ratkaisevat niille kuuluvat asiat.',
        concepts: ['oikeusvaltio', 'perusoikeudet', 'ihmisoikeudet', 'kansalaisen velvollisuudet', 'oikeusturva', 'tuomio- ja järjestysvalta'],
        sourceName: 'Finlex · Suomen perustuslaki, 2 luku ja 3 §'
      }),
      existing('vaestorakenne', 'Luvut 5–7', {
        title: 'Väestörakenne, muuttoliike ja alueet',
        description: 'Syntyvyys, kuolleisuus ja muuttoliike muuttavat väestön ikärakennetta. Ikä, koulutus ja työmarkkina-asema kuvaavat väestöä eri näkökulmista. Kaupungistuminen, maahanmuutto ja alueiden ikääntyminen näkyvät eri tavoin esimerkiksi palvelutarpeessa, kotoutumisessa ja työvoiman saatavuudessa.',
        concepts: ['väestörakenne', 'syntyvyys', 'väestöllinen huoltosuhde', 'kaupungistuminen', 'maahanmuutto', 'kotoutuminen']
      }),
      newTopic('hyvinvointi-sosiaaliturva', 'Hyvinvointivaltio, sosiaaliturva ja eriarvoisuus', 'Luvut 8–9',
        'Pohjoismainen hyvinvointimalli yhdistää laajat julkiset palvelut ja sosiaaliturvan. Vertaile, miten eri malleissa vastuu jakautuu julkisen sektorin, työmarkkinoiden ja perheiden kesken. Köyhyys ja syrjäytyminen liittyvät tulojen lisäksi myös osallisuuteen ja palvelujen saatavuuteen.',
        ['pohjoismainen hyvinvointimalli', 'sosiaaliturva', 'universaalit palvelut', 'perustulo', 'suhteellinen köyhyys', 'syrjäytyminen']),
      newTopic('politiikka-puolueet', 'Politiikka, aatteet ja puolueet', 'Luvut 10–11',
        'Politiikassa ratkaistaan, miten yhteiset resurssit jaetaan ja millaisia sääntöjä noudatetaan. Puolueet kokoavat erilaisia arvoja ja etuja ohjelmiksi. Talouskysymykset ja arvokysymykset voivat erottaa puolueita eri tavoin.',
        ['ideologia', 'puoluejärjestelmä', 'etu', 'arvoristiriita', 'populismi']),
      newTopic('valta-vaikuttaminen', 'Valtaverkostot ja kansalaisvaikuttaminen', 'Luvut 12–13',
        'Päätösten sisältöön voi vaikuttaa valmistelussa ennen varsinaista äänestystä. Kansalaisaloite, yhteydenotto, mielenosoitus ja kampanja toimivat eri tavoin. Vertaa keinoja sen mukaan, kenet ne tavoittavat ja missä päätösvaiheessa.',
        ['virallinen ja epävirallinen valta', 'lobbaus', 'kansalaisaloite', 'mielenosoitus', 'kansalaistottelemattomuus']),
      newTopic('media-yhteiskunnassa', 'Media vallankäyttäjänä ja vaikuttamisen välineenä', 'Luku 14',
        'Media vaikuttaa siihen, mistä puhutaan ja miten asiat kehystetään. Journalismi voi valvoa vallankäyttöä, kun taas alustojen suosittelujärjestelmät vaikuttavat tiedon näkyvyyteen. Tarkista lähde, aineisto ja julkaisijan tarkoitus ennen johtopäätöksiä.',
        ['sananvapaus', 'medialukutaito', 'kehystäminen', 'algoritmi', 'disinformaatio']),
      newTopic('jarjestot-sopimusyhteiskunta', 'Järjestöt ja sopimusyhteiskunta', 'Luku 15',
        'Kansalaisjärjestöt kokoavat ihmisiä yhteisen asian ympärille. Ammattiliitot ja työnantajajärjestöt neuvottelevat työehdoista. Pohdi, kenen näkökulmat pääsevät esiin, kun päätöksiä valmistellaan järjestöjen ja viranomaisten yhteistyönä.',
        ['kansalaisjärjestö', 'etujärjestö', 'työmarkkinajärjestö', 'työehtosopimus', 'sopimusyhteiskunta']),
      existing('vaalitapa', 'Luku 16'),
      existing('paikallisdemokratia', 'Luku 18', {
        title: 'Kunnat, hyvinvointialueet ja paikallisdemokratia',
        description: 'Kunnat järjestävät esimerkiksi opetusta ja kaavoitusta. Hyvinvointialueet vastaavat sosiaali- ja terveydenhuollosta sekä pelastustoimesta alueillaan. Valtuustot päättävät omista tehtävistään. Asukas voi vaikuttaa myös vaalien välillä esimerkiksi aloitteen, kuulemisen tai nuorisovaltuuston kautta.',
        concepts: ['kunnallinen itsehallinto', 'hyvinvointialue', 'valtuusto', 'kuntalaisaloite', 'nuorisovaltuusto']
      }),
      existing('parlamentti', 'Luvut 19–20', {
        description: 'Eduskunta säätää lait ja hyväksyy valtion talousarvion. Valiokunnat valmistelevat eduskunnan päätöksiä. Hallitus johtaa toimeenpanoa, valmistelee esityksiä ja tarvitsee eduskunnan luottamuksen. Välikysymys on yksi eduskunnan valvontakeino.',
        concepts: ['parlamentarismi', 'lainsäädäntöprosessi', 'valiokunta', 'budjettivalta', 'välikysymys']
      }),
      newTopic('presidentti-valtionjohto', 'Presidentti ja vallanjako', 'Luvut 17 ja 21',
        'Tasavallan presidentti johtaa Suomen ulkopolitiikkaa yhteistoiminnassa valtioneuvoston kanssa. Valtioneuvosto vastaa EU:ssa tehtävien päätösten kansallisesta valmistelusta. Tunnista tehtävissä, mikä toimivalta on presidentillä, hallituksella ja eduskunnalla.',
        ['vallanjako', 'tasavallan presidentti', 'valtioneuvosto', 'ulkopolitiikka'],
        ['Finlex · Perustuslaki, 3 ja 93 §', 'https://www.finlex.fi/fi/lainsaadanto/1999/731']),
      newTopic('suomen-yhteiskunnan-muutos', 'Suomalaisen yhteiskunnan muutos', 'Luvut 22–23',
        'Seuraa, miten elinkeinorakenteen muutos, kaupungistuminen ja hyvinvointivaltion rakentaminen muuttivat suomalaista yhteiskuntaa. Arvioi tulevaisuusväitteitä esimerkiksi teknologian, väestön ja eriarvoisuuden kannalta.',
        ['elinkeinorakenne', 'kaupungistuminen', 'konsensus', 'digitalisaatio'])
    ],
    YH02: [
      newTopic('talouden-kiertokulku', 'Talouden peruskäsitteet ja kiertokulku', 'Luvut 1 ja 4',
        'Niukkuus tarkoittaa, että kaikkia tarpeita ei voi tyydyttää samoilla voimavaroilla. Kiertokulussa kotitaloudet tarjoavat työtä, yritykset tuottavat hyödykkeitä ja julkinen sektori kerää veroja sekä rahoittaa palveluja ja tulonsiirtoja.',
        ['niukkuus', 'vaihtoehtoiskustannus', 'tuotannontekijät', 'kansantalouden kiertokulku']),
      newTopic('kestava-talouskasvu', 'Talouskasvu, tuottavuus ja kestävyys', 'Luvut 2–3',
        'Tuotanto voi kasvaa, kun työn määrä kasvaa tai samalla työmäärällä saadaan enemmän aikaan. Kasvu voi lisätä tuloja ja julkisen talouden rahoitusmahdollisuuksia. Arvioi samalla, miten tuotanto vaikuttaa päästöihin ja luonnonvarojen käyttöön.',
        ['talouskasvu', 'tuottavuus', 'investointi', 'kestävä kehitys', 'ulkoisvaikutus']),
      newTopic('kansantalouden-mittarit', 'BKT ja taloustiedon tulkinta', 'Luku 5',
        'BKT mittaa maassa tuotettujen lopputuotteiden ja palveluiden arvoa. Reaalinen BKT kuvaa tuotannon määrän muutosta, kun hintatason muutos otetaan huomioon. Asukasta kohti laskettu BKT ei kerro tulonjaosta eikä yksin riitä hyvinvoinnin mittariksi.',
        ['BKT', 'reaalinen ja nimellinen muutos', 'BKT asukasta kohti', 'tulonjako', 'indeksi']),
      newTopic('markkinoiden-hinnanmuodostus', 'Markkinat, hinnanmuodostus ja kilpailu', 'Luvut 6–7',
        'Hinta ja myyty määrä muuttuvat, kun kysyntä tai tarjonta muuttuu. Kilpailu voi hillitä hintoja ja kannustaa innovaatioihin. Monopolilla on enemmän mahdollisuuksia vaikuttaa hintaan kuin yrityksellä, jolla on useita kilpailijoita.',
        ['kysyntä', 'tarjonta', 'tasapainohinta', 'hintajousto', 'monopoli', 'kartelli']),
      newTopic('tyo-yrittajyys', 'Työ, yrittäjyys ja yritykset', 'Luvut 4 ja 8',
        'Yritykset yhdistävät työn, pääoman ja muut tuotannontekijät tuotteiksi tai palveluiksi. Tekijät kuten kustannukset, kysyntä ja kilpailu vaikuttavat kannattavuuteen. Yrittäjä päättää, milloin toimintaan kannattaa sitoa rahaa ja ottaa riskiä.',
        ['yrittäjyys', 'tuotannontekijä', 'kannattavuus', 'kilpailukyky', 'työn tuottavuus']),
      newTopic('ulkomaankauppa-suomi', 'Suomen ulkomaankauppa ja maailmantalous', 'Luku 9',
        'Vienti tuottaa tuloja kotimaisille yrityksille, ja tuonti tuo kuluttajille ja yrityksille tuotteita sekä tuotantopanoksia. Erikoistuminen voi kasvattaa kaupan hyötyjä. Pitkät tuotantoketjut altistavat Suomen myös muiden maiden suhdanteille ja häiriöille.',
        ['vienti', 'tuonti', 'suhteellinen etu', 'kauppatase', 'arvoketju']),
      newTopic('julkinen-talous-verotus', 'Julkinen talous, verotus ja velka', 'Luvut 10–12',
        'Valtio, kunnat ja muut julkisyhteisöt rahoittavat tehtäviään muun muassa veroilla ja maksuilla. Alijäämä kuvaa tietyn ajanjakson tulojen ja menojen eroa. Velka kuvaa kertynyttä velkamäärää. Verovalinnat vaikuttavat myös tulonjakoon ja kannustimiin.',
        ['progressiivinen vero', 'välillinen vero', 'alijäämä', 'julkinen velka', 'kestävyysvaje']),
      newTopic('oma-talous-sijoittaminen', 'Oma talous, pankit ja sijoittaminen', 'Luvut 13–14',
        'Kotitalouden budjetti auttaa arvioimaan, mihin rahat riittävät ja mitä korkojen nousu tekisi lainanhoidolle. Säästöjä voi sijoittaa esimerkiksi osakkeisiin ja korkotuotteisiin. Hajauttaminen vähentää yksittäiseen sijoitukseen liittyvää riskiä.',
        ['budjetti', 'korko', 'velkaantuminen', 'osake', 'joukkovelkakirja', 'hajauttaminen']),
      existing('yritysrahoitus', 'Luvut 8 ja 13–14'),
      newTopic('valuuttakurssit', 'Valuuttakurssit ja vaihtokurssin vaikutukset', 'Luku 15',
        'Euron heikentyessä valuutanvaihdossa saa eurolla vähemmän ulkomaan valuuttaa. Se voi nostaa tuontihintoja ja helpottaa vientiä euroalueen ulkopuolelle. Vaikutus riippuu esimerkiksi kauppavaluutasta ja tuontipanosten osuudesta.',
        ['valuuttakurssi', 'valuuttariski', 'euroalue', 'tuontihinta', 'vientikilpailukyky']),
      newTopic('suhdanteet-tyottomyys', 'Suhdanteet, työttömyys ja talouskriisit', 'Luvut 16, 18–19',
        'Noususuhdanteessa kysyntä ja tuotanto yleensä vahvistuvat. Taantuma voi lisätä suhdannetyöttömyyttä, kun taas rakennetyöttömyys liittyy työn ja osaajien kohtaantoon. Esimerkiksi pankkikriisi voi levitä reaalitalouteen, jos rahoitusta on vaikeampi saada.',
        ['suhdanne', 'taantuma', 'suhdannetyöttömyys', 'rakennetyöttömyys', 'finanssikriisi']),
      existing('ostovoima', 'Luku 17', {
        title: 'Inflaatio, deflaatio ja ostovoima',
        description: 'Inflaatio on yleisen hintatason nousua, deflaatio sen laskua. Inflaation hidastuminen voi tarkoittaa, että hinnat yhä nousevat, aiempaa hitaammin. Reaalitulo ja ostovoima riippuvat siitä, miten tulot muuttuvat suhteessa hintoihin.',
        concepts: ['inflaatio', 'deflaatio', 'kuluttajahintaindeksi', 'reaalitulo', 'ostovoima']
      }),
      existing('finanssipolitiikka', 'Luvut 20–21'),
      existing('rahapolitiikka', 'Luvut 20–21'),
      newTopic('suomen-talouden-kehitys', 'Suomen talouden historia ja tulevaisuus', 'Luvut 22–23',
        'Tarkastele Suomen muutosta maatalousvaltaisesta yhteiskunnasta teollisuus- ja palvelutaloudeksi. Talouden tulevaisuuteen vaikuttavat esimerkiksi tuottavuus, työikäisen väestön kehitys, investoinnit ja vähäpäästöiseen tuotantoon siirtyminen.',
        ['rakennemuutos', 'elinkeinorakenne', 'tuottavuus', 'vihreä siirtymä'])
    ],
    YH03: [
      newTopic('globalisaatio-verkostot', 'Globalisaatio ja maailmantalouden verkostot', 'Luvut 1–3',
        'Tavarat, raha, ihmiset ja tieto liikkuvat valtioiden rajojen yli. Kansainväliset tuotantoketjut voivat pienentää kustannuksia ja lisätä valikoimaa, mutta häiriöt voivat levitä ketjun kautta. WTO:n säännöt, EU:n kauppapolitiikka ja suuryritysten päätökset muovaavat kauppaa.',
        ['globalisaatio', 'keskinäisriippuvuus', 'arvoketju', 'WTO', 'yritysvastuu']),
      newTopic('euroopan-yhdentyminen', 'Euroopan yhdentyminen, arvot ja identiteetti', 'Luvut 4–7',
        'Euroopan yhdentyminen alkoi käytännön yhteistyöstä ja laajeni yhteisiin instituutioihin, markkinoihin ja jäsenmaihin. Tarkastele laajentumista, brexitiä ja oikeusvaltiokeskustelua esimerkkeinä yhteistyön hyödyistä ja jännitteistä.',
        ['integraatio', 'EU:n laajentuminen', 'brexit', 'eurooppalainen identiteetti', 'oikeusvaltio']),
      newTopic('eu-kansalaisuus', 'EU-kansalaisuus ja vaikuttaminen yli rajojen', 'Luvut 8–9',
        'Jäsenmaan kansalainen on myös EU-kansalainen. Se mahdollistaa muun muassa vapaan liikkumisen oikeuden EU:ssa ja osallistumisen eurovaaleihin. Vaikuttamisen tapoja ovat myös eurooppalainen kansalaisaloite, kansalaisjärjestöt ja kansainväliset kampanjat.',
        ['EU-kansalaisuus', 'vapaa liikkuvuus', 'Schengen', 'eurovaalit', 'eurooppalainen kansalaisaloite']),
      existing('eu-saadokset', 'Luvut 10–11', {
        title: 'EU:n toimielimet ja lainsäädäntö',
        description: 'Eurooppa-neuvosto linjaa unionin suuntaa. Komissio tekee yleensä lainsäädäntöaloitteen, ja tavallisessa lainsäätämisjärjestyksessä Euroopan parlamentti ja EU:n neuvosto hyväksyvät säädöksen yhdessä. EU:n tuomioistuin auttaa varmistamaan unionin oikeuden yhtenäisen tulkinnan.',
        concepts: ['Eurooppa-neuvosto', 'Euroopan parlamentti', 'Euroopan komissio', 'EU:n neuvosto', 'asetus', 'direktiivi']
      }),
      existing('sisamarkkinat', 'Luku 12'),
      newTopic('eu-talous-ja-aluepolitiikka', 'EU:n talous-, raha- ja aluepolitiikka', 'Luku 12',
        'Euroalueen yhteisestä rahapolitiikasta vastaa Euroopan keskuspankki. Jäsenmaat päättävät omista budjeteistaan yhteisten sääntöjen puitteissa. Alue- ja koheesiopolitiikalla rahoitetaan hankkeita, joilla pyritään kaventamaan alueellisia eroja.',
        ['talous- ja rahaliitto', 'EKP', 'euroalue', 'EU:n budjetti', 'koheesiopolitiikka']),
      existing('suomen-eu-kanta', 'Luku 13'),
      newTopic('pohjoismaat-ja-baltia', 'Suomi, Pohjoismaat ja Baltia', 'Luvut 13–14',
        'Pohjoismaisessa yhteistyössä pyritään helpottamaan rajat ylittävää arkea ja ratkotaan yhteisiä kysymyksiä. Suomi toimii Pohjoismaiden ja Baltian kanssa myös EU:ssa ja muissa alueellisissa verkostoissa esimerkiksi talouden, energian ja turvallisuuden alalla.',
        ['Pohjoismaiden neuvosto', 'Pohjoismaiden ministerineuvosto', 'Baltia', 'Itämeren alue']),
      existing('turvallisuusyhteistyo', 'Luku 15', {
        title: 'Kokonaisturvallisuus ja muuttuvat uhat',
        description: 'Kokonaisturvallisuus kattaa esimerkiksi huoltovarmuuden, kriittiset palvelut ja väestön toimintakyvyn. Viranomaiset, yritykset, järjestöt ja kansalaiset varautuvat yhdessä. Kyberhäiriö, pandemian kaltainen kriisi tai katkos toimitusketjussa voi koskea useita yhteiskunnan toimintoja.',
        concepts: ['kokonaisturvallisuus', 'huoltovarmuus', 'varautuminen', 'kyberturvallisuus', 'hybridivaikuttaminen']
      }),
      newTopic('suomi-eu-turvallisuuspolitiikka', 'Suomen ja EU:n turvallisuuspolitiikka', 'Luvut 16–17',
        'Suomi ylläpitää kansallista puolustusta ja osallistuu kansainväliseen turvallisuusyhteistyöhön. Naton yhteinen puolustus ja EU:n ulko-, turvallisuus- ja puolustuspolitiikka muodostavat eri yhteistyökehykset. Vertaa niiden tavoitteita ja käytettävissä olevia keinoja.',
        ['Nato', 'yhteinen puolustus', 'EU:n turvallisuus- ja puolustuspolitiikka', 'kriisinhallinta']),
      newTopic('kansainvalinen-yhteistyo', 'EU ja kansainvälisen yhteistyön toimijat', 'Luvut 3 ja 18',
        'EU vaikuttaa maailmalla esimerkiksi kauppasopimuksilla, pakotteilla ja kehitysyhteistyöllä. YK:n, kansainvälisten järjestöjen ja kansalaisjärjestöjen keinot sekä toimivalta eroavat toisistaan. Tarkastele, milloin yhteistyö tuottaa tuloksia ja miksi se voi myös jumiutua.',
        ['YK', 'monenkeskinen yhteistyö', 'pakotteet', 'kehitysyhteistyö', 'kauppapolitiikka']),
      newTopic('globaalit-ilmasto-ja-vaestohaasteet', 'Ilmasto, luontokato ja muuttoliike', 'Luvut 19–20',
        'Ilmastonmuutos, luontokato ja väestömuutokset ylittävät valtioiden rajat. Vertaa EU:n, valtioiden ja kansainvälisten sopimusten keinoja päästöjen vähentämisessä ja luonnon suojelussa. Erota muuttoliikkeen syissä esimerkiksi työ, perhe, sota ja ympäristömuutos.',
        ['kestävä tulevaisuus', 'ilmastonmuutos', 'luontokato', 'väestönkasvu', 'muuttoliike', 'pakolaisuus'])
    ],
    YH04: [
      newTopic('oikeusjarjestys-oikeuslahteet', 'Oikeusjärjestys, oikeuslähteet ja tuomioistuimet', 'Luvut 1 ja 3–4',
        'Suomen oikeusjärjestykseen vaikuttavat kansalliset lait, EU-oikeus ja kansainväliset velvoitteet. Oikeustapauksessa täsmennetään ensin kysymys, etsitään sovellettava voimassa oleva sääntö ja perustellaan sen soveltaminen tosiseikkoihin. Tuomioistuimet käyttävät tuomiovaltaa riippumattomasti.',
        ['julkis- ja yksityisoikeus', 'säädöshierarkia', 'oikeuslähde', 'oikeuskäytäntö', 'tuomioistuinlaitos'],
        ['Finlex · Ajantasainen lainsäädäntö', 'https://www.finlex.fi/fi/lainsaadanto']),
      newTopic('sopimus-ja-oikeustoimet', 'Sopimukset, valtuutus ja oikeustoimikelpoisuus', 'Luku 2',
        'Sopimus luo osapuolille oikeuksia ja velvollisuuksia. Arvioi, onko sopimus syntynyt, ketä se sitoo ja onko jokin ehto pätemätön tai kohtuuton. Valtuutettu voi toimia toisen puolesta valtuutuksen rajoissa. Alaikäisen oikeus tehdä sopimuksia riippuu tilanteesta.',
        ['oikeuskelpoisuus', 'oikeustoimikelpoisuus', 'valtuutus', 'vajaavaltaisuus', 'sopimuksen sitovuus'],
        ['Finlex · Oikeustoimilaki', 'https://www.finlex.fi/fi/lainsaadanto/1929/228']),
      newTopic('yksilon-oikeudet-ja-tietosuoja', 'Perus- ja ihmisoikeudet sekä tietosuoja', 'Luvut 4–5',
        'Perusoikeudet suojaavat esimerkiksi yhdenvertaisuutta, sananvapautta ja yksityiselämää. Ihmisoikeudet velvoittavat valtioita kansainvälisten sopimusten kautta. Henkilötietojen käsittelyssä tarvitaan lainmukainen peruste, ja tietoja saa käyttää määriteltyyn tarkoitukseen.',
        ['perusoikeus', 'ihmisoikeussopimus', 'yksityiselämän suoja', 'syrjintä', 'henkilötieto', 'tietosuoja'],
        ['Finlex · Suomen perustuslaki, 2 luku', 'https://www.finlex.fi/fi/lainsaadanto/1999/731']),
      newTopic('omistus-tekijanoikeus-vahinko', 'Omistus, tekijänoikeus ja vahingonkorvaus', 'Luku 6',
        'Kappaleen omistaminen ei itsessään siirrä tekijänoikeutta teokseen. Tekijänoikeudessa arvioidaan esimerkiksi, kuka saa julkaista tai kopioida teoksen. Vahingonkorvauksessa selvitetään, syntyikö korvattava vahinko ja millä perusteella joku vastaa siitä.',
        ['omistusoikeus', 'tekijänoikeus', 'sitaattioikeus', 'tuottamus', 'syy-yhteys', 'vahingonkorvaus']),
      newTopic('perheoikeus', 'Parisuhde, lapsen asema ja huolto', 'Luvut 7–8',
        'Avioliitolla ja avoliitolla on erilaisia oikeusvaikutuksia. Avioliiton päättyessä omaisuussuhteisiin vaikuttavat avio-oikeus ja mahdollinen avioehto. Lapsen huoltoa, asumista, tapaamista ja elatusta arvioidaan lapsen edun kannalta.',
        ['avioliitto ja avoliitto', 'avio-oikeus', 'avioehto', 'ositus', 'lapsen etu', 'elatus']),
      existing('periminen', 'Luku 9', {
        description: 'Perimysjärjestys määrää, kuka lähtökohtaisesti perii. Kuolinpesän varat, velat ja osakkaat selvitetään perunkirjoituksessa. Testamentilla voi määrätä omaisuuden jakamisesta, mutta rintaperillinen voi vaatia lakiosaansa. Myös lesken asema on arvioitava.',
        concepts: ['kuolinpesä', 'perunkirjoitus', 'perimysjärjestys', 'testamentti', 'lakiosa', 'leski']
      }),
      existing('tyoehdot', 'Luvut 10–12', {
        title: 'Työsuhde, työehdot ja työsuhteen päättyminen',
        description: 'Työsopimus, laki ja sovellettava työehtosopimus määrittävät työntekijän ja työnantajan oikeuksia ja velvollisuuksia. Arvioi myös työaikaa, lomia ja yksityisyyttä. Työsopimuksen irtisanominen ja purkaminen eroavat toisistaan perusteiden ja päättymisajankohdan osalta.',
        concepts: ['työsopimus', 'työehtosopimus', 'yleissitovuus', 'vuosiloma', 'irtisanominen', 'purkaminen'],
        sourceName: 'Finlex · Työsopimuslaki'
      }),
      existing('kuluttaja', 'Luvut 13–14', {
        title: 'Kuluttajansuoja, verkko-ostokset ja virhevastuu',
        description: 'Kuluttajankaupassa myyjä vastaa tavaran virheestä. Ensisijaisia oikaisukeinoja ovat yleensä korjaus ja vaihto. Etämyynnin peruuttamisoikeus ja virheeseen perustuvat vaatimukset on hyvä erottaa: niillä on eri perusteet ja mahdolliset poikkeukset.',
        concepts: ['kuluttajankauppa', 'etämyynti', 'peruuttamisoikeus', 'virhevastuu', 'reklamaatio']
      }),
      newTopic('velka-ja-vakuudet', 'Velka, takaus, pantti ja perintä', 'Luku 15',
        'Velallinen vastaa sovitusta takaisinmaksusta ja korosta. Takaaja voi joutua maksamaan toisen velkaa, kun taas pantti on velan vakuudeksi annettu kohde. Maksuongelmissa erottele vapaaehtoinen perintä, ulosotto ja mahdollinen velkajärjestely.',
        ['velkakirja', 'kulutusluotto', 'takaus', 'pantti', 'ulosotto', 'velkajärjestely']),
      newTopic('asumisen-oikeus', 'Vuokra-asuminen, asunnon kauppa ja taloyhtiö', 'Luvut 16–18',
        'Vuokrasuhteessa arvioidaan sopimusehtoja, vakuutta ja päättymistapaa. Asunnon kaupassa on tärkeää erottaa asunto-osakkeen ja kiinteistön kauppa. Taloyhtiössä yhtiön ja osakkaan kunnossapitovastuu määräytyy lain ja yhtiöjärjestyksen mukaan.',
        ['vuokrasopimus', 'vuokravakuus', 'asunto-osake', 'kiinteistökauppa', 'taloyhtiö', 'kunnossapitovastuu']),
      newTopic('rikos-ja-rangaistus', 'Rikosoikeudellinen vastuu ja seuraamukset', 'Luvut 19 ja 21',
        'Rangaistusvastuuta arvioidaan rikoksen tunnusmerkistön, teon tahallisuuden tai tuottamuksen sekä mahdollisten vastuuvapausperusteiden kautta. Rangaistuksen valinnassa ja määrässä vaikuttavat muun muassa teon vakavuus ja lain mukaiset mittaamisperusteet.',
        ['tunnusmerkistö', 'tahallisuus', 'tuottamus', 'hätävarjelu', 'sakkorangaistus', 'vankeus'],
        ['Finlex · Rikoslaki', 'https://www.finlex.fi/fi/lainsaadanto/1889/39-001']),
      existing('rikosprosessi', 'Luku 20'),
      newTopic('riita-asiat-oikeudessa', 'Riita-asiat, sovinto ja oikeusapu', 'Luvut 20 ja 22',
        'Riita-asiassa asianosaiset riitelevät esimerkiksi sopimuksesta tai korvauksesta. Käsittely voi alkaa haastehakemuksesta ja päättyä sovintoon tai tuomioon. Oikeusapu ja kuluriski vaikuttavat mahdollisuuteen käyttää oikeussuojaa.',
        ['haastehakemus', 'kanteen nostaminen', 'valmistelu', 'sovittelu', 'oikeudenkäyntikulut', 'oikeusapu']),
      existing('hallinto', 'Luku 23', {
        description: 'Viranomaisen on käsiteltävä asia puolueettomasti, selvitettävä sen perusteet ja yleensä kuultava asianosaista ennen ratkaisua. Perusteluista voi tarkistaa, mihin selvitykseen ja sääntöön päätös perustuu. Oikaisu ja valitus ovat eri muutoksenhakukeinoja.',
        concepts: ['esteellisyys', 'kuuleminen', 'perusteluvelvollisuus', 'oikaisuvaatimus', 'hallintovalitus'],
        sourceName: 'Finlex · Hallintolaki'
      }),
      newTopic('yhdistysoikeus', 'Yhdistykset ja niiden päätöksenteko', 'Luku 24',
        'Yhdistyksen säännöt ja yhdistyslaki ohjaavat jäsenyyttä, päätöksentekoa ja vastuuta. Rekisteröity yhdistys voi tehdä sitoumuksia omissa nimissään. Jäsenten kokous ja hallitus hoitavat eri tehtäviä.',
        ['yhdistymisvapaus', 'rekisteröity yhdistys', 'yhdistyksen säännöt', 'hallituksen vastuu'],
        ['Finlex · Yhdistyslaki', 'https://www.finlex.fi/fi/lainsaadanto/1989/503']),
      newTopic('ymparistooikeus', 'Ympäristöoikeus, kaavoitus ja osallistuminen', 'Luku 25',
        'Ympäristöä suojellaan esimerkiksi säännöillä, luvilla ja kaavoituksella. Jokaisenoikeudet sallivat luonnossa liikkumisen tietyin rajoituksin. Esimerkiksi kaavoituksessa arvioidaan ympäristövaikutuksia ja annetaan osallisille mahdollisuus vaikuttaa.',
        ['ympäristölupa', 'kaavoitus', 'jokaisenoikeudet', 'ympäristövaikutus', 'osallistumisoikeus'])
    ],
    KERTAUS: [
      newTopic('yo-kokeen-vastaustekniikka', 'Yo-kokeen tehtävätyypit ja vastaustekniikka', 'Johdanto · Yhteiskuntaopin koe ja siinä menestyminen',
        'Rajaa vastaus tehtävän käskyverbin ja pisteytyksen mukaan. Erota aineistohavainto, oma tulkinta ja johtopäätös. Tarkista vanhassa yo-tehtävässä juuri kyseisen tehtävän lopulliset arviointiperusteet ja vertaa, mitä oma perustelusi osoittaa.',
        ['käskyverbi', 'aineistotulkinta', 'argumentointi', 'hyvän vastauksen piirteet', 'ajankäyttö'],
        ['Ylioppilastutkintolautakunta · Hyvän vastauksen piirteet', examRubrics]),
      {
        ...newTopic('kertaus-yh01', 'Yhteiskunta, hyvinvointi ja vaikuttaminen', 'YH1-jakso · Luvut 1–6',
          'Yhdistä väestömuutos palvelutarpeisiin ja päätöksentekoon: kuka päättää, ketä kuullaan ja miten oikeudet turvataan? Vertaa kunnan, eduskunnan ja kansalaisyhteiskunnan rooleja samassa kysymyksessä.',
          ['demokratia', 'oikeusvaltio', 'hyvinvointivaltio', 'väestörakenne', 'kansalaisvaikuttaminen']),
        studyCourse: 'YH01'
      },
      {
        ...newTopic('kertaus-yh02', 'Talouden mekanismit ja talouspolitiikka', 'YH2-jakso · Luvut 1–6',
          'Yhdistä markkinat, julkinen talous, rahoitus ja talouspolitiikka samaan perusteluketjuun. Esimerkiksi korkomuutos voi vaikuttaa kotitalouksien kulutukseen, yritysten investointeihin ja työllisyyteen. Kerro, millä ehdoilla vaikutus toteutuu.',
          ['kansantalouden kiertokulku', 'markkinat', 'suhdanne', 'raha- ja finanssipolitiikka', 'tuottavuus']),
        studyCourse: 'YH02'
      },
      {
        ...newTopic('kertaus-yh03', 'Euroopan unioni ja Suomen asema maailmassa', 'YH3-jakso · Luvut 1–7',
          'Selitä esimerkiksi, miten EU:n yhteinen päätös syntyy, miten Suomi voi vaikuttaa siihen ja mitä päätös merkitsee kansalaiselle. Liitä EU:n toimintaan myös globaalin kaupan, turvallisuuden, ilmaston ja muuttoliikkeen näkökulmat.',
          ['globalisaatio', 'EU-kansalaisuus', 'sisämarkkinat', 'EU:n päätöksenteko', 'turvallisuuspolitiikka']),
        studyCourse: 'YH03'
      },
      {
        ...newTopic('kertaus-yh04', 'Arjen oikeudet ja oikeustapauksen ratkaiseminen', 'YH4-jakso · Luvut 1–8',
          'Tunnista oikeustapauksesta olennainen kysymys ja osapuolet. Etsi sovellettava sääntö, yhdistä se tapauksen tosiseikkoihin ja perustele lopputulos. Kertaa tällä tavalla esimerkiksi sopimukset, perhe, työ, kuluttajansuoja ja asuminen. Erota myös rikosasia ja riita-asia sekä hyvän hallinnon ja ympäristöoikeuden kysymykset.',
          ['oikeuslähde', 'sopimus', 'vastuu', 'oikeusturva', 'muutoksenhaku']),
        studyCourse: 'YH04'
      },
      existing('vero-ja-valta', 'YH1- ja YH2-jaksot'),
      existing('rajat-ylittava-kauppa', 'YH3- ja YH4-jaksot'),
      existing('kauppapolitiikka', 'YH2- ja YH3-jaksot')
    ]
  };

  function withCourseTopics(course) {
    const planned = topics[course.id];
    if (!planned) return course;
    const originals = new Map(course.topics.map(topic => [topic.id, topic]));
    const module = course.id === 'KERTAUS' ? 'YH1–YH4' : course.id.replace('0', '');
    const completed = planned.map(({source, ...topic}) => {
      const current = originals.get(topic.id);
      if (current) {
        originals.delete(topic.id);
        return {...current, ...topic};
      }
      const [sourceName, sourceUrl] = source || ['Opetushallitus · ' + module + ', keskeiset sisällöt', curriculumUrl];
      return {...topic, sourceName, sourceUrl};
    });
    const baseNote = 'Aihejako perustuu Forum-digikirjan sisällysluetteloon ja voimassa oleviin lukion opetussuunnitelman perusteisiin. Lukujen viitteet auttavat löytämään aiheen kirjasta.';
    const reviewNote = 'Kertauskurssi seuraa Forum-kertauskirjan YH1–YH4-jaksoja ja yo-kokeen vastaustaitoja. Se kokoaa valtakunnallisten moduulien sisällöt yhteen.';
    return {
      ...course,
      topics: [...completed, ...originals.values()],
      bookNote: course.id === 'KERTAUS' ? reviewNote : baseNote,
      curriculumUrl
    };
  }

  window.YHCurriculum = {withCourseTopics};
})();
