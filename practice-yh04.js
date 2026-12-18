(() => {
  const {topic} = window.YHExerciseBank;

  topic('oikeusjarjestys-oikeuslahteet',
    'Vertaa aineistoissa esitettyjen väitteiden oikeudellista painoarvoa. Erittele, mitä sääntöä, versiota ja mahdollisia ratkaisuja selvittäisit ennen perusteltua ratkaisua.',
    'Selitä, miksi lain pykälän mainitseminen ei yksin riitä oikeustapauksen ratkaisemiseen.',
    `säädöshierarkia | Sääntöjen keskinäinen asema, esimerkiksi lain ja asetuksen suhde.
oikeuslähde | Aineisto, jota käytetään oikeudellisen ratkaisun perustelemiseen.
oikeuskäytäntö | Tuomioistuinten ratkaisut ja niistä ilmenevät tulkintalinjat.
julkisoikeus | Oikeudenalat, joissa on tyypillisesti kyse julkisen vallan toiminnasta tai suhteesta yksilöön.
yksityisoikeus | Oikeudenalat, joissa on tyypillisesti kyse yksityisten välisistä suhteista.`,
    `Asetuksen ja lain välille epäillään ristiriitaa. | Säädösten asema hierarkiassa ja sovellettava laki on tarkistettava. | Asetus voi aina syrjäyttää lain.
Tapauksessa siteerataan vanhaa pykälää. | Selvitä, mikä sääntö oli voimassa tapahtumahetkellä ja soveltuuko siirtymäsäännös. | Vanhin verkosta löytyvä lain kohta ratkaisee asian.
Verkossa väitetään, että oma menettely oli sallittu. | Väite on verrattava oikeuslähteisiin ja tapauksen tietoihin. | Verkkokeskustelu sitoo tuomioistuinta samalla tavalla kuin sovellettava laki.
Kaksi tapausta näyttävät samankaltaisilta. | Tosiseikkojen erot voivat muuttaa sitä, miten samaa sääntöä sovelletaan. | Yksittäinen yhteinen piirre takaa saman oikeudellisen lopputuloksen.
Paikallisen toimijan ohje poikkeaa kansallisesta laista. | Ohjeen toimivaltaa ja asemaa on arvioitava suhteessa lakiin. | Paikallisen toimijan oma ohje ohittaa aina kansallisen lain.`,
    `Aineisto A · Kuvitteellinen viranomaisohje
”Hakemukseen toivotaan tositteet kolmelta viime kuukaudelta. Hakemuksia käsitellään saapumisjärjestyksessä.”

Aineisto B · Kuvitteellinen väite ryhmäkeskustelussa
”Ystäväni hakemus käsiteltiin kahdella tositteella. Siksi viranomaisen on hyväksyttävä jokainen hakemus, jossa on kaksi tositetta.”`);

  topic('sopimus-ja-oikeustoimet',
    'Arvioi aineiston perusteella, mitä tarjouksesta, hyväksynnästä ja valtuutuksesta pitäisi selvittää ennen kuin sopimuksen sitovuudesta voi päätellä mitään. Perustele eri lopputulokset.',
    'Selitä, miksi valtuutus voi rajata sitä, millaisia sopimuksia toinen ihminen saa tehdä puolestasi.',
    `oikeuskelpoisuus | Kyky olla oikeuksien ja velvollisuuksien haltijana.
oikeustoimikelpoisuus | Kyky tehdä itsenäisesti sitovia oikeustoimia.
valtuutus | Toiselle annettu oikeus toimia valtuuttajan puolesta valtuuden rajoissa.
tarjous | Riittävän määrätty ehdotus sopimuksen tekemisestä.
sopimuksen sovittelu | Kohtuutonta ehtoa voidaan edellytysten täyttyessä muuttaa tai se voidaan jättää huomioimatta.`,
    `Valtuutettu ylittää saamansa valtuuden. | Sitovuutta arvioidaan valtuutuksen sisällön ja olosuhteiden perusteella. | Valtuutettu sitoo päämiehen aina riippumatta saamistaan oikeuksista.
Ostaja vastaa tietyllä hinnalla tehtyyn tarjoukseen omalla alemmalla hinnallaan. | Vastaus voi olla vastatarjous. | Vastatarjous hyväksyy ehdottomasti alkuperäisen hinnan.
Kaksi henkilöä väittää tehneensä suullisen sopimuksen. | Suullinen sopimus voi olla pätevä, mutta sovitut ehdot voivat olla vaikeita näyttää. | Kaikki suulliset sopimukset ovat pätemättömiä.
Alaikäinen tekee kalliin luottokaupan. | Hänen oikeutensa tehdä sopimus on arvioitava tapauskohtaisesti. | Kaikki alaikäisen tekemät kaupat ovat automaattisesti yhtä sitovia kuin täysi-ikäisen.
Sopimusehto vaikuttaa poikkeuksellisen kohtuuttomalta. | Selvitä ensin sovellettava sääntö ja sovittelun edellytykset. | Allekirjoitus estää kaiken ehtojen kohtuullisuuden arvioinnin.`,
    `Aineisto A · Kuvitteelliset viestit
Myyjä: ”Myyn pyörän 240 eurolla. Vastaa perjantaihin mennessä.” Ostaja: ”Tarjoan 200 euroa.” Myyjä ei vastaa.

Aineisto B · Kuvitteellinen valtuutustilanne
Ostajan ystävä menee lauantaina hakemaan pyörää ja sanoo voivansa hyväksyä 240 euron hinnan ostajan puolesta. Ostaja oli pyytänyt ystävää vain katsomaan pyörää.`);

  topic('yksilon-oikeudet-ja-tietosuoja',
    'Arvioi aineiston perusteella, miten sananvapaus, yksityisyys ja yhdenvertaisuus vaikuttavat tilanteeseen. Perustele, mitä tiedon käsittelijän pitäisi selvittää etukäteen.',
    'Selitä, miksi henkilötietoja kerätessä on määriteltävä käyttötarkoitus ja rajattava tietojen määrä.',
    `perusoikeus | Suomen perustuslaissa turvattu yksilön oikeus.
ihmisoikeus | Kansainvälisessä ihmisoikeusjärjestelmässä tunnustettu oikeus.
henkilötieto | Tieto, jonka perusteella henkilö voidaan tunnistaa suoraan tai välillisesti.
käyttötarkoitussidonnaisuus | Tietoja kerätään määriteltyä tarkoitusta varten ja jatkokäyttöä arvioidaan sen mukaan.
tietojen minimointi | Henkilötietoja kerätään ja käytetään tarpeellinen määrä määriteltyyn tarkoitukseen.`,
    `Yhdistys pyytää osallistujilta henkilötietoja. | Yhdistyksen on määriteltävä tarkoitus ja käsittelyn oikeusperuste. | Käyttäjältä voi kerätä mitä tahansa tietoja ilman käyttötarkoitusta.
Julkinen palvelu haluaa kerätä tiedon varmuuden vuoksi. | Tarpeellisuus on arvioitava etukäteen. | Varautuminen voi aina korvata tarpeellisuuden arvioinnin.
Kokouksesta julkaistaan tunnistettava kuva verkossa. | Sananvapautta ja yksityisyyttä arvioidaan tilanteen ja säännösten mukaan. | Sananvapaus tekee tunnistettavien kuvien julkaisemisesta aina rajoituksetonta.
Palvelu on käytettävissä vain puhelinsovelluksella. | On arvioitava, asettaako käytäntö jotkut ilman hyväksyttävää perustetta huonompaan asemaan. | Sama sovellus takaa tosiasiallisen yhdenvertaisuuden.
Tieto koskee tunnistettavaa henkilöä ilman nimeä. | Tieto voi silti olla henkilötieto. | Tieto on henkilötieto vain, jos henkilön koko nimi kirjoitetaan näkyviin.`,
    `Aineisto A · Kuvitteellinen käytäntö
Nuorisotila haluaa julkaista kävijöistä tunnistettavia kuvia sosiaalisessa mediassa ja kerätä sisäänkäynnillä kaikkien kävijöiden yhteystiedot.

Aineisto B · Kuvitteellinen palaute
Muutama nuori itse toivoo näkyvyyttä tapahtumalle. Toinen ei halua, että käynti tulee ulkopuolisten tietoon. Tilassa on myös nuoria, joilla ei ole älypuhelinta.`);

  topic('omistus-tekijanoikeus-vahinko',
    'Oppilas ostaa kuvan painotuotteena, julkaisee sen verkossa ja kadottaa lainatun valokuvakehyksen. Arvioi erikseen omistusoikeus, tekijänoikeus ja mahdollinen vahingonkorvausvastuu.',
    'Selitä, miksi fyysisen kappaleen ostaminen ei lähtökohtaisesti anna oikeutta julkaista teosta verkossa.',
    `omistusoikeus | Oikeus määrätä omistamastaan omaisuudesta lain asettamissa rajoissa.
tekijänoikeus | Suojatun teoksen tekijän oikeudet teoksen käyttämiseen ja tekijän nimeämiseen.
sitaattioikeus | Oikeus lainata julkistettua teosta hyvän tavan mukaisesti tarkoituksen edellyttämässä laajuudessa.
tuottamus | Huolimattomuus tai varomattomuus, joka voi perustaa vahingonkorvausvastuun.
syy-yhteys | Yhteys toiminnan ja väitetyn vahingon välillä.`,
    `Ostaja julkaisee ostetun taideteoksen kuvan verkossa. | Kappaleen omistus ei itsessään siirrä tekijänoikeutta. | Teoksen ostaminen siirtää automaattisesti kaikki käyttöoikeudet.
Vastuu edellyttää vahingon aiheutumista huolimattomuudesta. | On selvitettävä sekä huolimattomuus että yhteys vahinkoon. | Korvausvelvollisuus syntyy, vaikka teolla ei olisi mitään yhteyttä vahinkoon.
Esseessä lainataan julkistettua teosta. | Sitaatin on oltava tarkoituksen kannalta tarpeellinen ja lähde on ilmoitettava hyvän tavan mukaan. | Sitaattioikeus sallii minkä tahansa teoksen julkaisemisen kokonaisena.
Lainaesine vaurioituu. | Korvausvastuun arvioinnissa vaikuttavat tapahtumat, velvollisuudet ja mahdollinen tuottamus. | Korvaus perustuu aina vain uuden esineen kauppahintaan ilman muuta arviointia.
Vahingon kärsinyt vaatii hyvitystä. | Korvattavan vahingon laatu ja määrä on selvitettävä. | Kärsijä voi saada aina itse määräämänsä summan.`);

  topic('perheoikeus',
    'Vertaile avioliiton ja avoliiton päättymisen oikeusvaikutuksia. Erittele puolisoiden omaisuuteen, lapsen huoltoon, asumiseen, tapaamisiin ja elatukseen liittyvät kysymykset toisistaan.',
    'Selitä, miksi lapsen asuminen ja huolto ovat eri kysymyksiä vanhempien erotessa.',
    `avio-oikeus | Oikeus, joka voidaan ottaa huomioon puolisoiden omaisuutta ositettaessa, ellei sitä ole rajattu.
avioehto | Sopimus, jolla puolisot voivat rajata avio-oikeutta.
ositus | Puolisoiden omaisuussuhteiden selvittäminen avioliiton päättyessä tai sen muutoin tullessa ajankohtaiseksi.
lapsen huolto | Päätösvastuu lapsen henkilökohtaisista asioista.
elatus | Lapsen aineellisista tarpeista, kuten ruoasta ja asumisesta, huolehtiminen.`,
    `Avopari eroaa. | Avioliiton avio-oikeutta ei sovelleta avoliittoon sellaisenaan. | Avoliiton päätyttyä tehdään aina sama ositus kuin avioliiton päättyessä.
Lapsi asuu enimmäkseen toisen vanhemman luona. | Lapsella voi silti olla yhteishuolto. | Asuminen yhden vanhemman luona ratkaisee huollon aina yksin hänelle.
Puoliso omisti asunnon jo ennen avioliittoa. | Omistus ja avio-oikeuden mahdollinen vaikutus osituksessa on erotettava. | Avioliitto muuttaa kaikki puolisojen tavarat heti yhteisesti omistetuiksi.
Vanhemmat ovat eri mieltä tapaamisista. | Tapaamisten järjestämisen lähtökohta on lapsen etu. | Vanhemman oma toive ratkaisee lapsen edusta riippumatta.
Avioehto rajaa tiettyä omaisuutta. | Sisältö ja muotovaatimukset on arvioitava ennen päätelmää. | Jokainen vapaamuotoinen viesti on voimassa oleva avioehto.`);

  topic('periminen',
    'Erittele aineiston perusteella, miten kuolinpesän varat, velat, testamentti ja rintaperillisen lakiosa vaikuttavat jakoon. Selitä menettelyn järjestys ja avoimet tiedot.',
    'Selitä yhdellä esimerkillä, miten perillisen lakiosa eroaa lakimääräisestä perintöosasta.',
    `kuolinpesä | Vainajan varojen ja velkojen muodostama kokonaisuus.
perunkirjoitus | Menettely, jossa selvitetään muun muassa pesän osakkaat, varat ja velat.
testamentti | Määräys siitä, miten omaisuutta jaetaan kuoleman jälkeen.
rintaperillinen | Vainajan jälkeläinen, esimerkiksi lapsi.
lakiosa | Rintaperilliselle tietyin edellytyksin kuuluva puolet lakimääräisestä perintöosasta.`,
    `Vainajalla on velkaa ja omaisuutta. | Pesän velat on selvitettävä ennen jaettavan jäämistön määrittämistä. | Perintö jaetaan ennen kuin pesän velkoja tarvitsee huomioida.
Rintaperillinen saa lakimääräisenä osuutena 40 000 euroa. | Hänen lakiosansa on lähtökohtaisesti 20 000 euroa. | Hänen lakiosansa on aina sama kuin koko lakimääräinen perintöosa.
Testamentti sivuuttaa vainajan lapsen. | Lapsi voi tietyin edellytyksin vaatia lakiosaansa. | Testamentti voi aina poistaa lapsen lakiosan.
Pesän varat ja osakkaat on kirjattu perukirjaan. | Perukirja ei itsessään ole perinnönjako. | Perukirjan valmistuminen jakaa omaisuuden automaattisesti.
Puoliso kuolee ennen perinnönjakoa. | Lesken asema ja aviovarallisuussuhteet voivat vaikuttaa jaettavaan omaisuuteen. | Lesken asemaa ei oteta missään tilanteessa huomioon.`,
    `Aineisto A · Kuvitteellinen perukirjaluonnos
Vainaja oli naimaton. Omaisuutta on 100 000 euroa ja velkoja 20 000 euroa. Hänellä on kaksi lasta, A ja B.

Aineisto B · Kuvitteellinen testamentti
”Omaisuuteni on jaettava kokonaan ystävälleni.” Tehtävässä oletetaan testamentti muodollisesti päteväksi.`);

  topic('tyoehdot',
    'Selitä, miten työsopimus, sovellettava työehtosopimus ja laki vaikuttavat työntekijän ehtoihin. Käytä esimerkkeinä yhdestä palkkariidasta ja yhdestä työsuhteen päättymistilanteesta.',
    'Selitä, miksi suullinen työsopimus voi olla sitova, mutta kirjallinen sopimus helpottaa riidan selvittämistä.',
    `työsopimus | Sopimus työntekijän henkilökohtaisesta työstä työnantajan johdon ja valvonnan alaisena vastiketta vastaan.
työehtosopimus | Kollektiivinen sopimus esimerkiksi alan palkoista ja muista työehdoista.
yleissitovuus | Valtakunnallisen ja edustavan työehtosopimuksen vähimmäisehdot voivat sitoa myös järjestäytymätöntä työnantajaa.
irtisanominen | Työsopimuksen päättäminen siten, että se päättyy yleensä irtisanomisajan jälkeen.
purkaminen | Työsuhteen päättäminen välittömästi, jos siihen on laissa edellytetty peruste.`,
    `Työntekijä ja työnantaja sopivat alhaisemmasta palkasta. | Sovellettava työehtosopimus voi estää sen alle menevän palkan. | Henkilökohtainen sopimus ohittaa aina kaikki vähimmäisehdot.
Työntekijä aloitti sovitusti ilman kirjallista sopimusta. | Suullinen työsopimus voi olla sitova. | Työsuhdetta ei voi koskaan syntyä ilman kirjallista sopimusta.
Työsuhde halutaan päättää heti. | Purkamisen perusteet on erotettava irtisanomisen perusteista. | Työsopimuksen voi aina purkaa heti samoilla ehdoilla kuin sen voi irtisanoa.
Työehtosopimus soveltuu alaan. | Soveltamisala ja mahdollinen yleissitovuus on tarkistettava. | Työehtosopimus soveltuu ainoastaan työntekijöihin, joilla on pitkä työhistoria.
Työntekijä on nuori ja palkkaehdoista on epäselvyyttä. | Tarkista sovellettava laki ja sopimus sekä mitä työstä sovittiin. | Alaikäisellä työntekijällä ei voi olla palkkaa koskevia oikeuksia.`);

  topic('kuluttaja',
    'Erittele aineiston tapauksissa, onko kyse tuotteen virheestä vai etämyynnin peruuttamisesta. Vertaa kuluttajan vaatimuksia ja perustele niiden järjestys.',
    'Selitä, miksi virheellisestä tuotteesta tehdään reklamaatio ensisijaisesti myyjälle, ja kuvaa yksi oikaisukeino.',
    `kuluttajankauppa | Elinkeinonharjoittaja myy hyödykkeen yksityiseen käyttöön ostavalle kuluttajalle.
virhevastuu | Vastuu siitä, että myyty hyödyke vastaa sovittua ja lain vaatimuksia.
reklamaatio | Virheestä ja siihen liittyvästä vaatimuksesta ilmoittaminen myyjälle.
etämyynti | Sopimus tehdään etäviestimellä ilman, että osapuolet ovat samanaikaisesti läsnä.
kaupan purku | Sopimuksen päättäminen lakiin tai sopimukseen perustuvin edellytyksin.`,
    `Tuotteen käyttö estyy valmistusvirheen takia. | Kuluttaja voi ilmoittaa virheestä myyjälle ja vaatia asian oikaisua. | Kuluttaja voi aina asioida vain valmistajan kanssa.
Verkosta tilattu virheetön tuote ei miellytä. | Etämyynnin mahdollinen peruuttamisoikeus arvioidaan erikseen. | Virheettömässä tuotteessa etämyynnin peruuttamisoikeutta ei koskaan ole.
Myyjä tarjoaa virheen korjaamista. | Tarkistetaan, voidaanko virhe oikaista määräajassa ilman merkittävää haittaa. | Kuluttajalla on jokaisen virheen kohdalla oikeus purkaa kauppa heti.
Ostaja ostaa tavaran toiselta yksityiseltä. | Kauppaan ei sovelleta kuluttajansuojalakia samalla tavalla kuin elinkeinonharjoittajan myyntiin. | Kaikki kahden yksityishenkilön väliset kaupat ovat kuluttajankauppaa.
Takuuta ei ole annettu. | Lakisääteinen virhevastuu voi silti tulla kyseeseen. | Takuun puuttuminen poistaa aina virhevastuun.`,
    `Aineisto A · Kuvitteellinen reklamaatio
Verkkokaupasta tullut tavallinen takki on käyttämätön ja ehjä, mutta asiakas haluaa palauttaa sen samana päivänä koon vuoksi.

Aineisto B · Kuvitteellinen myymäläostos
Kuluttajan ostama leivänpaahdin lakkaa toimimasta tavanomaisessa käytössä viikon kuluttua. Myyjä väittää, että asiakas voi ottaa yhteyttä vain valmistajaan.`);

  topic('velka-ja-vakuudet',
    'Arvioi velan ottajan, takaajan ja pantin antajan riskejä. Erittele, mitä voi seurata, jos velallinen ei maksa, ja millä keinoilla ongelmia voidaan ehkäistä tai selvittää.',
    'Selitä yhden lainan avulla, miten takaus ja pantti ovat erilaisia vakuuksia.',
    `takaus | Takaajan sitoumus vastata toisen velasta ehtojen mukaan.
pantti | Omaisuus tai oikeus, joka annetaan saatavan vakuudeksi.
viivästyskorko | Maksun myöhästymisen vuoksi perittävä korko.
ulosotto | Täytäntöönpanomenettely, jolla voidaan periä velkaa.
velkajärjestely | Menettely, jossa maksuvaikeuksissa olevan yksityishenkilön velkojen maksua järjestellään edellytysten täyttyessä.`,
    `Velallinen jättää maksuja hoitamatta. | Takaajan vastuu riippuu takauksen ehdoista ja sovellettavasta laista. | Takaajalle ei voi koskaan tulla maksettavaa.
Laina turvataan pantilla. | Pantattua omaisuutta voidaan edellytysten täyttyessä käyttää saatavan suorittamiseen. | Pantti siirtää omistuksen velkojalle heti ilman muita ehtoja.
Kuukausierä on pieni, mutta sopimuksessa on korkoja ja kuluja. | Luoton kokonaishinta on arvioitava kaikkien maksujen perusteella. | Kuukausierän koko kertoo yksin luoton kokonaishinnan.
Velallisella on useita pikavippejä ja maksukyky heikkenee. | Talous- ja velkaneuvonta voi auttaa vaihtoehtojen arvioinnissa. | Ainoa mahdollinen ratkaisu on ottaa aina uusi laina maksatukseen.
Velasta tulee perintäkirje. | Perintä ja viranomaisen ulosotto ovat eri vaiheita tai keinoja. | Jokainen perintäkirje on sama kuin ulosottopäätös.`);

  topic('asumisen-oikeus',
    'Vertaile vuokra-asumisen ja asunto-osakkeen ostamisen oikeudellisia riskejä. Käsittele vuokravakuutta, sopimuksen päättymistä, tiedonantovelvollisuutta ja taloyhtiön vastuuta.',
    'Selitä, miksi taloyhtiön remonttisuunnitelmat voivat olla asunto-osakkeen ostajalle tärkeitä.',
    `vuokravakuus | Vuokrasopimuksen mukaisten velvoitteiden turvaksi annettava vakuus.
määräaikainen vuokrasopimus | Sopimus on lähtökohtaisesti voimassa sovitun määräajan.
asunto-osake | Osakkeet tuottavat oikeuden hallita yhtiöjärjestyksessä määrättyä huoneistoa.
kiinteistö | Maa-alueeseen perustuva itsenäinen omistuksen kohde.
kunnossapitovastuu | Velvollisuus huolehtia tietyistä rakenteista tai tiloista lain ja yhtiöjärjestyksen mukaan.`,
    `Osakas ostaa huoneiston hallintaan oikeuttavat osakkeet. | Hän ostaa osakkeita, ei suoraan osaa taloyhtiön rakennuksesta. | Asunto-osakkeen osto on aina kiinteistön kauppa.
Vuokralainen haluaa päättää määräaikaisen vuokrasopimuksen. | Määräaikaa ja mahdollisia päättymisperusteita on arvioitava erikseen. | Määräaikainen sopimus päättyy aina pelkällä vuokralaisen ilmoituksella.
Vuokralainen vaatii vakuuden palautusta. | Mahdolliselle pidättämiselle tarvitaan sopimukseen ja tilanteeseen perustuva syy. | Vuokravakuus kuuluu aina kokonaan vuokranantajalle.
Taloyhtiössä suunnitellaan putkiremonttia. | Tieto voi vaikuttaa ostajan arvioon tulevista kustannuksista. | Taloyhtiön remontit eivät voi vaikuttaa osakkaan kustannuksiin.
Asunnosta löytyy kaupanteon jälkeen vika. | Selvitä kaupanteon tiedot, vian laatu ja sovellettavat virhesäännöt. | Jokainen pieni vika oikeuttaa aina kaupan purkamiseen.`);

  topic('rikos-ja-rangaistus',
    'Erittele tunnusmerkistön, tahallisuuden, tuottamuksen ja vastuuvapausperusteen merkitys rikosvastuussa. Arvioi lisäksi, millä perusteilla seuraamus voidaan valita.',
    'Selitä, miksi vahingon aiheutuminen ei yksin osoita rikosvastuun täyttymistä.',
    `tunnusmerkistö | Laissa kuvatut tunnuspiirteet, jotka teon on täytettävä kyseisen rikoksen arvioinnissa.
tahallisuus | Tekijän tarkoitukseen tai tietoisuuteen liittyvä syyksiluettavuuden muoto.
tuottamus | Velvollisuuden vastainen huolimattomuus.
hätävarjelu | Oikeudettoman hyökkäyksen torjuminen lain asettamissa rajoissa.
yhdyskuntapalvelu | Tietyin edellytyksin käytettävä rikosoikeudellinen seuraamus.`,
    `Toisen omaisuus vahingoittuu vahingossa. | Rikosvastuu riippuu sovellettavasta tunnusmerkistöstä ja syyksiluettavuudesta. | Kaikki omaisuusvahingot ovat automaattisesti tahallisia rikoksia.
Lain soveltamista valmistellaan. | Rikoksen tunnusmerkistön ja lain voimassaolon on täytyttävä. | Teko voidaan rangaista takautuvasti vain siksi, että se havaitaan myöhemmin.
Henkilö kertoo torjuneensa hyökkäystä. | Puolustuksen tarpeellisuus ja oikeasuhtaisuus on arvioitava. | Hätävarjelu tekee kaikesta jälkikäteen tapahtuvasta kostosta sallittua.
Kaksi samannimistä rikosta on vakavuudeltaan erilaisia. | Teon olosuhteet voivat vaikuttaa rangaistuksen mittaamiseen. | Sama rikosnimike johtaa jokaisessa asiassa aina samaan rangaistukseen.
Syyksilukeminen ja seuraamus arvioidaan tuomiossa. | Ensin ratkaistaan rikosvastuu ja sen jälkeen seuraamuksen edellytykset. | Seuraamuksen ankaruus yksin ratkaisee, onko rikos tehty.`);

  topic('rikosprosessi',
    'Erittele aineiston prosessivaiheet ja toimijat. Analysoi, miten syyttömyysolettama ja oikeus tulla kuulluksi näkyvät sekä epäillyn että asianomistajan kannalta.',
    'Selitä, mikä ero on poliisin esitutkinnalla, syyttäjän syyteharkinnalla ja tuomioistuimen ratkaisulla.',
    `esitutkinta | Epäillyn rikoksen ja siihen liittyvien seikkojen selvittäminen.
syyteharkinta | Syyttäjä arvioi, ovatko syytteen nostamisen edellytykset olemassa.
asianomistaja | Rikoksen kohteeksi joutunut tai muutoin asiassa lain tarkoittama oikeudenhaltija.
syyttömyysolettama | Epäiltyä tai syytettyä kohdellaan syyttömänä, kunnes syyllisyys on laillisesti näytetty.
pääkäsittely | Tuomioistuimen istunto, jossa käsitellään ja esitetään asian ratkaisemisen kannalta olennaista.`,
    `Poliisi on selvittänyt epäilyn perusteita. | Syyttäjä arvioi syytteen nostamisen ja tuomioistuin ratkaisee asian. | Poliisin tutkintapäätös on sama kuin tuomio.
Todistaja kuvaa tapahtumia epävarmasti. | Kertomuksen luotettavuutta ja muuta näyttöä on punnittava. | Todistajan jokainen havainto on automaattisesti varma tosiasia.
Asianomistaja vaatii korvausta. | Korvausvaatimus voidaan tietyissä tilanteissa käsitellä rikosasian yhteydessä. | Rikosasian yhteydessä ei koskaan voida käsitellä korvausvaatimusta.
Syyttäjä nostaa syytteen. | Syytetyllä on edelleen oikeus puolustautua ja häntä koskee syyttömyysolettama. | Syytteen nostaminen osoittaa syyllisyyden ilman oikeudenkäyntiä.
Rikosasiaan kuuluu useita erillisiä näyttökysymyksiä. | Tuomio perustellaan oikeudenkäynnissä arvioidun näytön pohjalta. | Oikeudenkäynnissä ei tarvita näyttöä, jos asia on ollut mediassa.`,
    `Aineisto A · Kuvitteellinen tapahtumakuvaus
Pyörä katosi varastosta. Tallenteessa näkyy henkilö ja pyörä, mutta kuvasta ei näy henkilön kasvoja. Toinen henkilö kertoo tunnistavansa takin.

Aineisto B · Kuvitteellinen prosessikuvaus
Poliisi on toimittanut esitutkinta-aineiston syyttäjälle. Pyörän omistaja pyytää korvausta. Epäilty kiistää olleensa varastolla.`);

  topic('riita-asiat-oikeudessa',
    'Erittele, miten sopimusriita voi edetä neuvottelusta käräjäoikeuden valmisteluun ja pääkäsittelyyn. Arvioi sovinnon hyötyjä ja haittoja osapuolten kannalta.',
    'Selitä, mitä haastehakemus käynnistää ja miksi kantajan on yksilöitävä vaatimuksensa perustelut.',
    `kantaja | Riita-asian vireille paneva osapuoli.
vastaaja | Osapuoli, jota vastaan vaatimus esitetään.
haastehakemus | Asiakirja, jolla pannaan riita vireille tuomioistuimessa.
sovinto | Osapuolten kesken syntynyt ratkaisu riitaisuuteen.
oikeudenkäyntikulut | Riita-asian hoitamisesta kertyviä kustannuksia, kuten avustajan palkkioita.`,
    `Ostaja vaatii toiselta yksityishenkilöltä hyvitystä. | Vaatimuksen peruste ja todisteet on yksilöitävä. | Käräjäoikeuden on hyväksyttävä hyvitys, jos sitä pyydetään.
Osapuolet sopivat ennen pääkäsittelyä. | Sovinto voi säästää aikaa ja oikeudenkäyntikuluja. | Sovintoa saa tehdä vasta lainvoimaisen tuomion jälkeen.
Kauppariita menee käräjäoikeuteen. | Valmistelussa selvitetään, mistä asiasta ollaan erimielisiä. | Kaikki osapuolten erimielisyydet ratkaistaan ilman tiedossa olevia vaatimuksia.
Vastaaja kiistää väitteen maksamattomasta laskusta. | Maksutosite voi olla asian kannalta merkittävä. | Maksutositteella ei voi olla merkitystä laskuriidassa.
Henkilö harkitsee kanteen nostamista arvoltaan pienessä riidassa. | Kulut ja sovintomahdollisuus kannattaa huomioida ratkaisua punnittaessa. | Riita-asian häviäminen ei voi koskaan johtaa vastapuolen kuluvastuuseen.`);

  topic('hallinto',
    'Arvioi aineistojen perusteella, mitä hyvän hallinnon vaatimuksia kunnan on noudatettava. Käsittele kuulemista, esteellisyyttä ja perusteluja. Erota muutoksenhaku palautteesta.',
    'Selitä, miten saman hakuperusteen läpinäkyvä soveltaminen suojaa kesätyösetelin hakijoita mielivallalta.',
    `esteellisyys | Sidonnaisuus tai muu lain tarkoittama seikka, jonka takia henkilö ei voi osallistua asian käsittelyyn.
kuuleminen | Asianosaiselle annetaan mahdollisuus kertoa näkemyksensä ja lausua olennaisesta selvityksestä.
suhteellisuusperiaate | Viranomaisen toimien on oltava oikeassa suhteessa tavoitteeseen.
perusteluvelvollisuus | Viranomaisen on tavanomaisesti osoitettava ratkaisun olennaiset tosiseikat ja säännökset.
oikaisuvaatimus | Pyyntö oikaista päätös sille säädetyllä menettelyllä.`,
    `Päätöksentekijä käsittelee läheisensä avustusta. | Esteellisyys on arvioitava ennen osallistumista valmisteluun tai ratkaisuun. | Läheisyys hakijaan parantaa päätöksen puolueettomuutta.
Hakemukseen saadaan hakijalle haitallinen uusi tieto. | Hakijalle on yleensä annettava tilaisuus lausua olennaisesta tiedosta. | Viranomainen ei saa koskaan kertoa hakijalle hakemuksen arvioinnissa käytetystä tiedosta.
Kahdelle samassa tilanteessa olevalle hakijalle annetaan eri ratkaisut. | Erolle on oltava asiaan liittyvä hyväksyttävä peruste. | Viranomainen voi valita eri lopputulokset hakijoille ilman perustetta.
Päätös sisältää muutoksenhakuohjeen. | Ohjeen perusteella voi selvittää menettelyn ja määräajan. | Vapaamuotoinen palaute vastaa aina määräajassa tehtyä oikaisuvaatimusta.
Hyväksyttävään tavoitteeseen on kaksi toimivaa keinoa. | Viranomaisen on harkittava toimien oikeasuhtaisuutta. | Tavoitteen hyväksyttävyys oikeuttaa aina ankarimman mahdollisen keinon.`,
    `Aineisto A · Kuvitteellinen kunnan ohje
Avustus myönnetään julkaistujen hakuehtojen perusteella. Valmistelija tuntee yhden hakijan henkilökohtaisesti ja haluaa osallistua käsittelyyn.

Aineisto B · Kuvitteellinen päätösviesti
”Hakemusta ei hyväksytty. Ratkaisu tehtiin soveltuvuusarvion perusteella.” Hakija kertoo, ettei saanut tietää arvioinnissa käytetystä uudesta selvityksestä.`);

  topic('yhdistysoikeus',
    'Vertaa jäsenkokouksen ja hallituksen roolia rekisteröidyssä yhdistyksessä. Arvioi, miten jäsenen vaikutusmahdollisuuksia voidaan turvata esimerkiksi sääntöjä muutettaessa.',
    'Selitä, miksi yhdistyksen jäsenen ja yhdistyksen vastuut eivät ole sama asia.',
    `yhdistymisvapaus | Oikeus perustaa yhdistys, kuulua siihen tai olla kuulumatta.
rekisteröity yhdistys | Rekisteriin merkitty yhdistys, joka voi saada oikeuksia ja tehdä sitoumuksia omissa nimissään.
yhdistyksen säännöt | Asiakirja, joka määrittää esimerkiksi tarkoituksen ja päätöksenteon periaatteet.
yhdistyksen kokous | Jäsenten päätöksentekoelin yhdistyksen toimivallan mukaan.
hallitus | Toimielin, joka hoitaa yhdistyksen asioita lain, sääntöjen ja päätösten perusteella.`,
    `Rekisteröity yhdistys tekee vuokrasopimuksen. | Yhdistys voi tehdä sitoumuksen omissa nimissään. | Jokainen jäsen siirtyy automaattisesti henkilökohtaisesti sopimuksen osapuoleksi.
Hallitus haluaa muuttaa sääntöjä. | Toimivaltainen elin ja päätöksentekomenettely on tarkistettava. | Hallitus voi aina muuttaa yhdistyksen säännöt keskenään.
Oppilas ei halua liittyä yhdistykseen. | Yhdistymisvapauteen kuuluu myös vapaus olla kuulumatta. | Yhdistymisvapaus velvoittaa jokaisen kuulumaan yhdistykseen.
Vuosikokous päättää yhdistyksen toiminnan suunnasta. | Hallitus panee päätöksiä toimeen toimivaltansa mukaisesti. | Jäsenet eivät voi osallistua yhdistyksen suunnan määrittämiseen.
Jäsen haluaa tarkistaa kokouksen järjestämistavan. | Kutsu- ja päätösmenettelyä pitää arvioida sääntöjen ja lain perusteella. | Sääntöjen menettelymääräykset ovat aina vapaaehtoisia.`);

  topic('ymparistooikeus',
    'Arvioi aineiston pohjalta, miten ympäristövaikutusten selvittäminen, asukkaiden osallistuminen ja lupa- tai kaavamenettely eroavat toisistaan. Perustele, mitä tietoja tarvitaan ennen päätöstä.',
    'Selitä, miksi jokaisenoikeus ei tarkoita oikeutta ottaa toisen omaisuutta tai aiheuttaa haittaa.',
    `kaavoitus | Menettely, jolla suunnitellaan alueiden käyttöä.
ympäristölupa | Lupa tietynlaiseen ympäristön pilaantumisen vaaraa aiheuttavaan toimintaan.
jokaisenoikeus | Mahdollisuus käyttää luontoa tietyin ehdoin maanomistajasta riippumatta.
ympäristövaikutusten arviointi | Hankkeen olennaisten ympäristövaikutusten selvittämistä ennen ratkaisuja.
osallinen | Henkilö tai toimija, jonka oloihin hanke tai suunnitelma voi vaikuttaa, tai jonka toimialaa asia koskee.`,
    `Teollisuushankkeelle suunnitellaan paikkaa. | Alueen soveltuvuus ja toiminnan lupavaatimukset ovat eri kysymyksiä. | Myönteinen kaavapäätös korvaa aina kaikki toimintaa koskevat luvat.
Hankkeesta kuullaan lähiasukkaita. | Kuuleminen tuo tietoa vaikutuksista ennen päätöstä. | Kuuleminen siirtää lopullisen toimivallan automaattisesti lähiasukkaille.
Retkeilijä haluaa liikkua luonnossa. | Jokaisenoikeutta käytettäessä ei saa aiheuttaa tarpeetonta haittaa. | Jokaisenoikeus sallii yksityiselle pihalle menemisen ja omaisuuden ottamisen.
Hankkeen vaikutuksista saadaan ristiriitaisia arvioita. | Vaihtoehdoista ja niiden vaikutuksista tarvitaan perusteltu selvitys. | Eriävät tiedot poistavat velvollisuuden tutkia vaikutuksia.
Yhdistys jättää muistutuksen kaavaehdotuksesta. | Osallistuminen voi vaikuttaa valmisteluun, vaikka toivottu ratkaisu ei toteutuisi. | Muistutus takaa, että kaava hyväksytään muistutuksen mukaisena.`,
    `Aineisto A · Kuvitteellinen hankekuvaus
Kunta selvittää kierrätyslaitoksen sijoittamista alueelle. Kohteessa on lähellä asutusta ja puro. Hanketoimija arvioi liikenteen kasvavan.

Aineisto B · Kuvitteellinen asukaslausunto
”Kannatamme kierrätyksen lisäämistä. Haluamme silti tietää, miten melu ja hulevedet arvioidaan ja voidaanko valita toinen sijainti.”`);
})();
