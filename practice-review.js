(() => {
  const {topic} = window.YHExerciseBank;

  topic('yo-kokeen-vastaustekniikka',
    'Arvioi aineiston kahden vastauksen onnistumista tehtävässä ”Vertaile keinoja, joilla kunta voi edistää nuorten työllisyyttä”. Erittele yksi vahvuus ja yksi puute kummassakin. Suunnittele kolmas, perustellumpi vastaustapa.',
    'Kirjoita yksi perusteltu kappale siitä, millä ehdolla kesätyöseteli voi auttaa nuorta työllistymään.',
    `käskyverbi | Tehtävän osa, joka ohjaa, millaisen toiminnan vastaajalta odotetaan.
aineistohavainto | Aineistosta suoraan tunnistettava ja osoitettava tieto.
johtopäätös | Havainnoista ja perusteluista johdettu tulkinta tai ratkaisu.
vasta-argumentti | Perusteltu näkökohta, joka haastaa alkuperäisen väitteen tai rajaa sen pätevyyttä.
hyvän vastauksen piirteet | YTL:n kuvaus vastauksessa arvioitavista, tehtävän kannalta olennaisista piirteistä.`,
    `Tehtävän käskyverbi on vertaile. | Tutki yhtäläisyyksiä ja eroja samojen vertailuperusteiden avulla. | Luettele vain ensimmäisen vaihtoehdon ominaisuuksia.
Tilastossa kaksi ilmiötä muuttuu samaan suuntaan. | Samanaikainen muutos ei yksin osoita syy-yhteyttä. | Kaksi samaan suuntaan muuttuvaa lukua todistaa syy-yhteyden.
Tehtävänanto edellyttää kahta aineistoa. | Yhdistä molemmat päätelmään ja erittele, mitä kumpikin osoittaa. | Aineistojen otsikoiden mainitseminen riittää aineiston hyödyntämiseen.
Vastaus sisältää pitkän luettelon käsitteitä. | Kytke käsitteet asiaan ja selitä niiden merkitys. | Käsitteitä ei tarvitse soveltaa, jos niiden määrä on riittävän suuri.
Arvioit vanhaa yo-tehtävää. | Ota huomioon juuri sen tehtävän lopulliset hyvän vastauksen piirteet. | Käytä aina samasta aiheesta tekemäsi toisen esseen pisteytystä.`,
    `Aineisto A · Kuvitteellinen vastauskatkelma
”Kesätyöseteli pienentää työnantajan kustannusta. Kunnan työllistämisyksikkö antaa neuvoja. Molemmat auttavat.”

Aineisto B · Kuvitteellinen vastauskatkelma
”Seteli voi luoda lisää paikkoja, jos työnantaja palkkaisi tuen ansiosta muuten palkkaamatta jäävän nuoren. Neuvonta taas voi helpottaa työnhakua nuorelle, jolla ei vielä ole verkostoja. Vaikutus riippuu siitä, onko alueella avoimia paikkoja.”`);

  topic('kertaus-yh01',
    'Arvioi, miten nuori voi vaikuttaa kunnan palvelujen turvaamiseen tilanteessa, jossa väestö ikääntyy ja veropohja heikkenee. Yhdistä demokratia, oikeusvaltio ja hyvinvointimalli.',
    'Selitä, miten palveluverkon käytännön muutosta voi arvioida yhdenvertaisuuden näkökulmasta.',
    `veropohja | Tulot ja muut verotettavat kohteet, joista verot kertyvät.
osallisuus | Mahdollisuus kuulua yhteisöön, osallistua ja vaikuttaa.
yhdenvertaisuus | Vertailukelpoisten ihmisten tasapuolinen kohtelu ja syrjinnän ehkäisy.
edustuksellisuus | Päätöksentekijät valitaan edustamaan äänestäjiä.
palveluverkko | Palvelupisteiden sijainnit ja palvelujen järjestämistavat muodostavat kokonaisuuden.`,
    `Nuori ei vielä äänestä kuntavaaleissa. | Hän voi silti vaikuttaa esimerkiksi nuorisovaltuustossa. | Äänioikeuden puuttuminen estää kaiken yhteiskunnallisen vaikuttamisen.
Kunnan veropohja kapenee ja väestö ikääntyy. | Rahoituksen ja muuttuvan palvelutarpeen yhteys on arvioitava yhdessä. | Ikääntyminen määrää verotulot ilman tietoa työllisyydestä.
Lähipalvelu siirtyy kauemmas. | Saavutettavuuden muutos voi koskea eri asukkaita eri tavoin. | Kaikki asukkaat ovat samassa asemassa, jos vuotuinen budjetti ei muutu.
Päätöksestä tuodaan esiin laskelmia. | Kuntalainen voi tarkistaa oletuksia ja vaikuttaa valmistelussa. | Laskelmien esittäminen poistaa arvovalinnat päätöksenteosta.
Kunta ja hyvinvointialue keskustelevat yhteistyöstä. | Kummankin toimivalta ja asukasvaikutukset on erotettava. | Asukaspäätöksissä kunta ja hyvinvointialue ovat aina sama organisaatio.`);

  topic('kertaus-yh02',
    'Analysoi aineiston perusteella, miten korkojen, hintojen ja palkkojen muutos vaikuttaa kulutukseen, yrityksiin ja verotuloihin. Erota nimelliset muutokset reaalisista ja arvioi vaikutusten viiveitä.',
    'Selitä, miksi vähenevä kulutus voi hiljentää yritysten investointeja ja samalla vaikuttaa valtion verotuloihin.',
    `kokonaiskysyntä | Kotitalouksien, yritysten, julkisen sektorin ja ulkomaankaupan kysynnän kokonaisuus.
ostovoima | Kuinka paljon hyödykkeitä rahalla voi hankkia.
veropohja | Verotettavien tulojen, ostojen ja muiden kohteiden joukko.
suhdannetyöttömyys | Työttömyys, jota aiheuttaa kokonaiskysynnän ja tuotannon tilapäinen heikkous.
tarjontashokki | Äkillinen muutos tuotannon kustannuksissa tai tuotantomahdollisuuksissa.`,
    `Palkka kasvaa vähemmän kuin hinnat. | Palkan reaalinen ostovoima heikkenee. | Mikä tahansa nimellispalkan korotus parantaa ostovoimaa.
Vaihtuvakorkoisen lainan korko nousee. | Kotitalouden muuhun kulutukseen voi jäädä vähemmän rahaa. | Suuremmat korkomenot kasvattavat automaattisesti käytettävissä olevaa ostovoimaa.
Yritysten asiakkaat lykkäävät ostoksia. | Investointeja voidaan lykätä, vaikka rahoitusta olisi saatavilla. | Investoinnit eivät voi reagoida asiakkaiden kysyntään.
Energia kallistuu tuontihäiriön jälkeen. | Kyse voi olla tuotantokustannuksia nostavasta tarjontashokista. | Hinnannousu todistaa, ettei tarjonnassa voi olla häiriötä.
Kulutus pienenee. | Verotulojen kehitykseen vaikuttavat ostojen määrä, hinnat ja verokannat. | Kulutuksen väheneminen jättää verotulot aina ennalleen.`,
    `Aineisto A · Kuvitteellinen kotitalouskatsaus
Palkat nousivat 2 %, kuluttajahinnat 4 % ja vaihtuvien lainojen keskimääräinen korko 1,5 prosenttiyksikköä.

Aineisto B · Kuvitteellinen yrityskysely
Vastaajista kolmannes ilmoitti lykkäävänsä investointia heikon kysynnän takia. Osalla asiakkaista lainakorko on vielä kiinteä.`);

  topic('kertaus-yh03',
    'Erittele, miten EU, jäsenmaa ja kansainväliset järjestöt voivat yhdessä hallita rajat ylittävää energia- tai turvallisuushäiriötä. Vertaa nopeita kriisitoimia ja pitkän ajan päätöksiä.',
    'Selitä, miksi Suomen vaikutusmahdollisuudet sisämarkkinoiden säännöissä ovat sidoksissa EU:n yhteiseen päätöksentekoon.',
    `keskinäisriippuvuus | Kahden tai useamman toimijan mahdollisuudet riippuvat vastavuoroisesti toisistaan.
toissijaisuus | Jaetun toimivallan asioissa arvioidaan, saako EU-taso tavoitteet paremmin toteutettua.
sisämarkkinat | Yhteinen alue tavaroiden, palvelujen, ihmisten ja pääomien liikkumiselle.
huoltovarmuus | Välttämättömän tuotannon ja palvelujen jatkuvuuden turvaaminen häiriöissä.
EU:n neuvosto | Jäsenmaiden ministereistä koostuva toimielin.`,
    `Energiahäiriö ylittää jäsenmaiden rajat. | Kansallisen varautumisen lisäksi tarvitaan usein rajat ylittävää koordinaatiota. | Yhteinen infrastruktuuri tekee yhteistyöstä tarpeetonta.
Komissio valmistelee uutta hankintasääntöä. | Suomen vaikuttaminen voi alkaa ennen virallista päätöstä. | Suomi voi vaikuttaa ehdotukseen vasta sen tultua voimaan.
Yritys hajauttaa energianhankintaa. | Hajautus voi vahvistaa huoltovarmuutta, mutta myös kustannukset pitää punnita. | Hankintojen hajauttaminen on aina täysin maksutonta.
Jäsenmaiden ministerit neuvottelevat ehdotuksesta. | Kyse voi olla EU:n neuvoston lainsäädäntötyöstä. | Kyse on aina Eurooppa-neuvostosta, koska kokouksessa on jäsenmaiden edustajia.
Yhteisen kriisin kustannukset jakautuvat epätasaisesti. | Yhteistyö voi edellyttää kustannusten ja hyötyjen jakamisesta sopimista. | Yhteinen tavoite takaa kustannusten tasaisen jakautumisen.`);

  topic('kertaus-yh04',
    'Erittele, miten oikeustapausta arvioidaan tilanteessa, jossa nuori ostaa verkosta työntekoon tarvitsemansa laitteen, laite osoittautuu vialliseksi ja työnantaja kieltäytyy sovitusta korvauksesta. Erota sopimukset, osapuolet ja oikeussuojakeinot.',
    'Selitä, miten erotat oikeustapauksessa merkitykselliset tosiseikat osapuolten mielipiteistä ja liität ne sovellettavaan sääntöön.',
    `tosiseikka | Tapahtuma tai olosuhde, jolla voi olla merkitystä oikeudellisen säännön soveltamisessa.
toimivalta | Oikeus käsitellä tai ratkaista asia lain mukaisena toimijana.
näyttö | Tieto tai todistusaineisto, jolla pyritään osoittamaan väitteen paikkansapitävyys.
reklamaatio | Virheestä ja vaatimuksesta ilmoittaminen sopimuskumppanille.
muutoksenhaku | Menettely, jolla pyritään muuttamaan tehtyä ratkaisua.`,
    `Yhdessä tilanteessa on useita sopimuksia. | Osapuolet ja sovellettavat säännöt on eriteltävä vaatimus kerrallaan. | Yhden sopimuksen ehdot sitovat automaattisesti kaikkia tilanteessa mainittuja.
Toinen osapuoli esittää kirjallisia viestejä. | Viestit voivat auttaa selvittämään, mitä sovittiin. | Kirjalliset viestit eivät voi toimia näyttönä.
Tapaukseen sopii yleinen sääntö ja yksityiskohtaisempi säännös. | On selvitettävä, mitä erityissäännöstä tapaukseen sovelletaan. | Säännön yksityiskohtaisuus ei voi vaikuttaa sen soveltamiseen.
Myyjän tuotevirhe ja työnantajan korvaus riitautuvat. | On tutkittava erikseen, kenen velvollisuutta kukin vaatimus koskee. | Työnantajan maksukiista ratkaisee automaattisesti myyjän virhevastuun.
Osapuoli pitää ratkaisua epäoikeudenmukaisena. | Oikeudellinen arvio tarvitsee sekä sovellettavan säännön että tapauksen tosiseikat. | Reiluuden kokemus yksin korvaa aina oikeuslähteiden käytön.`);

  topic('vero-ja-valta',
    'Arvioi aineistojen veroehdotusta päätöksenteon, tulonjaon, julkisten tulojen ja ohjausvaikutuksen kannalta. Erittele, mitä laskelmat kertovat ja mitä tietoa niistä puuttuu.',
    'Selitä, miksi veron käyttäytymisvaikutus ja verotuotto voivat vetää eri suuntiin.',
    `veropohja | Verotettavien kohteiden määrä ja rakenne.
ohjausvaikutus | Vero tai muu kannustin muuttaa valintoja.
tulonjako | Tulojen jakautuminen ihmisten tai ryhmien kesken.
eduskunnan budjettivalta | Eduskunta päättää valtion talousarviosta.
veron kohtaanto | Kuvaa, kenen maksettavaksi veron taloudellinen rasitus lopulta jää.`,
    `Yritys tilittää veron valtiolle. | Veron kustannus voi jakautua yrityksen ja asiakkaan kesken. | Vero rasittaa aina kokonaan sitä, joka tilittää sen.
Verolla halutaan vähentää kulutusta. | Veropohja voi supistua, jos käyttäytyminen muuttuu odotetusti. | Vahva ohjausvaikutus takaa laskennallisen tuoton täysimääräisesti.
Veron tuotto perustuu myyntimääräennusteeseen. | Ennusteessa on huomioitava kysynnän mahdollinen muutos. | Myyntimäärän muutoksella ei voi olla merkitystä tuottoon.
Kuluttajilla on erilaiset mahdollisuudet välttää verollinen tuote. | Vaikutus tulonjakoon voi erota ryhmien välillä. | Sama vero tuoteyksikölle tekee tulonjakovaikutuksesta aina saman.
Lakiesitys on menossa valtiovarainvaliokuntaan. | Valiokunnan valmistelu ja eduskunnan päätös ovat eri vaiheita. | Valiokunnan käsittely tekee veroista heti voimassa olevan lain.`,
    `Aineisto A · Kuvitteellinen ehdotus
Kertakäyttöisestä pakkauksesta maksetaan 0,20 euron vero. Veron tavoite on vähentää pakkauksia. Ennen muutosta pakkauksia myydään miljoona vuodessa.

Aineisto B · Kuvitteellinen kuluttajakysely
A-ryhmä ostaa useita valmiiksi pakattuja tuotteita ja löytää vain vähän korvaavia vaihtoehtoja. B-ryhmä voi käyttää useimmissa ostoissa omaa astiaa.`);

  topic('rajat-ylittava-kauppa',
    'Vertaile verkkokaupan rajat ylittävää ostamista, myyjän toimitusaluetta ja kuluttajan oikeussuojakeinoja. Arvioi, miksi yhteiset markkinat eivät yksin poista riitoja.',
    'Selitä, miksi tuotteen ostamisen este ja toimitusalueen rajaus ovat eri kysymyksiä.',
    `sisämarkkinat | Yhteinen markkina-alue, jolla pyritään turvaamaan neljä vapautta.
maarajoitus | Käytäntö, joka erottelee verkkoasiakkaita asuinmaan, sijainnin tai kansalaisuuden perusteella.
kuluttajansuoja | Säännöt, joilla turvataan kuluttajan oikeudet suhteessa elinkeinonharjoittajaan.
toimitusalue | Alue, jolle kauppa tarjoaa tuotteen toimitusta.
etämyynti | Kauppa tai muu sopimus tehdään ilman osapuolten yhtäaikaista läsnäoloa.`,
    `Kauppa toimittaa vain omaan maahansa. | Toimitusalue ja toisen jäsenmaan asiakkaan mahdollisuus ostaa samoin ehdoin on arvioitava erikseen. | Jokaisen verkkokaupan on toimitettava kaikkialle EU-alueelle.
Asiakas haluaa noutaa muuten ehdot täyttävän tuotteen. | Asiakkaan asuinpaikka ei yleensä yksin oikeuta torjumaan ostosta. | Asuinpaikka riittää aina ostosta kieltäytymiseen.
Kuluttaja havaitsee vian rajat ylittävässä ostoksessa. | Hänen kannattaa selvittää myyjälle tehtävä reklamaatio ja sovellettavat ehdot. | Rajat ylittävä osto poistaa myyjän vastuun tuotteesta.
Verkkokauppa kertoo ennakkoon toimitustavan. | Ehto auttaa arvioimaan sopimusta, mutta se ei ohita pakottavaa kuluttajansuojaa. | Kaupan ehdot ohittavat aina pakottavat kuluttajansuojasäännöt.
Ostaja vertaa kahta EU-kauppaa. | Hintaa, toimitusta ja palautusta on järkevää verrata erikseen. | Yhteiset markkinat tarkoittavat, että kaikki kauppojen ehdot ovat identtisiä.`);

  topic('kauppapolitiikka',
    'Arvioi aineiston tuontitullin etuja ja haittoja kolmelle ryhmälle. Pohdi myös, miten EU:n yhteinen kauppapolitiikka ja kansainväliset säännöt rajaavat Suomen vaihtoehtoja.',
    'Selitä, miten tuontitulli voi suojata yhtä kotimaista yritystä ja nostaa toisen kustannuksia.',
    `tulli | Tuonnin tai harvemmin viennin yhteydessä perittävä maksu.
protektionismi | Kotimaisen tuotannon suojeleminen ulkomaiselta kilpailulta esimerkiksi tulleilla.
vapaakauppasopimus | Sopimus, jolla poistetaan tai vähennetään osapuolten keskinäisiä kaupan esteitä.
kaupan este | Sääntö tai käytäntö, joka vaikeuttaa tavaran tai palvelun kansainvälistä kauppaa.
yhteinen kauppapolitiikka | EU:n toimivaltaa koskeva yhteinen linja ulkopuoliseen kauppaan ja kauppasopimuksiin.`,
    `Tuontiteräksestä peritään tulli. | Kotimainen teräksen valmistaja voi hyötyä, mutta terästä käyttävä yritys kärsiä. | Tuontitulli auttaa automaattisesti kaikkia kotimaisia yrityksiä.
EU tekee kauppasopimuksen. | Suomi osallistuu kannan muodostamiseen unionin jäsenenä. | Suomi voi päättää EU:n ulkotulleista yksin.
Tullin käyttö nostaa tuontihintaa. | Vaikutus kuluttajan hintaan riippuu myös kilpailusta ja hinnankorotuksen siirtymisestä. | Tullin suuruus kertoo aina tarkasti jokaisen tuotteen vähittäishinnan nousun.
Kauppakumppani reagoi vastatoimella. | Kotimainen viejä voi kohdata uusiakin kustannuksia. | Kauppatoimien vaikutukset päättyvät aina tullin asettaneen maan rajalle.
Tulli suojaa uutta toimialaa lyhyellä aikavälillä. | Pitkän ajan arvioon kuuluvat myös kilpailu ja tuottavuuskannusteet. | Lyhyen aikavälin hyöty todistaa politiikan olevan pysyvästi tehokasta.`,
    `Aineisto A · Kuvitteellinen yritysnäkymä
Kotimainen terästehdas työllistää alueella 180 henkilöä. Paikallinen konepaja työllistää 90 henkilöä ja tarvitsee paljon tuontiterästä. Tuontiteräs on tällä hetkellä kotimaista halvempaa.`);
})();
