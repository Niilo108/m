(() => {
  const topics = {
    oikeusvaltio: {
      id: 'oikeusvaltio', title: 'Oikeusvaltio ja perusoikeudet',
      description: 'Viranomainen tarvitsee laista perusteen vallankäytölleen. Yksilön oikeusturva näkyy esimerkiksi siinä, että hän saa asiansa käsitellyksi asianmukaisesti ja voi saattaa oikeuksiaan koskevan päätöksen riippumattomaan arviointiin.',
      concepts: ['oikeusvaltio', 'perusoikeus', 'oikeusturva', 'yhdenvertaisuus'],
      sourceName: 'Finlex · Suomen perustuslaki, 2, 6, 21 ja 22 §', sourceUrl: 'https://www.finlex.fi/fi/lainsaadanto/1999/731'
    },
    parlamentti: {
      id: 'parlamentti', title: 'Eduskunta ja hallitus',
      description: 'Hallitus tekee eduskunnalle esityksen valtion talousarviosta. Valtiovarainvaliokunta valmistelee eduskunnan ratkaisua, ja kansanedustajat päättävät määrärahoista täysistunnossa. Hallituksen on säilytettävä eduskunnan luottamus.',
      concepts: ['parlamentarismi', 'oppositio', 'valiokunta', 'budjettivalta'],
      sourceName: 'Eduskunta · Valtiovarainvaliokunta', sourceUrl: 'https://www.eduskunta.fi/fi/kansanedustajat-ja-toimielimet/valiokunnat/valtiovarainvaliokunta'
    },
    paikallisdemokratia: {
      id: 'paikallisdemokratia', title: 'Osallistuminen omassa kunnassa',
      description: 'Valtuusto vastaa kunnan toiminnasta ja taloudesta. Asukas voi tuoda tietoa päätöksen valmisteluun kuntalaisaloitteella, kuulemisessa tai nuorisovaltuuston kautta. Osallistumiskanavan merkitys riippuu myös siitä, milloin ja keitä kuullaan.',
      concepts: ['itsehallinto', 'edustuksellinen demokratia', 'kuntalaisaloite', 'nuorisovaltuusto'],
      sourceName: 'Finlex · Kuntalaki, 14 ja 22–26 §', sourceUrl: 'https://www.finlex.fi/fi/lainsaadanto/2015/410'
    },
    vaalitapa: {
      id: 'vaalitapa', title: 'Vaalit ja poliittinen edustus',
      description: 'Kuntavaaleissa ääni vaikuttaa ehdokkaan henkilökohtaiseen sijoitukseen ja hänen ryhmänsä paikkamäärään. Suhteellisessa vaalissa paikat jaetaan vertauslukujen avulla. Sama henkilökohtainen äänimäärä voi siksi tuottaa eri ryhmissä eri tuloksen.',
      concepts: ['äänioikeus', 'suhteellinen vaalitapa', 'vertausluku', 'edustavuus'],
      sourceName: 'Kuntaliitto · Miten kuntavaalien tulokset lasketaan?', sourceUrl: 'https://www.kuntaliitto.fi/ukk/miten-kuntavaalien-tulokset-lasketaan'
    },
    vaestorakenne: {
      id: 'vaestorakenne', title: 'Väestö ja hyvinvointivaltio',
      description: 'Ikärakenne vaikuttaa siihen, millaisia palveluja asukkaat tarvitsevat. Väestöllinen huoltosuhde suhteuttaa lasten ja 65 vuotta täyttäneiden määrän työikäisiin. Taloudellista kantokykyä arvioitaessa tarvitaan lisäksi tietoa esimerkiksi työllisyydestä ja tuottavuudesta.',
      concepts: ['väestöllinen huoltosuhde', 'työllisyysaste', 'veropohja', 'hyvinvointivaltio'],
      sourceName: 'Tilastokeskus · Väestöllinen huoltosuhde', sourceUrl: 'https://stat.fi/meta/kas/vaestollinen_hu.html'
    },
    hallinto: {
      id: 'hallinto', title: 'Hyvä hallinto ja oikeusturva',
      description: 'Päätöksentekijän täytyy arvioida asia puolueettomasti, selvittää ratkaisun perusteet ja toimia toimivaltansa rajoissa. Perusteluista asianosainen voi tarkistaa, mihin selvitykseen ja sääntöön päätös perustuu.',
      concepts: ['esteellisyys', 'puolueettomuus', 'asianosainen', 'suhteellisuusperiaate'],
      sourceName: 'Finlex · Hallintolaki, 6, 27–31 ja 45 §', sourceUrl: 'https://www.finlex.fi/fi/lainsaadanto/2003/434'
    },
    kuluttaja: {
      id: 'kuluttaja', title: 'Kuluttajan ja myyjän vastuut',
      description: 'Kun elinkeinonharjoittajalta ostetussa tavarassa on virhe, kuluttaja voi vaatia myyjältä oikaisua. Tavallisesti ensisijaiset tavat ovat korjaus ja vaihto. Virheen merkitys ja oikaisun onnistuminen vaikuttavat siihen, tulevatko hinnanalennus tai kaupan purku kyseeseen.',
      concepts: ['kuluttajankauppa', 'virhevastuu', 'reklamaatio', 'hinnanalennus'],
      sourceName: 'Kilpailu- ja kuluttajavirasto · Virheen seuraamukset', sourceUrl: 'https://www.kkv.fi/kuluttaja-asiat/tavarat/virheen-seuraamukset/'
    },
    tyoehdot: {
      id: 'tyoehdot', title: 'Työsopimus ja työn ehdot',
      description: 'Työsopimuksen voi tehdä myös suullisesti. Kirjattu ehto helpottaa myöhempää näyttöä esimerkiksi sovitusta palkasta. Työnantajan tiedonantovelvollisuus ja sovellettavan työehtosopimuksen vähimmäisehdot vaikuttavat osapuolten asemaan.',
      concepts: ['työsopimus', 'työehtosopimus', 'yleissitovuus', 'näyttö'],
      sourceName: 'Finlex · Työsopimuslaki, 1 luvun 3 § ja 2 luvun 4 ja 7 §', sourceUrl: 'https://www.finlex.fi/fi/lainsaadanto/2001/55'
    },
    rikosprosessi: {
      id: 'rikosprosessi', title: 'Rikosasian käsittely',
      description: 'Poliisi selvittää epäiltyä tekoa ja syyttäjä arvioi syytteen nostamista. Tuomioistuin ratkaisee syytteen sille esitetyn näytön perusteella. Syytetyllä on oikeus puolustautua, ja vahinkoa kärsinyt voi esittää korvausvaatimuksen.',
      concepts: ['esitutkinta', 'syyteharkinta', 'asianomistaja', 'syyttömyysolettama'],
      sourceName: 'Tuomioistuinlaitos · Rikosasiat', sourceUrl: 'https://www.tuomioistuimet.fi/asiat/rikosasiat/'
    },
    periminen: {
      id: 'periminen', title: 'Perimys ja testamentti',
      description: 'Perimysjärjestys määrää, kenelle omaisuus kuuluu lain nojalla. Testamentilla voi ohjata omaisuuden jakoa. Rintaperillinen voi vaatia lakiosaansa, joka on puolet hänen lakimääräisestä perintöosastaan.',
      concepts: ['rintaperillinen', 'lakiosa', 'testamentti', 'jäämistö'],
      sourceName: 'Finlex · Perintökaari, 2, 7 ja 10 luku', sourceUrl: 'https://www.finlex.fi/fi/lainsaadanto/1965/40'
    }
  };

  const courses = [
    {
      id: 'YH01', title: 'Suomalainen yhteiskunta',
      book: 'https://oppiminen.otava.fi/oppilaat-opiskelijat/',
      bookNote: 'Forum Yhteiskuntaoppi 1 vaatii kirjautumisen. Sisällysluettelo ja luvun 4 Suomi on oikeusvaltio opetusteksti jäivät tarkistamatta. Aihekuvaukset perustuvat kunkin aiheen yhteydessä mainittuun julkiseen lähteeseen.',
      topics: ['oikeusvaltio', 'parlamentti', 'paikallisdemokratia', 'vaalitapa', 'vaestorakenne'].map(id => topics[id])
    },
    {
      id: 'YH04', title: 'Lakitieto',
      book: 'https://oppiminen.otava.fi/oppilaat-opiskelijat/',
      bookNote: 'Otavan digikirja vaatii kirjautumisen. Sisällysluettelo ja lukujen opetustekstit jäivät tarkistamatta. Aihekuvauksissa on käytetty Finlexiä sekä kuluttaja- ja oikeusviranomaisten aineistoja.',
      topics: ['hallinto', 'kuluttaja', 'tyoehdot', 'rikosprosessi', 'periminen'].map(id => topics[id])
    }
  ];

  const tasks = [
    {
      id: 'oikeusturva-paatos', courses: ['YH01', 'YH04'], topic: 'oikeusvaltio', type: 'Kappaleharjoitus', minutes: 10,
      title: 'Mitä perustelut merkitsevät hakijalle?',
      prompt: 'Kunnan päätöksessä lukee vain ”avustusta ei myönnetä”. Kirjoita yksi kappale siitä, miten päätöksen perusteleminen vahvistaisi hakijan oikeusturvaa.',
      verb: 'Perustele', guide: 'Yhdistä perusteluista saatava tieto konkreettiseen tekoon, jonka hakija voisi tämän tiedon avulla tehdä.',
      questions: ['Mitä päätöksen perusteluista pitäisi voida selvittää?', 'Miten hakija voisi huomata virheen omassa asiassaan?', 'Mikä virke yhdistää esimerkin oikeusturvan käsitteeseen?']
    },
    {
      id: 'enemmiston-rajat', courses: ['YH01'], topic: 'oikeusvaltio', type: 'Essee', minutes: 45,
      title: 'Missä enemmistön vallan rajat kulkevat?',
      prompt: 'Pohdi, miksi enemmistöpäätös tarvitsee rinnalleen perusoikeuksia ja vallankäytön valvontaa. Havainnollista kahdella esimerkillä ja käsittele yhtä perusteltua vastanäkökohtaa.',
      verb: 'Pohdi', guide: 'Punnitse enemmistön päätösvallan arvoa suhteessa vähemmistöjen ja yksilön oikeuksiin. Päätä vastaus omaan perusteltuun arvioosi.',
      questions: ['Mitä hyötyä enemmistöpäätöksistä on?', 'Miten nimeämäsi oikeus rajoittaa päätöksentekoa esimerkissäsi?', 'Milloin vastanäkökohtasi muuttaa johtopäätöstä?']
    },
    {
      id: 'budjettivalta', courses: ['YH01', 'YH02'], topic: 'parlamentti', type: 'Essee', minutes: 40,
      title: 'Kenen käsissä on valtion budjetti?',
      prompt: 'Hallitus ehdottaa opetuksen määrärahan lisäämistä velkarahalla. Erittele hallituksen ja eduskunnan tehtäviä päätöksessä. Arvioi, miksi kaksi samaan talousennusteeseen perehtynyttä kansanedustajaa voi päätyä eri ratkaisuun.',
      verb: 'Erittele ja arvioi', guide: 'Jäljitä ehdotuksen matka päätökseksi. Muodosta sen jälkeen kummallekin kannalle taloudellinen ja poliittinen perustelu.',
      questions: ['Kuka tekee ehdotuksen, kuka käsittelee ja kuka päättää?', 'Miten koulutuksen hyödyn aikajänne vaikuttaa arvioon?', 'Mikä perusteltu arvovalinta erottaa kansanedustajien kannat?']
    },
    {
      id: 'luottamus', courses: ['YH01'], topic: 'parlamentti', type: 'Käsitekertaus', minutes: 8,
      title: 'Parlamentarismi omin sanoin',
      prompt: 'Selitä parlamentarismi kahdella tai kolmella virkkeellä. Kuvaa sen jälkeen, mitä eduskunnan hallitukselle antama epäluottamus merkitsee.',
      verb: 'Selitä', guide: 'Nimeä vallankäyttäjät ja heidän suhteensa. Sido käsite seuraukseen, jonka voi havaita.',
      questions: ['Kenen luottamusta hallitus tarvitsee?', 'Miten hallituksen asema muuttuu epäluottamuksen seurauksena?']
    },
    {
      id: 'lukiolaisen-aloite', courses: ['YH01'], topic: 'paikallisdemokratia', type: 'Essee', minutes: 35,
      title: 'Nuori vaikuttajana ennen äänestysikää',
      prompt: 'Kunta harkitsee nuorisotilan ilta-aukiolon lyhentämistä. Vertaile kuntalaisaloitetta, nuorisovaltuustoa ja suoraa yhteydenottoa päättäjään 16-vuotiaan vaikuttamiskeinoina. Perustele keinojen yhdistelmä, jota itse käyttäisit.',
      verb: 'Vertaile', guide: 'Käytä kaikille keinoille samoja vertailuperusteita, esimerkiksi ajoitusta, edustavuutta ja yhteyttä päätöksentekijöihin.',
      questions: ['Kuka saa nuoren viestin kunkin keinon kautta?', 'Miten asian valmisteluvaihe vaikuttaa keinon tehoon?', 'Miksi valitsemasi keinot täydentävät toisiaan?']
    },
    {
      id: 'osallistuminen-vaittama', courses: ['YH01'], topic: 'paikallisdemokratia', type: 'Väite', minutes: 10,
      title: 'Kuuleeko verkkokysely kaikkia?',
      prompt: 'Arvioi väitettä ”Avoin verkkokysely kertoo kunnalle asukkaiden yhteisen mielipiteen.” Esitä väitteelle perustelu, yksi rajoitus ja tapa parantaa kuulemista.',
      verb: 'Arvioi', guide: 'Kytke jokainen perustelu siihen, ketkä osallistuvat ja keiden näkemykset voivat jäädä kuulematta.',
      questions: ['Kenen osallistumista verkkokysely helpottaa?', 'Miten vastaajien valikoituminen voi vaikuttaa tulokseen?', 'Miten ehdotuksesi tavoittaa puuttuvan ryhmän?']
    },
    {
      id: 'vertausluku', courses: ['YH01'], topic: 'vaalitapa', type: 'Monivalinta', minutes: 5,
      title: 'Kuka saa viimeisen paikan?',
      prompt: 'Kahden paikan kuvitteellisessa vaalissa A-lista saa 120 ääntä ja B-lista 90 ääntä. Kumpikin asettaa kaksi ehdokasta. Listat eivät ole vaaliliitossa. Mikä on paikkajako d’Hondtin menetelmällä?',
      options: ['A saa molemmat paikat.', 'Kumpikin lista saa yhden paikan.', 'B saa molemmat paikat.'], correct: 1,
      explanation: 'A:n vertausluvut ovat 120 ja 60, B:n 90 ja 45. Kaksi suurinta lukua ovat 120 ja 90, joten kummankin listan eniten henkilökohtaisia ääniä saanut ehdokas valitaan.',
      verb: 'Laske', guide: 'Jaa listan äänimäärä ehdokkaiden sijoituksilla 1 ja 2. Poimi kaikkien ehdokkaiden joukosta kaksi suurinta vertauslukua.',
      questions: ['Miksi listan toiselle ehdokkaalle tulee pienempi vertausluku?', 'Mitkä kaksi vertauslukua ratkaisevat paikkajaon?']
    },
    {
      id: 'edustavuus-essee', courses: ['YH01'], topic: 'vaalitapa', type: 'Essee', minutes: 35,
      title: 'Ääniosuus ja poliittinen edustus',
      prompt: 'Pohdi, miten suhteellinen vaalitapa tukee puolueiden edustavuutta ja miksi ääniosuus ja paikkojen osuus voivat erota. Tarkastele myös pienen vaalipiirin ehdokkaan näkökulmaa.',
      verb: 'Pohdi', guide: 'Aloita suhteellisuuden tavoitteesta. Osoita pienellä lukuesimerkillä, miksi viimeinen paikka voi vaikuttaa paljon pienen ryhmän asemaan.',
      questions: ['Mikä yhteys ryhmän äänimäärällä on sen saamiin paikkoihin?', 'Miten jaossa olevien paikkojen vähäinen määrä muuttaa tilannetta?', 'Mitä esimerkkisi perusteella voi päätellä edustavuudesta?']
    },
    {
      id: 'huoltosuhde', courses: ['YH01', 'YH02'], topic: 'vaestorakenne', type: 'Aineistotehtävä', minutes: 15,
      title: 'Kahden kunnan huoltosuhde',
      material: 'Harjoitusta varten laaditut väestötiedot samalta vuodelta.\nKoivula: alle 15-vuotiaita 1 500, 15–64-vuotiaita 6 000, vähintään 65-vuotiaita 2 100.\nLehmusla: alle 15-vuotiaita 1 200, 15–64-vuotiaita 5 000, vähintään 65-vuotiaita 2 800.',
      prompt: 'Laske molemmille kunnille väestöllinen huoltosuhde sataa työikäistä kohti. Vertaa tuloksia ja arvioi yhden lisätiedon avulla, mitä ero voisi merkitä kuntien taloudelle.',
      verb: 'Laske ja tulkitse', guide: 'Laske nuorimpien ja vanhimpien ryhmien summa, jaa työikäisten määrällä ja kerro sadalla. Tulkinnassa erittele havainto ja sen mahdollinen selitys.',
      questions: ['Saatko Koivulalle luvun 60 ja Lehmuslalle luvun 80?', 'Mitä suurempi luku kertoo ikärakenteesta?', 'Miksi tarvitset esimerkiksi työllisyysastetta talousvaikutuksen arviointiin?']
    },
    {
      id: 'palvelut-ika', courses: ['YH01', 'YH02'], topic: 'vaestorakenne', type: 'Kappaleharjoitus', minutes: 10,
      title: 'Ikärakenteesta palvelutarpeeseen',
      prompt: 'Kuvitteellisella alueella yli 80-vuotiaiden määrä kasvaa. Kirjoita perustelukappale yhdestä mahdollisesta muutoksesta palvelutarpeeseen. Nimeä lopuksi tekijä, joka voisi pienentää ennakoimaasi vaikutusta.',
      verb: 'Perustele', guide: 'Yhdistä muutos välivaiheen kautta konkreettiseen palveluun. Rajaa päätelmää esimerkiksi asukkaiden toimintakyvyllä.',
      questions: ['Mikä välivaihe yhdistää väestön muutoksen palvelutarpeeseen?', 'Millä ehdolla ennakoimasi vaikutus jäisi pienemmäksi?']
    },
    {
      id: 'jaavi-avustus', courses: ['YH04', 'YH01'], topic: 'hallinto', type: 'Oikeustapaus', minutes: 18,
      title: 'Avustushakemus omalta yhdistykseltä',
      prompt: 'Kunnan viranhaltija valmistelee avustuspäätöstä yhdistyksestä, jonka hallitukseen hän kuuluu. Hän perustelee osallistumistaan sillä, että tuntee yhdistyksen kulut hyvin. Arvioi menettelyä hallintolain 27–28 §:n nojalla ja esitä perusteltu ratkaisu.',
      verb: 'Sovella', guide: 'Tunnista henkilön roolit sekä se, kenen asiaa käsitellään. Osoita, mikä tapauksen tieto ratkaisee esteellisyyden ja miten asian käsittely jatkuu.',
      questions: ['Miten hallituksen jäsenyys liittyy hakijaan?', 'Miksi asiantuntemus ei yksinään ratkaise osallistumisoikeutta?', 'Kuka voi valmistella asian esteellisen henkilön sijasta?']
    },
    {
      id: 'harkinta-essee', courses: ['YH04'], topic: 'hallinto', type: 'Essee', minutes: 40,
      title: 'Harkintavalta ja hakijan oikeusturva',
      prompt: 'Pohdi, miksi viranomaisella voi olla harkintavaltaa harkinnanvaraisen avustuksen jakamisessa. Arvioi kahden hallinnon oikeusperiaatteen avulla, miten harkintavallan väärinkäyttöä voidaan ehkäistä.',
      verb: 'Pohdi ja arvioi', guide: 'Kuvaa tilanne, jossa harkinnasta on hyötyä. Näytä kummankin periaatteen kohdalla, miten päätöksentekijän menettely voisi muuttua.',
      questions: ['Mitä tietoa ratkaisu vaatii yksittäisestä hakemuksesta?', 'Miten nimeämäsi periaatteet rajaavat harkintaa eri tavoin?', 'Mistä hakija voisi päätellä, onko hänen asiansa käsitelty asianmukaisesti?']
    },
    {
      id: 'puhelimen-virhe', courses: ['YH04'], topic: 'kuluttaja', type: 'Oikeustapaus', minutes: 20,
      title: 'Uusi puhelin ei lataudu',
      prompt: 'Liikkeestä ostetun puhelimen latausliitin lakkaa toimimasta kahden viikon normaalikäytön jälkeen. Myyjä toteaa osan valmistusvirheen ja tarjoaa maksutonta korjausta kolmessa päivässä. Ostaja haluaa heti purkaa kaupan. Arvioi vaatimusta ja perustele, mikä uusi tieto voisi muuttaa arviotasi.',
      verb: 'Arvioi', guide: 'Tunnista kaupan osapuolet ja virheen oikaisukeinot. Suhteuta korjauksen onnistuminen ja ostajalle aiheutuva haitta tapaukseen.',
      questions: ['Kuka vastaa ostajalle tavaran virheestä?', 'Miten tarjottu korjaus vaikuttaa purkuvaatimukseen?', 'Mikä muuttuisi, jos sama vika jatkuisi korjauksen jälkeen?']
    },
    {
      id: 'virhevastuu-taloudessa', courses: ['YH04', 'YH02'], topic: 'kuluttaja', type: 'Essee', minutes: 40,
      title: 'Virhevastuu markkinoilla',
      prompt: 'Arvioi kuluttajankaupan virhevastuun merkitystä ostajalle ja yritykselle. Käytä esimerkkinä kodinkonetta, jonka laatua ostaja ei voi täysin arvioida ennen kauppaa.',
      verb: 'Arvioi', guide: 'Yhdistä oikeudellinen vastuu taloudelliseen kannustimeen. Vertaa lyhyen aikavälin kustannusta mahdolliseen pitkän aikavälin hyötyyn.',
      questions: ['Miten tiedon epätasainen jakautuminen vaikuttaa ostajan riskiin?', 'Miksi virhevastuu voisi vaikuttaa yrityksen laadunvalvontaan?', 'Missä tilanteessa virheen oikaisu auttaa molempia osapuolia?']
    },
    {
      id: 'suullinen-tyosopimus', courses: ['YH04'], topic: 'tyoehdot', type: 'Monivalinta', minutes: 5,
      title: 'Onko sovittu työ sitova?',
      prompt: 'Täysi-ikäinen henkilö ja työnantaja sopivat puhelimessa työtehtävistä, työn alkamisesta ja palkasta. Mikä väite kuvaa parhaiten työsopimuksen muotoa?',
      options: ['Työsopimus syntyy vasta sähköisellä allekirjoituksella.', 'Työsopimus tulee sitovaksi vasta ensimmäisen palkanmaksun yhteydessä.', 'Suullinen työsopimus voi sitoa osapuolia, ja kirjallinen vahvistus helpottaa ehtojen näyttämistä.'], correct: 2,
      explanation: 'Työsopimuslain 1 luvun 3 § sallii suullisen, kirjallisen ja sähköisen sopimuksen. Palkanmaksu tai allekirjoitus ei ole suullisen sopimuksen pätevyyden edellytys. Kirjallinen selvitys ehdoista ja sopimuksen syntyminen ovat eri asioita.',
      verb: 'Tunnista', guide: 'Erota sopimuksen pätevyys siitä, millä sen sisältö voidaan myöhemmin osoittaa.',
      questions: ['Mistä asioista osapuolet sopivat?', 'Miten heidän kannattaisi dokumentoida sovitut ehdot?']
    },
    {
      id: 'palkasta-sovittu', courses: ['YH04', 'YH02'], topic: 'tyoehdot', type: 'Oikeustapaus', minutes: 20,
      title: 'Palkkakuitti ja sovittu tuntipalkka',
      prompt: 'Kahvilatyöntekijän allekirjoitetussa työsopimuksessa tuntipalkka on 14 euroa. Palkkakuitin mukaan hänelle on maksettu 12 euroa tunnilta. Työnantaja vetoaa heikkoon myyntiin. Arvioi työntekijän vaatimusta ja erittele, mitä asiakirjoja asian selvittämisessä tarvitaan.',
      verb: 'Arvioi ja erittele', guide: 'Perusta arvio sovittuun ehtoon, toteutuneisiin työtunteihin ja maksettuun palkkaan. Huomioi myös mahdollisen työehtosopimuksen vähimmäispalkka.',
      questions: ['Miten sopimus, työvuorotiedot ja palkkakuitti liittyvät kukin vaatimukseen?', 'Millä perusteella heikko kysyntä voisi tai ei voisi vaikuttaa jo tehdyn työn palkkaan?', 'Miten alan vähimmäisehto voisi vaikuttaa saatavan määrään?']
    },
    {
      id: 'rikosprosessi-jarjestys', courses: ['YH04'], topic: 'rikosprosessi', type: 'Käsitekertaus', minutes: 8,
      title: 'Epäilystä tuomioistuimeen',
      prompt: 'Selitä esitutkinnan, syyteharkinnan ja oikeudenkäynnin tehtävät kuvitteellisessa polkupyörävarkaudessa. Nimeä kunkin vaiheen keskeinen toimija.',
      verb: 'Selitä', guide: 'Kerro vaiheiden järjestys ja kuvaa, mitä kysymystä kussakin vaiheessa selvitetään.',
      questions: ['Kuka hankkii tietoja teosta?', 'Kuka ratkaisee syytteen nostamisen ja kuka ratkaisee syyllisyyden?']
    },
    {
      id: 'kuva-todisteena', courses: ['YH04'], topic: 'rikosprosessi', type: 'Essee', minutes: 40,
      title: 'Epäselvä kuva todisteena',
      prompt: 'Kaupan valvontakuvassa näkyy varkauden hetkellä samanväriseen takkiin pukeutunut henkilö kuin epäillyllä. Kasvot eivät erotu. Pohdi syyttömyysolettaman ja näytön arvioinnin merkitystä epäillyn sekä rikoksen uhrin oikeusturvalle.',
      verb: 'Pohdi', guide: 'Arvioi ensin, mitä kuvasta voi päätellä. Yhdistä sitten todistustaakka, lisänäyttö ja osapuolten mahdollisuus tulla kuulluiksi.',
      questions: ['Mitä kuva kertoo ja mikä jää avoimeksi?', 'Miksi epäillyn ei tarvitse todistaa syyttömyyttään?', 'Miten myös uhrin vaatimukset pääsevät käsiteltäviksi?']
    },
    {
      id: 'lakiosa-tapaus', courses: ['YH04'], topic: 'periminen', type: 'Oikeustapaus', minutes: 20,
      title: 'Testamentti ystävälle',
      prompt: 'Naimattomana kuolleen Ainon velaton jäämistö on 100 000 euroa. Hänellä on kaksi elossa olevaa lasta. Pätevä testamentti määrää koko jäämistön ystävälle. Kumpikin lapsi vaatii lakiosaansa määräajassa. Laske lasten lakiosat ja perustele, paljonko ystävä saa. Oleta, ettei aiempia lahjoja ole.',
      verb: 'Sovella ja laske', guide: 'Selvitä ensin kunkin lapsen lakimääräinen perintöosuus. Johda siitä lakiosa ja sovella testamenttia jäljelle jäävään osuuteen.',
      questions: ['Paljonko kumpikin lapsi perisi ilman testamenttia?', 'Miten kummankin 25 000 euron lakiosa muodostuu?', 'Miksi testamentin määräys vaikuttaa edelleen loppuosaan?']
    },
    {
      id: 'perimisen-vapaus', courses: ['YH04'], topic: 'periminen', type: 'Essee', minutes: 35,
      title: 'Testamenttausvapaus ja perillisen suoja',
      prompt: 'Vertaile testamentintekijän ja rintaperillisen näkökulmista sitä, miten lakiosa rajoittaa testamenttausvapautta. Käytä itse laatimaasi numeroesimerkkiä ja arvioi rajoituksen tarkoitusta.',
      verb: 'Vertaile ja arvioi', guide: 'Pidä numeroesimerkki samana molemmissa näkökulmissa. Päätä vastaus arvioon siitä, mitä lakiosan säilyminen turvaa.',
      questions: ['Kenelle syntyy oikeus vaatia lakiosaa?', 'Näkyykö laskussa ero perintöosan ja lakiosan välillä?', 'Mitä tavoitetta testamentintekijä voisi silti toteuttaa?']
    }
  ].map(task => ({
    ...task,
    sourceName: topics[task.topic].sourceName,
    sourceUrl: topics[task.topic].sourceUrl
  }));

  window.CONTENT_A = { courses, tasks };
})();
