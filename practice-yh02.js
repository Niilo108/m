(() => {
  const {topic} = window.YHExerciseBank;

  topic('talouden-kiertokulku',
    'Selitä, miten kotitaloudet, yritykset, julkinen sektori ja ulkomaat kytkeytyvät kansantalouden kiertokulussa. Analysoi kotitalouksien säästämisen kasvun vaikutuksia lyhyellä ja pitkällä aikavälillä.',
    'Havainnollista yhdellä arjen ostoksella, miten kotitalouden meno muuttuu yrityksen tuloksi ja edelleen palkaksi tai veroksi.',
    `niukkuus | Käytettävissä olevat resurssit eivät riitä kaikkien tarpeiden tyydyttämiseen.
vaihtoehtoiskustannus | Parhaan hylätyn vaihtoehdon menetetty hyöty.
tuotannontekijä | Tuotannossa käytettävä panos, kuten työ, pääoma tai luonnonvara.
tulonsiirto | Yhdeltä sektorilta toiselle siirtyvä tulo ilman suoraa vastiketta.
reaalivirta | Tavaroiden, palvelujen ja tuotannontekijöiden liike talouden toimijoiden välillä.`,
    `Kotitalous ostaa ravintola-annoksen. | Kulutusmeno on ravintolalle myyntituloa. | Ravintolan myynnistä ei synny rahavirtaa kotitalouksilta yrityksille.
Kunta antaa rakennuksen kahden hankkeen käyttöön. | Yhden hankkeen valinta voi merkitä toisesta saatavan hyödyn menettämistä. | Vaihtoehtoiskustannusta ei synny, koska rakennus on jo maksettu.
Kotitaloudet säästävät nykyistä enemmän. | Kulutuskysyntä voi heiketä, jos säästöihin siirretty tulo jää kuluttamatta. | Säästämisasteen kasvu nostaa kulutuskysyntää väistämättä.
Yritys maksaa palkkaa ja työntekijä tekee työtä. | Palkka on rahavirta ja tehty työ tuotannontekijä. | Palkka ja tehty työ ovat molemmat reaalivirtoja.
Ulkomailta ostetaan teollisuuden panoksia. | Tuonti linkittää Suomen muiden talouksien tuotantoon. | Tuontipanosten käyttö katkaisee yhteyden maailmantalouteen.`);

  topic('kestava-talouskasvu',
    'Vertaa aineiston kahta kasvupolkua. Laske työtuottavuuden suhteellinen muutos molemmissa. Arvioi, mitä päästöistä voi päätellä ja miten kasvu voi vaikuttaa hyvinvointiin.',
    'Selitä, miten samaan työaikaan tehtävien tuotteiden määrän kasvu voi parantaa tuottavuutta.',
    `työn tuottavuus | Tuotannon määrä suhteessa työpanokseen, esimerkiksi työtunteihin.
reaalinen talouskasvu | Tuotannon määrän kasvu hintojen muutoksesta puhdistettuna.
investointi | Menon tekeminen tulevaa tuotantokykyä tai muuta hyötyä varten.
negatiivinen ulkoisvaikutus | Haitta, joka kohdistuu kolmanteen osapuoleen eikä kokonaan näy markkinahinnassa.
absoluuttinen irtikytkentä | Talous kasvaa samalla, kun tarkasteltu ympäristökuormitus vähenee kokonaisuutena.`,
    `Tuotanto kasvaa ja työtunnit pysyvät samoina. | Työn tuottavuus kasvaa. | Tuottavuus voi kasvaa vain työtunteja lisäämällä.
Yksi kone korvaa vanhan energiatehottoman koneen. | Investointi voi nostaa tuottavuutta ja vähentää energiankulutusta tuoteyksikköä kohti. | Uuden koneen käyttöönotto vähentää väistämättä tuotantokykyä.
BKT kasvaa ja kokonaispäästöt kasvavat hitaammin. | Päästöintensiteetti laskee, vaikka kokonaispäästöt vielä kasvavat. | Kokonaispäästöt laskevat aina, kun päästöt kasvavat BKT:tä hitaammin.
Päästöistä ei peritä maksua. | Osa tuotannon kustannuksista voi jäädä muiden kannettavaksi. | Tuotteen markkinahinta sisältää automaattisesti kaikki ympäristöhaitat.
Yrityksen myynti kasvaa vain hintojen nousun vuoksi. | Myyntitulon kasvu ei vielä kerro tuotantomäärän kasvaneen. | Myyntitulon kasvu osoittaa aina työtuottavuuden lisääntyneen.`,
    `Aineisto A · Kuvitteelliset kasvupolut (prosenttimuutokset)
Polku 1: reaalinen tuotanto +6 %, työtunnit +4 %, kokonaispäästöt +2 %.
Polku 2: reaalinen tuotanto +3 %, työtunnit 0 %, kokonaispäästöt −5 %.

Aineisto B · Kuvitteellinen toimialaraportin huomio
Tilasto sisältää kotimaiset päästöt. Siinä ei lasketa mukaan tuontituotteiden valmistuksen päästöjä.`);

  topic('kansantalouden-mittarit',
    'Arvioi BKT:n käyttökelpoisuutta elintason ja hyvinvoinnin mittarina. Vertaa reaalista ja nimellistä BKT:tä sekä kahta muuta tietoa, joilla täydentäisit arviota.',
    'Selitä, miten nimellinen BKT voi kasvaa samalla kun reaalinen BKT pysyy ennallaan.',
    `BKT | Maassa tuotettujen lopputuotteiden ja palveluiden arvon mittari.
reaalinen BKT | Tuotannon määrää kuvaava BKT, josta hintojen vaikutus on poistettu.
nimellinen BKT | BKT ajankohdan käyvin hinnoin.
BKT asukasta kohti | BKT suhteessa väkilukuun.
Gini-kerroin | Tulonjaon epätasaisuutta kuvaava tunnusluku.`,
    `Hinnat nousevat tuotantomäärän pysyessä ennallaan. | Nimellinen BKT voi kasvaa ilman reaalista kasvua. | Nimellisen BKT:n nousu osoittaa aina tuotantomäärän kasvua.
Väestö kasvaa tuotantoa nopeammin. | BKT asukasta kohti voi laskea, vaikka kokonais-BKT kasvaa. | Molempien tunnuslukujen täytyy muuttua samaan suuntaan.
Perheenjäsen hoitaa lasta ilman palkkaa. | Palkaton kotityö jää yleensä BKT:n ulkopuolelle. | Kaikki kotona tehtävä työ näkyy markkinahintaisena tuotantona.
Kaksi maata saavuttaa saman BKT:n asukasta kohti. | Tulojen jakautuminen voi olla niissä hyvin erilaista. | Sama BKT asukasta kohti tarkoittaa samaa tulonjakoa.
Tulvavahinkoja korjataan. | Korjaustoiminta voi kasvattaa mitattua tuotantoa menetyksistä huolimatta. | BKT vähentää automaattisesti jokaisen tulvan aiheuttaman hyvinvointihaitan.`);

  topic('markkinoiden-hinnanmuodostus',
    'Analysoi, miten kylmä talvi ja uuden tuotantolaitoksen avautuminen vaikuttaisivat lämmitysenergian hintaan ja määrään. Erota kysynnän ja tarjonnan muutokset ja arvioi kilpailun merkitystä.',
    'Selitä, miten tarjonnan supistuminen voi nostaa ruoan hintaa ja mitä kuluttajat silloin voivat tehdä.',
    `kysyntä | Se määrä hyödykettä, jonka ostajat haluavat ostaa tietyllä hinnalla.
tarjonta | Se määrä hyödykettä, jonka myyjät haluavat tarjota tietyllä hinnalla.
tasapainohinta | Hinta, jolla kysytty määrä vastaa tarjottua määrää.
kysynnän hintajousto | Kuvaa, miten voimakkaasti kysytty määrä reagoi hinnan muutokseen.
kartelli | Kilpailijoiden kielletty yhteistyö, esimerkiksi yhteinen hintasopimus.`,
    `Sato pienenee, mutta halukkuus ostaa ei muutu. | Tarjontashokki voi nostaa hintaa ja vähentää myytyä määrää. | Tarjonnan väheneminen laskee hinnan muiden tekijöiden pysyessä ennallaan.
Kuluttajilla on monta samankaltaista korvaajaa. | He voivat yleensä reagoida hinnankorotukseen vaihtamalla tuotteeseen. | Korvaavat tuotteet poistavat kuluttajilta valinnanmahdollisuuden.
Kylmä talvi lisää lämmityksen tarvetta. | Kysyntä voi kasvaa jokaisella tarkastellulla hinnalla. | Kylmyys muuttaa vain tarjontaa, ei kysyntää.
Kilpailijat sopivat yhteisen vähimmäishinnan. | Sopimus voi rajoittaa hintakilpailua. | Kilpailijoiden hintasopimus lisää kuluttajan valittavissa olevia hintoja.
Hallinto määrää enimmäishinnan tasapainohinnan alle. | Kysyntä voi ylittää tarjonnan ja syntyä pulaa. | Tasapainon alittava sitova hintakatto kasvattaa aina tarjontaa.`);

  topic('tyo-yrittajyys',
    'Analysoi, miten palkkojen, kysynnän ja tuottavuuden muutokset vaikuttavat pienen yrityksen kannattavuuteen ja palkkauspäätökseen. Punnitse kaksi erilaista tilannetta.',
    'Selitä, miksi liikevaihdon kasvu ei yksin tarkoita kannattavuuden paranemista.',
    `liikevaihto | Myynnistä tiettynä ajanjaksona kertyvät tuotot ilman arvonlisäveroa.
kannattavuus | Toiminnan kyky tuottaa enemmän kuin siihen kuluu kustannuksia.
kiinteä kustannus | Meno, joka ei lyhyellä aikavälillä muutu tuotantomäärän mukana.
muuttuva kustannus | Meno, joka muuttuu tuotetun määrän mukana.
yrittäjäriski | Epävarmuus yrityksen tuotosta ja käytetyn pääoman tai työn vastineesta.`,
    `Yritys myy enemmän, mutta kustannukset kasvavat sitä nopeammin. | Myynnin kasvu ei takaa parempaa tulosta. | Liikevaihdon kasvun on aina pakko parantaa kannattavuutta.
Paikkakunnalla palkat nousevat ja tuottavuus nousee yhtä nopeasti. | Työkustannus tuoteyksikköä kohti ei välttämättä muutu. | Palkan nousu tekee tuotannon yhtä paljon kalliimmaksi tuottavuudesta riippumatta.
Yritys ostaa koneen, joka nopeuttaa tuotantoa. | Hankintaa on arvioitava hyötyjen, käyttöasteen ja kustannusten kautta. | Jokainen investointi on kannattava käyttöasteesta riippumatta.
Vuokra pysyy kuukausittain samana. | Vuokra on lyhyellä aikavälillä tyypillinen kiinteä kustannus. | Vuokra muuttuu automaattisesti jokaisen myydyn tuotteen mukana.
Tilauksia on yhden sesongin ajan tavallista enemmän. | Yritys arvioi kysynnän jatkuvuutta ennen pitkäaikaista palkkausta. | Yksi tilauspiikki todistaa kysynnän vakiintuneen pysyvästi.`);

  topic('ulkomaankauppa-suomi',
    'Arvioi ulkomaankaupan hyötyjä ja riskejä Suomessa. Vertaa vaikutuksia kuluttajalle, vientiyritykselle ja tuonnin kanssa kilpailevalle yritykselle.',
    'Selitä, miten tärkeän tuontipanoksen saatavuusongelma voi vähentää suomalaista vientiä.',
    `vienti | Tuotteiden tai palvelujen myyntiä ulkomaille.
tuonti | Tuotteiden tai palvelujen ostamista ulkomailta.
kauppatase | Tavaroiden viennin ja tuonnin arvon erotus.
suhteellinen etu | Kyky tuottaa hyödyke pienemmällä vaihtoehtoiskustannuksella.
arvoketju | Tuotteen tai palvelun synnyttämiseen osallistuvien vaiheiden ketju.`,
    `Suomalainen tehdas käyttää tuontikomponentteja. | Tuonti voi olla edellytys myös viennille. | Vienti ja tuonti ovat aina toisistaan riippumattomia.
Tavaroiden vienti on tuontia suurempaa. | Tavarakaupan tase on ylijäämäinen. | Ylijäämä kertoo suoraan myös koko julkisen talouden ylijäämästä.
Kaksi maata erikoistuu eri tuotteisiin. | Vaihtoehtoiskustannusten erot voivat luoda kaupan hyötyjä. | Kauppa hyödyttää vain maata, joka on kaikessa tehokkaampi.
Tuontitulli nostaa tuontituotteen hintaa. | Kuluttajat ja tuotetta käyttävät yritykset voivat maksaa enemmän. | Tulli laskee tuontituotteen hintaa jokaiselle ostajalle.
Ainoa panostoimittaja keskeyttää tuotannon. | Useampi vaihtoehtoinen toimittaja voi vähentää häiriön vaikutusta. | Yhden toimittajan käyttö poistaa toimitusketjun riskin.`);

  topic('julkinen-talous-verotus',
    'Vertaile aineiston veroratkaisuja tulonjaon, kannustimien ja julkisten tulojen kannalta. Erittele kummankin välitön vaikutus ja yksi pidemmän aikavälin epävarmuus.',
    'Selitä, miksi julkisen talouden alijäämä ja julkinen velka tarkoittavat eri asioita.',
    `alijäämä | Tarkastelujakson menot ylittävät tulot.
julkinen velka | Julkiselle sektorille kertynyt velkakanta.
marginaaliveroaste | Verojen osuus ansaitusta lisätulosta.
arvonlisävero | Tavaroiden ja palvelujen kulutukseen kohdistuva välillinen vero.
progressiivinen verotus | Keskimääräinen veroprosentti yleensä nousee verotettavan tulon kasvaessa.`,
    `Menot ylittävät tulot yhtenä vuonna. | Julkisella taloudella on kyseiseltä vuodelta alijäämä. | Alijäämä ilmaisee suoraan koko tähänastisen velan määrän.
Kulutusveroa korotetaan. | Vaikutus eri kotitalouksiin riippuu kulutusrakenteesta ja hinnanmuutoksesta. | Kulutusveron korotus kohdistuu käytettävistä tuloista aina samansuuruisena osuutena kaikille.
Talouden tulot ja menot ovat tasapainossa. | Aiemmin kertynyttä velkaa voi olla edelleen. | Budjetin tasapaino poistaa aiemmin otetun velan.
Veroa peritään lisäansiosta. | Kannusteiden arvioinnissa huomioidaan myös mahdollisten etuuksien pieneneminen. | Pelkkä tulovero kertoo aina kaiken lisäansioiden kannattavuudesta.
Veron tuoton ennustetaan kasvavan. | Tuotto riippuu verokannan lisäksi siitä, miten veropohja ja käyttäytyminen muuttuvat. | Tuotto määräytyy verokannan perusteella, vaikka ostot vähenisivät voimakkaasti.`,
    `Aineisto A · Kuvitteellinen ehdotus
Kulutusveroa korotetaan. Suuri osa pienituloisen A:n tuloista kuluu verolliseen arkikulutukseen.

Aineisto B · Kuvitteellinen vaihtoehto
Valtion ansiotuloveron ylimmän tuloluokan marginaaliveroa nostetaan. Ehdotuksen laskennallinen tuotto on arvioitu ennen käyttäytymisvaikutuksia.`);

  topic('oma-talous-sijoittaminen',
    'Vertaa aineiston säästämis- ja lainavaihtoehtoja. Arvioi kotitalouden maksuvaraa, sijoituksen likviditeettiä ja korkoriskiä. Perustele tärkeysjärjestys yhden vuoden ja kymmenen vuoden aikavälillä.',
    'Selitä, miten hajauttaminen vähentää yksittäisen osakkeen riskiä ja mikä riski voi silti säilyä.',
    `maksuvara | Tuloista välttämättömien menojen jälkeen lyhennyksiin tai muihin menoihin käytettävä summa.
todellinen vuosikorko | Luoton vuotuinen kustannus, johon sisältyy korko ja huomioon otettavat maksut.
likviditeetti | Kuinka helposti omaisuus saadaan käyttöön rahana.
hajauttaminen | Sijoitusten jakaminen kohteisiin riskien jakamiseksi.
korkoa korolle | Aiemmalle tuotolle kertyy myöhemmin lisää tuottoa.`,
    `Tarjolla on pieni kuukausierä mutta pitkä maksuaika. | Kokonaiskulut on tarkistettava erän koon lisäksi. | Pienin kuukausierä tarkoittaa aina edullisinta lainaa.
Säästäjä tarvitsee rahaa lähikuukausina. | Helposti käytettävä ja vähän heilahteleva säästö voi sopia tarpeeseen. | Kaikki lyhyen aikavälin säästöt kannattaa pitää yhdessä vaihtelevassa osakkeessa.
Sijoitukset ovat yhdessä yrityksessä. | Yrityskohtainen heikko uutinen voi osua koko sijoitukseen. | Yhden yhtiön suuri sijoitus on jo itsessään hajautettu.
Vaihtuvakorkoisen lainan viitekorko nousee. | Lainan korkokustannus voi nousta koron seuraavassa tarkistuksessa. | Vaihtuvakorkoisen lainan kustannus ei voi muuttua.
Sijoittaja hajauttaa eri toimialoille. | Hajautus vähentää kohdekohtaista riskiä, vaikka markkinariski jää. | Hajautus takaa, ettei sijoittaja voi koskaan menettää rahaa.`,
    `Aineisto A · Kuvitteellinen kotitalous
Tuloja on 2 300 euroa kuussa. Välttämättömiin menoihin kuluu 1 800 euroa ennen lainanhoitoa. Säästöjä on 900 euroa.

Aineisto B · Kuvitteelliset vaihtoehdot
Laina 1 on kiinteäkorkoinen 24 kuukauden ajan. Laina 2 on viitekorkoon sidottu. Säästövaihtoehdot ovat nostettavissa oleva pankkitalletus ja laajasti hajautettu osakerahasto.`);

  topic('yritysrahoitus',
    'Vertaa velkarahoitusta, oman pääoman hankkimista ja tulorahoitusta kasvuyrityksen näkökulmasta. Arvioi, mitä riskeille ja omistajien määräysvallalle tapahtuu.',
    'Selitä, miksi lainan korko ja lyhennykset voivat aiheuttaa ongelmia myös kannattavalle yritykselle.',
    `oma pääoma | Omistajien sijoitukset ja yritykseen kertynyt oma rahoitus.
vieras pääoma | Takaisin maksettava rahoitus, esimerkiksi pankkilaina.
tulorahoitus | Toiminnasta syntyvä rahoitus käytetään yrityksen menoihin tai investointeihin.
vakuus | Lainanantajan saatavan turvaksi asetettu omaisuus tai muu järjestely.
kassavirta | Rahatulojen ja rahamenojen liike tiettynä ajanjaksona.`,
    `Yritys ottaa uuden osakkaan. | Omistus voi jakautua uudelleen ja määräysvalta muuttua. | Uusi osakas saa vain korkoa eikä omistukseen voi tulla muutosta.
Yrityksellä on voitollista myyntiä pitkillä maksuajoilla. | Laskujen odotus voi aiheuttaa kassavajeen. | Kirjanpidollinen voitto takaa aina, että kassassa on heti käteistä.
Pankkilainan korko nousee. | Korkomenojen kasvu voi heikentää velanhoitokykyä. | Pankkilainan korkokulun nousu kasvattaa yrityksen kassaan jäävää rahaa.
Vanha omistaja ei halua jakaa päätösvaltaa. | Tulorahoitus voi tukea tavoitetta, jos yrityksellä on siihen varaa. | Tulorahoitus edellyttää aina ulkopuolista osakasta.
Kassa riittää arjen menoihin, mutta yritys suunnittelee isoa investointia. | Arvioon kuuluvat investoinnin arvioidut tuotot ja rahoituksen hinta. | Hetkellinen kassan riittävyys osoittaa ison investoinnin kannattavuuden.`);

  topic('valuuttakurssit',
    'Erittele, miten euron heikkeneminen voi vaikuttaa vientiyritykseen, tuontiraaka-aineita käyttävään yritykseen ja kuluttajaan. Arvioi myös, miksi vaikutus ei ole välitön eikä yksiselitteinen.',
    'Selitä, miten euron heikkeneminen vaikuttaa dollarilla hinnoitellun tuotteen eurohintaan, jos dollarimääräinen hinta pysyy samana.',
    `valuuttakurssi | Yhden valuutan hinta toisen valuutan yksiköissä.
valuutan heikkeneminen | Valuutan ostovoima suhteessa toiseen valuuttaan pienenee.
valuutan vahvistuminen | Valuutalla saa enemmän toista valuuttaa kuin aikaisemmin.
valuuttariski | Vaihtokurssin muutos voi muuttaa kassavirran arvoa.
euroalue | EU-maat, joiden yhteinen rahayksikkö on euro.`,
    `Euro heikkenee suhteessa dollariin. | Samalla euromäärällä saa aiempaa vähemmän dollareita. | Samalla euromäärällä saa aiempaa enemmän dollareita.
Tuontihinta pysyy dollareissa samana ja euro heikkenee. | Sama tuote maksaa euromääräisesti enemmän ennen muita muutoksia. | Sama tuote tulee euromääräisesti halvemmaksi aina, kun euro heikkenee.
Vientiyritys ostaa panoksia dollareilla. | Euron heikkeneminen voi kasvattaa panosten eurohintaa. | Panosten valuutta ei voi vaikuttaa vientiyrityksen kustannuksiin.
Suomalainen kuluttaja matkustaa toiseen euromaahan. | Euron kurssi suhteessa dollariin ei muuta eurojen lukumäärää euroalueen ostoksessa. | Euroalueen sisäiseen ostokseen sovelletaan aina euron ja dollarin vaihtokurssia.
Yritys on suojannut valuuttakurssinsa määräajaksi. | Sopimus voi viivästyttää kurssimuutoksen vaikutusta kassavirtaan. | Suojaus pakottaa kurssimuutoksen näkymään yrityksen kassassa heti.`);

  topic('suhdanteet-tyottomyys',
    'Arvioi aineiston perusteella, mitkä havainnot sopivat taantumaan ja mitkä viittaavat rakennetyöttömyyteen. Ehdota eri ongelmiin erilaisia politiikkakeinoja.',
    'Selitä, miten kysynnän väheneminen voi johtaa lomautuksiin, ja vertaa sitä osaamisen kohtaanto-ongelmaan.',
    `noususuhdanne | Taloudellinen toimeliaisuus vahvistuu suhteessa pidemmän ajan kehitykseen.
taantuma | Talouden toimeliaisuuden selvä, usealle toimialalle ulottuva heikkeneminen.
suhdannetyöttömyys | Työttömyys liittyy kokonaiskysynnän ja tuotannon tilapäiseen heikkouteen.
rakennetyöttömyys | Työnhakijoiden osaaminen, sijainti tai muu ominaisuus ei vastaa avoimia töitä.
finanssikriisi | Rahoitusjärjestelmän vakava häiriö, joka voi heijastua tuotantoon ja työllisyyteen.`,
    `Yritysten tilaukset vähenevät laajasti. | Kysynnän lasku voi lisätä suhdannetyöttömyyttä. | Tilapäinen tilausten väheneminen osoittaa aina pysyvän osaamisvajeen.
Avoimia töitä on, mutta ne edellyttävät uutta osaamista. | Täydennyskoulutus voi parantaa työnhakijoiden ja avoimien töiden kohtaamista. | Osaamisvajetta ei voida vähentää koulutuksella.
Pankit supistavat luotonantoaan kriisissä. | Maksukykyisenkin yrityksen investointi voi viivästyä. | Pankkien luotonannon heikkeneminen ei voi vaikuttaa reaalitalouteen.
Työttömyys kasvaa tuotannon elpyessä. | Työllisyys voi reagoida suhdanteisiin viiveellä. | Työttömyys laskee samana päivänä, kun tuotanto alkaa kasvaa.
Hinnat kallistuvat tuotannon supistuessa. | Tarjontahäiriö voi tuottaa sekä inflaatiota että heikkoa kasvua. | Tuotannon supistuminen tekee hinnankorotukset mahdottomiksi.`,
    `Aineisto A · Kuvitteellinen suhdannekuva
Vuodesta toiseen reaalinen tuotanto supistui 1,8 %, avointen työpaikkojen kokonaismäärä väheni 13 % ja työttömyysaste nousi 1,2 prosenttiyksikköä.

Aineisto B · Kuvitteellinen aluehavainto
Kahdessa kunnassa vanha tuotantolinja suljettiin. Uusia tehtäviä avautui naapurikunnassa, mutta niissä edellytetään eri alan tutkintoa.`);

  topic('ostovoima',
    'Arvioi inflaation vaikutuksia kahteen kotitalouteen, joiden menot ja tulot kehittyvät eri tavoin. Selitä myös, miten hidastuva inflaatio eroaa hintatason laskusta.',
    'Selitä, mitä ostovoimalle tapahtuu, jos palkka nousee 2 % ja oma ostoskori kallistuu 5 %.',
    `inflaatio | Yleisen hintatason nousu.
deflaatio | Yleisen hintatason lasku.
nimellistulo | Euroina ilmaistu tulo ennen hintatason muutoksen huomiointia.
reaalitulo | Tulon ostovoimaa kuvaava, hintatason vaikutuksesta puhdistettu tulo.
kuluttajahintaindeksi | Kuluttajien ostaman hyödykekorin hintakehitystä kuvaava indeksi.`,
    `Inflaatio laskee 6 prosentista 2 prosenttiin. | Hinnat nousevat edelleen hitaammin. | Keskimääräinen hintataso laski neljä prosenttia.
Palkat nousevat hintoja nopeammin. | Reaalipalkka yleensä kasvaa tällä vertailulla. | Reaalipalkka pienenee aina, kun hinnat nousevat.
Vuokralla ja omistusasunnossa asuvien menot poikkeavat. | Sama yleinen indeksi voi kuvata kotitalouksien kokemia muutoksia eri tarkkuudella. | Molempien kotitalouksien ostoskori kallistuu täsmälleen indeksin verran.
Yleinen hintataso laskee. | Deflaatio voi kasvattaa nimellisesti kiinteän velan reaaliarvoa. | Deflaatio pienentää kaikkien kiinteiden velkojen reaaliarvoa.
Kaksi kuukautta verrataan toisiinsa. | Kuukausimuutos on erotettava vertailusta edellisen vuoden samaan kuukauteen. | Kuukausimuutos ja vuosimuutos ovat aina sama prosenttiluku.`);

  topic('finanssipolitiikka',
    'Valtio harkitsee veronalennusta ja julkisen investoinnin aikaistamista taantumassa. Vertaa keinojen vaikutuksia kysyntään, työllisyyteen ja budjettiin. Käsittele myös viiveitä ja tarjontarajoitteita.',
    'Selitä, miksi verotulojen lasku voi syventää alijäämää taantumassa ilman uutta päätöstä.',
    `finanssipolitiikka | Talouteen vaikuttaminen julkisilla menoilla, veroilla ja tulonsiirroilla.
elvytys | Toimet, jotka tukevat kysyntää ja taloudellista toimeliaisuutta esimerkiksi taantumassa.
automaattinen vakauttaja | Verojen ja etuuksien muutos suhdanteen mukana ilman uutta erillistä päätöstä.
kerroinvaikutus | Alkuperäinen meno- tai tulomuutos aiheuttaa uusia muutoksia muiden kysynnän kautta.
julkinen investointi | Julkisen sektorin meno, jolla lisätään pitkäaikaista toimintakykyä.`,
    `Työttömyys kasvaa ilman uutta lakia. | Verotulot voivat pienentyä ja työttömyysmenot kasvaa automaattisesti. | Työttömyys voi muuttaa budjettia vain uuden lain jälkeen.
Rakentamisessa on paljon vapaata kapasiteettia. | Hanke voi lisätä tuotantoa helpommin kuin täystyöllisyydessä. | Käyttämätön kapasiteetti estää investoinnin työllisyysvaikutuksen.
Valtio alentaa tuloverotusta. | Vaikutus kysyntään riippuu siitä, miten paljon lisätuloa kulutetaan. | Kaikki veronalennuksesta jäävä raha muuttuu aina välittömästi kulutukseksi.
Julkinen hanke riippuu luvista ja kilpailutuksesta. | Toteutusviive voi muuttaa suhdannevaikutusta. | Hankkeella on täysi vaikutus samana päivänä kuin siitä päätetään.
Päätöksellä lisätään julkisia menoja. | Vaikutus velkaan riippuu myös rahoitustavasta ja muista vaikutuksista. | Menojen lisäys pienentää julkista velkaa kaikissa tilanteissa.`);

  topic('rahapolitiikka',
    'Arvioi aineistojen perusteella koron noston ja laskun mahdollisia vaikutuksia velallisiin, yritysten investointeihin ja inflaatioon. Selitä, miksi vaikutukset näkyvät eri aikaan.',
    'Selitä, miten ohjauskoron muutos voi vaikuttaa asuntolainaan ja kotitalouden kulutukseen koron tarkistuspäivän kautta.',
    `ohjauskorko | Keskuspankin käyttämä korkotaso, jolla ohjataan rahamarkkinoita.
viitekorko | Lainasopimuksessa käytettävä vaihtuva korkoperuste.
korkomarginaali | Pankin sopimuksessa ilmoittama viitekoron päälle lisättävä osa.
hintavakaus | Hintatason ennakoitava kehitys, jota keskuspankki tavoittelee.
rahapolitiikan välittyminen | Keskuspankin päätösten vaikutusten kulku rahoitusoloihin ja reaalitalouteen.`,
    `Keskuspankki nostaa ohjauskorkoa. | Markkinakorot ja lainarahoituksen kustannus voivat nousta. | Ohjauskoron nosto alentaa kaikkien lainojen korkoa.
Lainan viitekorko tarkistetaan kerran vuodessa. | Vaikutus velalliselle voi toteutua vasta tarkistuspäivänä. | Ohjauskoron muutos muuttaa vuosittain tarkistettavan lainan ehtoja heti.
Korot laskevat, mutta yritys odottaa heikkoa kysyntää. | Haastavat myyntinäkymät voivat estää investoinnin halvemmasta rahoituksesta huolimatta. | Yksi koronlasku pakottaa kaikki yritykset investoimaan.
Energiapula nostaa hintoja. | Korko voi vaikuttaa kysyntään, mutta ei tuota suoraan lisää energiaa. | Ohjauskoron nosto lisää suoraan energian tuotantokapasiteettia.
Velallinen maksaa suuremman korkoerän. | Muuhun kulutukseen voi jäädä vähemmän rahaa. | Suurempi korkoerä lisää automaattisesti muuhun kulutukseen jääviä tuloja.`,
    `Aineisto A · Kuvitteelliset lainat
Kotitaloudella A on vuoden välein tarkistettava viitekorko, ja koron tarkistus on ensi kuussa. Kotitaloudella B on vielä kaksi vuotta kiinteä korko.

Aineisto B · Kuvitteellinen yrityskysely
Yritys X lykkää investointia kalliimman lainan vuoksi. Yritys Y lykkää investointia, koska uusien tilausten määrä on laskenut.`);

  topic('suomen-talouden-kehitys',
    'Vertaile teollistumisen ja digitalisaation vaikutuksia Suomen tuotantoon, työmarkkinoihin ja alueisiin. Arvioi, miten väestön ikääntyminen ja vihreä siirtymä voivat muuttaa seuraavaa rakennemuutosta.',
    'Selitä, miten jalostusarvon nousu ja tuottavuus voivat vaikuttaa Suomen vientiin ilman työtuntien lisäämistä.',
    `rakennemuutos | Tuotannon, työn tai toimialojen suhteellisen painon pitkäaikainen muutos.
jalostusarvo | Tuotoksen arvon ja siinä käytettyjen välituotteiden arvon erotus.
vientikilpailukyky | Kyky pärjätä ulkomaisilla markkinoilla esimerkiksi hinnan, laadun ja osaamisen avulla.
työikäinen väestö | Sovittuun työikäisten ikäryhmään kuuluva väestö.
vihreä siirtymä | Siirtymä vähäpäästöisempään ja luonnonvaroja säästävämpään talouteen.`,
    `Palvelujen osuus työllisyydestä kasvaa. | Toimialojen paino muuttuu, vaikka teollisuustuotanto ei välttämättä supistu. | Palvelutyön kasvu tarkoittaa aina teollisuuden tuotannon laskua.
Vientituote paranee, mutta hinta pysyy ennallaan. | Laatu voi tukea kilpailukykyä ilman hinnan alentamista. | Vientikilpailukyky määräytyy vain hinnasta.
Työikäinen väestö vähenee. | Kasvumahdollisuuksiin vaikuttavat myös työllisyys ja tuottavuus. | Väestömuutos määrää tulevan talouskasvun täysin.
Toimiala investoi vähäpäästöiseen tekniikkaan. | Investointi voi avata vientimarkkinoita mutta myös vaatia uutta osaamista. | Vihreällä siirtymällä ei voi olla mitään vaikutuksia työmarkkinoihin.
Tavaran arvo nousee jalostuksessa. | Kotimaahan jäävään arvonlisään vaikuttaa myös välipanosten arvo. | Bruttoviennin arvo kertoo täsmälleen kotimaisen arvonlisän.`);
})();
