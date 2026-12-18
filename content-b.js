(() => {
  const inflaatio = 'https://stat.fi/fi/julkaisu/cm190ny6j85uv06ukf5pvsmz0';
  const rahapolitiikka = 'https://www.suomenpankki.fi/fi/rahapolitiikka/rahapolitiikan-valittyminen/';
  const finanssipolitiikka = 'https://talouspolitiikanarviointineuvosto.fi/wp-content/uploads/2025/03/Talouspolitiikan-arviointineuvosto_raportti2024_kaannos.pdf';
  const paaoma = 'https://www.suomi.fi/yritykselle/yrityksen-rahoitus-ja-tuet/rahoituksen-suunnittelu/opas/yritystoiminnan-rahoituksen-suunnittelu/yrityksen-paaoma';
  const euLaki = 'https://european-union.europa.eu/institutions-law-budget/law/how-eu-policy-decided_fi';
  const euKanta = 'https://valtioneuvosto.fi/tietoa/eu-asioiden-kasittely';
  const sisamarkkinat = 'https://european-union.europa.eu/priorities-and-actions/actions-topic/single-market_fi';
  const turvallisuus = 'https://turvallisuuskomitea.fi/yhteiskunnan-turvallisuusstrategia/';
  const perustuslaki = 'https://www.finlex.fi/fi/lainsaadanto/1999/731';
  const geoblokkaus = 'https://www.kkv.fi/kuluttaja-asiat/verkkokauppa/perusteettomat-maarajoitukset-kuluttajakaupassa-eussa/';
  const kauppapolitiikka = 'https://um.fi/eu-n-yhteinen-kauppapolitiikka';
  const bookNote = 'Kirjan sisällysluettelo ja lukujen opetustekstit jäivät tarkistamatta, koska Otavan linkki ei avautunut. Aiheiden yhteydessä näet tiivistelmissä käytetyt avoimet lähteet.';

  const courses = [
    {
      id: 'YH02', title: 'Taloustieto',
      book: 'https://oppiminen.otava.fi/oppilaat-opiskelijat/',
      bookNote,
      topics: [
        {
          id: 'ostovoima', title: 'Hinnat ja kotitalouden ostovoima',
          description: 'Kun ostoskori kallistuu, samalla rahalla saa aiempaa vähemmän. Keskimääräinen kuluttajahintaindeksi auttaa vertaamaan eri vuosia. Yksittäisen perheen kulut poikkeavat keskiarvosta sen mukaan, mihin perhe käyttää rahansa.',
          concepts: ['inflaatio', 'kuluttajahintaindeksi', 'reaalitulo', 'ostovoima'],
          sourceName: 'Tilastokeskus · Kuluttajahintaindeksi 2025', sourceUrl: inflaatio
        },
        {
          id: 'rahapolitiikka', title: 'Korot ja rahapolitiikka',
          description: 'Ohjauskoron muutos välittyy markkinakorkoihin ja vähitellen lainakuluihin. Kalliimpi lainaraha voi lykätä sekä perheen asunnonhankintaa että yrityksen investointia. Vaikutus riippuu esimerkiksi koron tarkistuspäivästä.',
          concepts: ['ohjauskorko', 'viitekorko', 'investointi', 'kokonaiskysyntä'],
          sourceName: 'Suomen Pankki · Rahapolitiikan välittyminen', sourceUrl: rahapolitiikka
        },
        {
          id: 'finanssipolitiikka', title: 'Julkinen talous ja suhdanteet',
          description: 'Valtion meno- ja veropäätökset muuttavat kokonaiskysyntää. Taantumassa esimerkiksi rakennushankkeen aikaistaminen voi tuoda työtä vapaana oleville rakentajille. Menopäätöksen vaikutus työllisyyteen ja velkaan riippuu myös sen rahoituksesta.',
          concepts: ['finanssipolitiikka', 'suhdanne', 'alijäämä', 'elvytys'],
          sourceName: 'Talouspolitiikan arviointineuvosto · Vuoden 2024 raportin luku 4', sourceUrl: finanssipolitiikka
        },
        {
          id: 'yritysrahoitus', title: 'Yrityksen rahoitus ja riskit',
          description: 'Yritys voi rahoittaa hankinnan esimerkiksi uusien omistajien sijoituksilla tai pankkilainalla. Velan korot ja lyhennykset sitovat rahaa myös heikkona vuonna. Omistajan tuotto riippuu yrityksen menestyksestä.',
          concepts: ['oma pääoma', 'vieras pääoma', 'riski', 'rahoituskustannus'],
          sourceName: 'Suomi.fi · Yrityksen pääoma', sourceUrl: paaoma
        }
      ]
    },
    {
      id: 'YH03', title: 'Suomi, Eurooppa ja muuttuva maailma',
      book: 'https://oppiminen.otava.fi/oppilaat-opiskelijat/',
      bookNote,
      topics: [
        {
          id: 'eu-saadokset', title: 'EU:n lainsäädäntö',
          description: 'Tavallisessa lainsäätämisjärjestyksessä komissio tekee ehdotuksen. Kansalaisten valitsema Euroopan parlamentti ja jäsenmaiden ministereistä koostuva EU:n neuvosto käsittelevät sen ja sopivat yhteisestä tekstistä.',
          concepts: ['komissio', 'Euroopan parlamentti', 'EU:n neuvosto', 'tavallinen lainsäätämisjärjestys'],
          sourceName: 'Euroopan unioni · Miten EU:n politiikasta päätetään?', sourceUrl: euLaki
        },
        {
          id: 'suomen-eu-kanta', title: 'Suomen vaikutusmahdollisuudet',
          description: 'Ministeri neuvottelee EU:n neuvostossa Suomen kannan pohjalta. Eduskunta osallistuu kannan muodostamiseen jo ennen EU:n lopullista ratkaisua. Useimmissa asioissa suuri valiokunta kokoaa erikoisvaliokuntien näkemyksiä.',
          concepts: ['suuri valiokunta', 'U-kirjelmä', 'kansallinen valmistelu', 'EU:n neuvosto'],
          sourceName: 'Valtioneuvosto · EU-asioiden käsittely', sourceUrl: euKanta
        },
        {
          id: 'sisamarkkinat', title: 'Sisämarkkinoiden neljä vapautta',
          description: 'Tavarat, palvelut, ihmiset ja pääoma voivat liikkua jäsenmaasta toiseen. Yritys saa uusia asiakkaita, mutta kohtaa samalla uusia kilpailijoita. Vapaata liikkuvuutta tukevat yhteiset säännöt ja esteiden poistaminen.',
          concepts: ['sisämarkkinat', 'vapaa liikkuvuus', 'kilpailu', 'kaupan este'],
          sourceName: 'Euroopan unioni · Sisämarkkinat', sourceUrl: sisamarkkinat
        },
        {
          id: 'turvallisuusyhteistyo', title: 'Kansainvälinen riippuvuus ja turvallisuus',
          description: 'Kotimainen ruokahuolto tarvitsee toimivia kuljetuksia ja energiaa myös silloin, kun kansainvälinen toimitusketju häiriintyy. Suomessa yhteiskunnan tärkeiden toimintojen jatkuvuutta suunnittelevat yhdessä viranomaiset, yritykset, järjestöt ja kansalaiset.',
          concepts: ['keskinäisriippuvuus', 'huoltovarmuus', 'varautuminen', 'kokonaisturvallisuus'],
          sourceName: 'Turvallisuuskomitea · Yhteiskunnan turvallisuusstrategia 2025', sourceUrl: turvallisuus
        }
      ]
    },
    {
      id: 'KERTAUS', title: 'Kertauskurssi',
      book: 'https://oppiminen.otava.fi/oppilaat-opiskelijat/',
      bookNote,
      topics: [
        {
          id: 'vero-ja-valta', title: 'Verotus ja poliittinen päätöksenteko',
          description: 'Valtion veron perusteet säädetään lailla. Eduskunta ratkaisee siten sekä oikeudellisen että taloudellisen kysymyksen. Esimerkiksi kulutusvero voi muuttaa tuotteen hintaa, eri ryhmien ostovoimaa ja julkisia tuloja eri tavoin.',
          concepts: ['verolaki', 'eduskunnan budjettivalta', 'kulutusvero', 'tulonjako'],
          sourceName: 'Finlex · Suomen perustuslaki, 3, 81 ja 83 §', sourceUrl: perustuslaki
        },
        {
          id: 'rajat-ylittava-kauppa', title: 'Kuluttajan oikeudet sisämarkkinoilla',
          description: 'EU:ssa verkkokauppias voi päättää toimitusalueestaan. Jos nouto on tarjolla, ostajan asuinmaa yksin ei yleensä oikeuta torjumaan ostosta. Asiakkaan oikeutta tehdä ostos ja tavaran kuljetusta voi siis arvioida erikseen.',
          concepts: ['maarajoitus', 'asuinpaikka', 'sisämarkkinat', 'toimitusehto'],
          sourceName: 'Kilpailu- ja kuluttajavirasto · Perusteettomat maarajoitukset', sourceUrl: geoblokkaus
        },
        {
          id: 'kauppapolitiikka', title: 'Vapaakauppa ja kauppapolitiikka',
          description: 'EU hoitaa yhteistä kauppapolitiikkaa, jonka sisältöön jäsenmaat osallistuvat. Kun EU neuvottelee tullien alentamisesta, vaikutukset voivat erota kotimaisen vientiyrityksen, tuontitavaran kanssa kilpailevan valmistajan ja kuluttajan välillä.',
          concepts: ['tulli', 'vapaakauppasopimus', 'kauppapolitiikka', 'taloudellinen etu'],
          sourceName: 'Ulkoministeriö · EU:n yhteinen kauppapolitiikka', sourceUrl: kauppapolitiikka
        }
      ]
    }
  ];
  const tasks = [
    {
      id: 'inflaatio-kuviona', title: 'Mitä hintojen nousuvauhti kertoo?',
      courses: ['YH02'], topic: 'ostovoima', type: 'Aineistotehtävä', minutes: 15,
      prompt: 'Vertaa Suomen inflaatiota vuosina 2022 ja 2025. Perustele kuvion avulla, mitä ostovoimalle tapahtui vuonna 2025, jos tulot pysyivät samana ja ostoskori vastasi indeksin koria.',
      verb: 'Vertaa ja perustele', guide: 'Nimeä molemmat vertailuluvut ja laske niiden ero prosenttiyksikköinä. Päätä kappale tulkintaan hintatasosta ja ostovoimasta.',
      material: 'Tilastokeskus, kuluttajahintaindeksin keskimääräinen vuosimuutos Suomessa. Vuonna 2021 muutos oli 2,2 %, vuonna 2022 se oli 7,1 %, vuonna 2023 se oli 6,2 %, vuonna 2024 se oli 1,6 % ja vuonna 2025 se oli 0,3 %. Vuoden 2025 tiedote julkaistiin 14.1.2026.',
      chart: { title: 'Keskimääräinen inflaatio Suomessa', unit: '%', labels: ['2021','2022','2023','2024','2025'], values: [2.2,7.1,6.2,1.6,0.3] },
      sourceName: 'Tilastokeskus · Kuluttajahintaindeksi 2025 ja vuositietojen taulukko 11xt', sourceUrl: inflaatio,
      questions: ['Missä virkkeessä vertaat 7,1 prosentin ja 0,3 prosentin vuosimuutosta?', 'Miten ilmaiset 6,8 prosenttiyksikön eron niin, että hintatason kehityssuunta käy ilmi?', 'Miksi ennallaan pysyneet nimellistulot riittivät vuonna 2025 hieman aiempaa pienempään ostoskoriin?']
    },
    {
      id: 'ostovoiman-kasite', title: 'Sata euroa vuodesta toiseen',
      courses: ['YH02'], topic: 'ostovoima', type: 'Käsitekertaus', minutes: 5,
      prompt: 'Selitä nimellistulon ja reaalitulon ero. Käytä esimerkkinä opiskelijaa, joka saa kahtena kesänä saman tuntipalkan mutta maksaa jälkimmäisenä kesänä enemmän ruoasta ja bussilipuista.',
      verb: 'Selitä', guide: 'Kirjoita käsitteille määritelmät ja sovella niitä samaan palkkaesimerkkiin.',
      questions: ['Mikä tosiasia kertoo nimellispalkan pysyneen samana?', 'Millä ehdolla opiskelijan reaalipalkka laski?', 'Millä yhdellä lauseella osoitat ymmärtäväsi, mitä samalla palkalla saa?']
    },
    {
      id: 'koron-valittyminen', title: 'Ohjauskorosta keittiöremonttiin',
      courses: ['YH02'], topic: 'rahapolitiikka', type: 'Kappaleharjoitus', minutes: 10,
      prompt: 'Perustele yhdessä kappaleessa, miten korkojen nousu voi saada asuntovelallisen perheen lykkäämään remonttia. Lisää esimerkki tilanteesta, jossa vaikutus näkyy vasta myöhemmin.',
      verb: 'Perustele', guide: 'Yhdistä korkomuutos kotitalouden maksuihin, käytettävissä olevaan rahaan ja päätökseen. Kerro, milloin lainan korko tarkistetaan.',
      questions: ['Mikä muuttuu perheen lainanhoitomenoissa ja millä ehdolla?', 'Kuinka lainanhoitomeno liittyy remontista päättämiseen?', 'Mikä yksityiskohta selittää vaikutuksen viiveen?']
    },
    {
      id: 'kouluremontin-ajoitus', title: 'Kannattaako remontti aikaistaa?',
      courses: ['YH02', 'YH01'], topic: 'finanssipolitiikka', topics: ['parlamentti'], type: 'Väite', minutes: 15,
      prompt: 'Arvioi väitettä ”Julkinen rakennushanke kannattaa aina aloittaa juuri taantumassa”. Tarkastele väitettä työllisyyden ja julkisen talouden kannalta. Päätä, millä ehdolla aikaistaminen olisi perusteltua.',
      verb: 'Arvioi', guide: 'Etsi väitteen puolesta taloudellinen mekanismi ja erittele yhtä ehtoa, joka voi heikentää sen vaikutusta.',
      questions: ['Miksi rakennusalan työttömyys voi vaikuttaa hankkeen työllisyyshyötyyn?', 'Mitä vaihtoehtoista käyttöä rahoituksella voisi olla?', 'Mikä kirjoittamasi ehto tekee loppupäätelmästä täsmällisen?']
    },
    {
      id: 'uusi-omistaja', title: 'Pankkilaina vai uusi omistaja?',
      courses: ['YH02'], topic: 'yritysrahoitus', type: 'Monivalinta', minutes: 5,
      prompt: 'Konepaja hankkii sorvin myymällä uudelle sijoittajalle yrityksen uusia osakkeita. Mikä väite kuvaa rahoitusta oikein?',
      verb: 'Tunnista', guide: 'Päättele, saako rahoittaja saatavan vai omistusosuuden.',
      options: ['Sijoittaja saa omistusosuuden, ja hänen tuottonsa riippuu yrityksen menestyksestä.', 'Sijoittajalle syntyy lainasaatava, joka erääntyy automaattisesti tilikauden lopussa.', 'Yrityksen velka kasvaa osakkeista maksetun summan verran.'],
      correct: 0, explanation: 'Osakkeista maksettu summa on oman pääoman ehtoista rahoitusta. Osakkeenomistaja kantaa omistajan riskin. Lainassa yritys sen sijaan sitoutuisi maksamaan vieraan pääoman takaisin sovitusti.',
      questions: ['Mikä oikeus sijoittajalle syntyi?', 'Miten sijoituksen tuotto eroaa lainan korosta?']
    },
    {
      id: 'eu-lakisaados', title: 'Kuka hyväksyy yhteisen lain?',
      courses: ['YH03'], topic: 'eu-saadokset', type: 'Monivalinta', minutes: 5,
      prompt: 'Komissio antaa tavallisessa lainsäätämisjärjestyksessä käsiteltävän ehdotuksen tuotepakkausten säännöistä. Mitkä toimielimet päättävät yhdessä ehdotuksen hyväksymisestä?',
      verb: 'Tunnista', guide: 'Ajattele toisaalta suorilla vaaleilla valittua toimielintä ja toisaalta jäsenmaiden ministereitä.',
      options: ['Eurooppa-neuvosto ja komissio', 'Euroopan parlamentti ja Euroopan unionin neuvosto', 'Euroopan keskuspankki ja Euroopan parlamentti'],
      correct: 1, explanation: 'Euroopan parlamentti ja EU:n neuvosto hyväksyvät yhteisen säädöstekstin. Komissio tekee tavallisesti ehdotuksen. Eurooppa-neuvosto linjaa EU:n politiikan yleistä suuntaa ja Euroopan keskuspankki huolehtii rahapolitiikasta.',
      questions: ['Mikä toimielin edustaa kansalaisia ja mikä jäsenmaiden hallituksia?', 'Missä vaiheessa komission rooli näkyy?']
    },
    {
      id: 'suomi-neuvostossa', title: 'Miten Suomi vaikuttaa EU-ehdotukseen?',
      courses: ['YH03', 'YH01'], topic: 'suomen-eu-kanta', topics: ['parlamentti'], type: 'Kappaleharjoitus', minutes: 15,
      prompt: 'Kuvittele, että EU:ssa valmistellaan uusia laiteturvallisuuden vaatimuksia. Selitä, mitä reittiä suomalaisen kansanedustajan näkemys voisi vaikuttaa Suomen ministerin neuvottelutavoitteeseen.',
      verb: 'Selitä', guide: 'Etene valmistelusta neuvotteluun. Kuvaa ainakin yksi vaihe, jossa kanta voi vielä muuttua.',
      questions: ['Milloin eduskunta saa ehdotuksen käsiteltäväkseen?', 'Miten erikoisvaliokunta ja suuri valiokunta osallistuvat kannan muodostamiseen?', 'Minkä toimielimen kokouksessa Suomen ministeri käyttää puheenvuoron?']
    },
    {
      id: 'sisamarkkina-paaoma', title: 'Neljä vapautta yrittäjän arjessa',
      courses: ['YH03', 'YH02'], topic: 'sisamarkkinat', topics: ['yritysrahoitus'], type: 'Käsitekertaus', minutes: 10,
      prompt: 'Valitse kaksi sisämarkkinoiden neljästä vapaudesta. Laadi kummastakin oma esimerkki, jossa suomalainen yritys harjoittaa toimintaa yli rajan. Selitä kummankin esimerkin taloudellinen merkitys yritykselle.',
      verb: 'Havainnollista', guide: 'Nimeä vapaus, kuvaa konkreettinen rajanylitys ja osoita, mikä yrityksen toiminnassa sen vuoksi helpottuu.',
      questions: ['Mikä liikkuu rajan yli ensimmäisessä esimerkissäsi?', 'Miten toinen esimerkki eroaa ensimmäisestä?', 'Miten yhdistät vapaan liikkuvuuden kustannuksiin, työvoimaan tai asiakaskuntaan?']
    },
    {
      id: 'toimitusketju-ruoka', title: 'Mistä kouluruoan varmuus syntyy?',
      courses: ['YH03', 'YH02'], topic: 'turvallisuusyhteistyo', type: 'Essee', minutes: 40,
      prompt: 'Pohdi, miten ruoantuotannon kansainvälinen keskinäisriippuvuus vaikuttaa Suomen huoltovarmuuteen. Käytä esimerkkinä kouluruokailua ja punnitse varautumisen hyötyjä ja kustannuksia.',
      verb: 'Pohdi', guide: 'Selvitä ensin, mistä koulukeittiö on riippuvainen. Tarkastele sitten yrityksen ja julkisen toimijan ratkaisuja ja perustele oma päätelmäsi.',
      material: 'Kuvitteellinen tilanne. Koulukeittiö ostaa kasviksia lähitilalta. Tila käyttää ulkomailta tuotavia lannoitteita, kuljetusyritys tarvitsee polttoainetta ja koulukeittiö tarvitsee kylmäsäilytystä. Kunta harkitsee useampaa tavarantoimittajaa.',
      questions: ['Miten häiriö voisi välittyä vähintään kahden toimijan kautta koulukeittiöön?', 'Miten ehdottamasi varautumiskeino pienentäisi riskiä?', 'Mikä lisäkustannus tai rajoitus vaikuttaa johtopäätökseesi?']
    },
    {
      id: 'vero-paatoksena', title: 'Kenen ostoksia vero muuttaa?',
      courses: ['KERTAUS', 'YH01', 'YH02'], topic: 'vero-ja-valta', topics: ['parlamentti', 'finanssipolitiikka'], type: 'Essee', minutes: 45,
      prompt: 'Hallitus ehdottaa kuvitteellista valmisteveroa kertakäyttökupeille. Analysoi, miten ehdotus etenee sitovaksi veroksi ja miten se voi vaikuttaa kahvilaan, kahteen erilaiseen asiakkaaseen ja verotuloihin.',
      verb: 'Analysoi', guide: 'Erittele ensin päätösvalta. Seuraa veron vaikutusta hintaan, asiakkaiden valintoihin ja veropohjaan. Perustele yksi johtopäätös kahden asiakkaan erojen avulla.',
      material: 'Kuvitteellisessa ehdotuksessa veroa maksettaisiin jokaisesta myydystä kertakäyttökupista. Kahvila voisi nostaa hintaa tai maksaa osan verosta katteestaan. Omia kestokuppeja saisi käyttää. Toinen vertailtavista asiakkaista voi tuoda kupin helposti mukanaan.',
      questions: ['Kuka tekee lakiehdotuksen ja kuka päättää valtion veron perusteista?', 'Miten asiakkaan mahdollisuus vaihtaa kuppia vaikuttaa veron taloudelliseen kohtaantoon?', 'Millä oletuksella myytyjen kertakäyttökuppien määrä ja verokertymä muuttuvat?']
    },
    {
      id: 'vero-perusteluketju', title: 'Perustele veron ohjausvaikutus',
      courses: ['KERTAUS', 'YH02', 'YH01'], topic: 'vero-ja-valta', topics: ['finanssipolitiikka', 'parlamentti'], type: 'Kappaleharjoitus', minutes: 10,
      prompt: 'Kirjoita lyhyt kappale väitteestä ”Kertakäyttökupin vero voi vähentää jätettä”. Selitä kaikki vaiheet veropäätöksen ja käyttäytymismuutoksen välillä. Päätä ehtoon, jonka täyttyessä vaikutus jäisi pieneksi.',
      verb: 'Perustele', guide: 'Kuvaa, kuka muuttaa hintaa, kuka reagoi hintaan ja mitä vaihtoehtoa hän voi käyttää.',
      questions: ['Miten vero näkyy ostajalle?', 'Mikä perustelee siirtymisen toiseen kuppiin?', 'Miten päätelmäsi muuttuu, jos vaihtoehtoa ei ole saatavilla?']
    },
    {
      id: 'nouto-tallinnassa', title: 'Voiko verkkokauppa estää noudon?',
      courses: ['KERTAUS', 'YH04', 'YH03'], topic: 'rajat-ylittava-kauppa', topics: ['kuluttaja', 'sisamarkkinat'], type: 'Oikeustapaus', minutes: 20,
      prompt: 'Arvioi erikseen verkkokaupan oikeutta rajata kotiinkuljetusta ja oikeutta kieltäytyä myymästä noudettavaa tuotetta. Perustele ratkaisusi tapauksen tosiseikoilla.',
      verb: 'Arvioi ja sovella', guide: 'Nimeä säännön kannalta ratkaiseva ero toimitusalueen ja asiakkaan asuinmaan välillä. Sovella tätä eroa kumpaankin tilanteeseen.',
      material: 'Kuvitteellinen tapaus. Virolainen verkkokauppa toimittaa pyöriä vain Viroon. Ostaja asuu Helsingissä ja haluaa noutaa pyörän Tallinnasta kuten paikalliset asiakkaat. Kauppa peruuttaa muuten ehdot täyttävän tilauksen yksin suomalaisen kotiosoitteen vuoksi.',
      questions: ['Velvoittaako sääntely kaupan tarjoamaan kotiinkuljetusta Helsinkiin?', 'Miten noutomahdollisuus ja tilauksen peruutuksen syy vaikuttavat arvioon?', 'Mikä päätelmässäsi muuttuisi, jos ostaja vaatisi sopimusehdoista poikkeavaa toimitusta?'],
      sourceName: 'KKV · Perusteettomat maarajoitukset kuluttajakaupassa EU:ssa', sourceUrl: geoblokkaus
    },
    {
      id: 'tulli-intressit', title: 'Kenen etua tullin poisto palvelee?',
      courses: ['KERTAUS', 'YH03', 'YH02'], topic: 'kauppapolitiikka', topics: ['sisamarkkinat', 'ostovoima'], type: 'Väite', minutes: 20,
      prompt: 'Arvioi väitettä ”EU:n neuvottelema tullien poisto hyödyttää kaikkia suomalaisia yrityksiä samalla tavalla”. Vertaa tuontiosia käyttävää pyörävalmistajaa ja yritystä, joka itse valmistaa samoja osia Suomessa.',
      verb: 'Arvioi', guide: 'Jäljitä kustannusvaikutus ja kilpailuvaikutus eri yrityksille. Liitä päätelmään yksi tapa, jolla Suomi osallistuu EU:n yhteiseen kauppapolitiikkaan.',
      questions: ['Miten tuontiosan tullin poistuminen voi vaikuttaa pyörävalmistajan kustannuksiin?', 'Miten saman osan kotimaisen valmistajan kilpailutilanne voi muuttua?', 'Miten EU:n yhteinen toimivalta näkyy Suomen vaikutuskanavassa?']
    }
  ];

  for (const task of tasks) {
    const topic = courses.flatMap(course => course.topics).find(item => item.id === task.topic);
    task.sourceName ??= topic.sourceName;
    task.sourceUrl ??= topic.sourceUrl;
  }
  window.CONTENT_B = { courses, tasks };
})();
