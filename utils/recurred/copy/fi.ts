import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred: tilausten hallinta iPhonelle, iPadille ja Macille',
    description:
      'Tiedät etukäteen, mitkä tilaukset uusiutuvat ja milloin. Muistutus ennen kokeilun loppua, maksukalenteri ja Optimizer. Ei tiliä eikä pankkitunnuksia.'
  },
  nav: { features: 'Ominaisuudet', privacy: 'Tietosuoja', support: 'Tuki', language: 'Kieli' },
  hero: {
    eyebrow: 'Tilausten hallinta iPhonelle, iPadille ja Macille',
    title: 'Tiedät etukäteen, *mitä tililtäsi lähtee.*',
    text: 'Näet tulevat veloitukset, saat muistutuksen ennen kokeilun loppua ja huomaat, mistä kannattaa luopua.',
    chips: ['Ei tiliä', 'Ei pankkitunnuksia', 'Täysin suomeksi'],
    note: 'Ilmainen lataus. Ei mainoksia.',
    alt: 'Recurred iPhonessa: seuraavaksi uusiutuvat ja kaikki tilaukset hintoineen ja uusiutumispäivineen'
  },
  badgeAlt: 'Lataa App Storesta',
  tour: {
    title: 'Jokainen veloitus näkyvillä.',
    text: 'Seuraavat uusiutumiset, jokainen maksu omana päivänään, koko vuoden summa ja se, mistä voisit luopua.',
    label: 'Lyhyt esittely Recurredista iPhonessa',
    play: 'Toista esittely',
    pause: 'Keskeytä esittely'
  },
  features: {
    title: 'Tehty arjen maksuille.',
    learnMore: 'Lue lisää',
    all: 'Katso kaikki ominaisuudet',
    items: [
      {
        screen: 'add-subscription',
        title: 'Lisää sekunneissa',
        text: 'Valitse yli 1\u00a0000 suositun palvelun joukosta tai hae mitä tahansa yritystä, niin saat sen oikean logon.',
        alt: 'Recurredin lisäysnäkymä, jossa on ruudukko suosittuja palveluja'
      },
      {
        screen: 'import-describe-result',
        title: 'Tai kuvaile ne omin sanoin',
        text: 'Kirjoita tai sanele tilauksesi vapaasti, niin Apple Intelligence täyttää tiedot laitteellasi. Toimii sen tukemilla kielillä.',
        alt: 'Tilaukset, jotka Recurred täytti niitä kuvailevasta lauseesta'
      },
      {
        screen: 'analytics-calendar',
        title: 'Jokainen maksu kalenterissa',
        text: 'Kuukauden kalenteri näyttää tarkalleen, milloin raha lähtee, joten mikään veloitus ei tule yllätyksenä.',
        alt: 'Maksukalenteri, jossa jokainen tilaus näkyy veloituspäivänään'
      },
      {
        screen: 'overdue',
        title: 'Laskut, jotka maksat itse',
        text: 'Vuokra, sähkö tai muu lasku. Recurred huomauttaa, jos jokin jää maksamatta, ja kirjaa todellisen summan.',
        alt: 'Erääntynyt lasku odottaa, että se merkitään maksetuksi'
      },
      {
        screen: 'analytics-trends',
        title: 'Kaikki valuutat, yksi summa',
        text: 'Euroja, dollareita, puntia: kuukauden ja vuoden summat näet omassa valuutassasi ajantasaisin kurssein.',
        alt: 'Kuukausittaiset menopylväät, vuosiyhteenveto ja erittely valuutoittain'
      },
      {
        screen: 'optimizer-summary',
        title: 'Karsi turhat tilaukset',
        text: 'Kirjaa jonkin aikaa, kuinka usein käytät kutakin palvelua. Optimizer näyttää, mistä kannattaa luopua ja paljonko säästät.',
        alt: 'Optimizer-yhteenveto ja lopetetuista tilauksista syntyvä vuosisäästö'
      }
    ]
  },
  reminders: {
    title: 'Muistutus tulee ennen veloitusta.',
    text: 'Saat muistutuksen ennen jokaista uusiutumista ja ennen kuin ilmainen kokeilu muuttuu maksulliseksi. Widgetit pitävät erääntyvät maksut näkyvillä Koti-valikossa.',
    upNextAlt: 'Seuraavaksi-widget, jossa näkyy kolme seuraavaa veloitusta hintoineen',
    thisMonthAlt: 'Tämä kuukausi -widget, joka näyttää, paljonko on maksettu tähän mennessä'
  },
  devices: {
    title: 'Sama lista kaikilla laitteilla.',
    text: 'iPhone, iPad ja Mac synkronoituvat oman iCloudisi kautta. Kun lisäät tilauksen yhdellä laitteella, se on jo muillakin.',
    macAlt: 'Recurred natiivina Mac-appina: kuukausi, tulevat veloitukset ja kaikki tilaukset',
    ipadAlt: 'Recurred iPadissa: yleisnäkymä ja tilaukset rinnakkain',
    iphoneAlt: 'Recurred iPhonessa'
  },
  duo: {
    eyebrow: 'Tehty iPhone Duolle',
    title: 'Taitettuna tai auki – istuu kuin valettu.',
    text: 'Taitettuna Recurred käyttää koko ulkonäyttöä. Avattuna näkymä jakautuu kahteen sarakkeeseen tarkalleen saranan kohdalta: kuukausi toisella puolella, seuraavat maksut toisella.',
    points: [
      'Koko ulkonäyttö käytössä taitettuna',
      'Kaksi saraketta, jako taitteen kohdalla',
      'Toimii joka asennossa, pysty- ja vaakasuunnassa'
    ],
    videoLabel: 'Recurred iPhone Duossa, kun se avautuu ulkonäytöltä sisänäytölle',
    foldedAlt: 'Recurred taitetussa iPhone Duossa, koko ulkonäyttö käytössä',
    openAlt: 'Recurred avatussa iPhone Duossa: kuukausi ja tulevat veloitukset kahdessa sarakkeessa'
  },
  privacy: {
    title: 'Tilauksesi pysyvät omissa käsissäsi.',
    text: 'Ne säilyvät laitteellasi ja omassa iCloudissasi, eikä niitä koskaan lähetetä meille.',
    points: [
      'Tiliä ei tarvitse luoda',
      'Pankkitunnuksia ei kysytä koskaan',
      'Ei mainoksia eikä seurantaa',
      'Käyttötilastot vain luvallasi'
    ],
    link: 'Lue tietosuojakäytäntö'
  },
  languages: {
    title: 'Puhuu myös suomea.',
    text: 'Recurred on käännetty 24 kielelle, ja siinä voi käyttää mitä tahansa valuuttaa.'
  },
  faq: {
    title: 'Kysymyksiä ja vastauksia.',
    items: [
      {
        q: 'Onko Recurred ilmainen?',
        a: 'On. Sen voi ladata ilmaiseksi, siinä ei ole mainoksia, eikä tilausten seuraamiseen tarvita tilausta.'
      },
      {
        q: 'Pitääkö Recurred yhdistää pankkiin?',
        a: 'Ei tarvitse. Pankkitunnuksia ei kysytä, eikä tiliä tarvitse luoda. Lisäät tilaukset ja laskut itse, joten Recurred ei koskaan pääse käsiksi pankkitileihisi.'
      },
      {
        q: 'Missä tietoni säilytetään?',
        a: 'Laitteellasi ja omassa iCloudissasi, jos otat synkronoinnin käyttöön. Tilauksiasi ei koskaan lähetetä meille. Jos haet yrityksen logoa verkosta, vain kirjoittamasi nimi lähtee hakuun, ja voit poistaa haun käytöstä.'
      },
      {
        q: 'Millä laitteilla Recurred toimii?',
        a: 'iPhonessa (iOS 18 tai uudempi, myös iPhone Duo taitettuna tai auki), iPadissa (iPadOS 18 tai uudempi) ja Macissa (macOS 15 tai uudempi). Yksi lataus App Storesta kattaa kaikki kolme, ja tiedot synkronoituvat iCloudin kautta.'
      },
      {
        q: 'Muistuttaako Recurred ilmaisen kokeilun päättymisestä?',
        a: 'Muistuttaa. Merkitse tilaus kokeiluksi, niin saat muistutuksen ennen maksullisen jakson alkua, aivan kuten ennen jokaista uusiutumista.'
      },
      {
        q: 'Voinko seurata laskuja, jotka maksan itse?',
        a: 'Voit. Merkitse vuokra, sähkö tai muu lasku itse maksettavaksi. Recurred kertoo, jos eräpäivä menee ohi maksamatta, ja kirjaa todellisen summan, kun merkitset laskun maksetuksi.'
      },
      {
        q: 'Auttaako Recurred löytämään turhat tilaukset?',
        a: 'Auttaa. Valitsemasi jakson ajan kirjaat, kuinka usein käytät kutakin palvelua. Optimizer lajittelee ne käytön mukaan ja näyttää, paljonko säästäisit vuodessa luopumalla niistä, joita tuskin avaat.'
      },
      {
        q: 'Vaatiiko Recurred Apple Intelligencen?',
        a: 'Ei vaadi. Sitä käytetään vain tilausten kuvailemiseen omin sanoin ja kuvakkeen ehdottamiseen, ja kumpikin tapahtuu laitteellasi. Kaikki muu, myös CSV-tiedoston tuonti, toimii ilman sitä.'
      },
      {
        q: 'Onko Recurredista Android-versiota?',
        a: 'Ei ole, eikä sellaista ole suunnitteilla. Recurred on tehty täysin natiiviksi iPhonelle, iPadille ja Macille.'
      },
      {
        q: 'Kuka Recurredin tekee?',
        a: 'Yksi itsenäinen kehittäjä. Tein sen saadakseni omat tilaukseni hallintaan ja hioin sen sitten niin hyväksi, että sen kehtaa jakaa muillekin.'
      }
    ]
  },
  cta: {
    title: 'Ota tilauksesi hallintaan.',
    text: 'Tilausten seuraamiseen ei tarvita tilausta.',
    requirements: 'Ilmainen App Storessa. Vaatii vähintään iOS 18:n, iPadOS 18:n tai macOS 15:n.'
  },
  sticky: { tagline: 'Tilausten hallinta', get: 'Hae' },
  footer: {
    tagline: 'Tilausten hallinta iPhonelle, iPadille ja Macille',
    app: 'Recurred',
    elsewhere: 'Muualla',
    follow: 'Seuraa',
    privacyPolicy: 'Tietosuojakäytäntö',
    englishOnly: 'englanniksi'
  }
} satisfies LandingCopy
