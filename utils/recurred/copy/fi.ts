import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred: tilausten seuranta iPhonelle, iPadille ja Macille',
    description:
      'Näe jokainen uusiutuminen ennen veloitusta. Muistutukset ennen kuin ilmainen kokeilu päättyy, maksukalenteri ja Optimizer. Ei tiliä, ei pankkitunnuksia.'
  },
  nav: { features: 'Ominaisuudet', privacy: 'Tietosuoja', support: 'Tuki', language: 'Kieli' },
  hero: {
    eyebrow: 'Tilausten seuranta iPhonelle, iPadille ja Macille',
    title: 'Näe jokainen uusiutuminen *ennen veloitusta.*',
    text: 'Katso, mikä uusiutuu seuraavaksi, saa muistutus ennen kuin ilmainen kokeilu päättyy ja huomaa, mistä luopua.',
    chips: ['Ei tiliä', 'Ei pankkitunnuksia', 'Täysin suomeksi'],
    note: 'Ilmainen, ei mainoksia.',
    alt: 'Recurred iPhonessa: seuraavaksi uusiutuvat ja kaikki tilaukset hintoineen ja uusiutumispäivineen'
  },
  badgeAlt: 'Lataa App Storesta',
  tour: {
    title: 'Jokainen veloitus näkyvillä.',
    text: 'Mikä uusiutuu seuraavaksi, jokainen maksu omana päivänään, koko vuosi yhtenä summana ja se, mistä voisit luopua.',
    label: 'Lyhyt esittely Recurredista iPhonessa',
    play: 'Toista esittely',
    pause: 'Keskeytä esittely'
  },
  features: {
    title: 'Tehty siihen, miten maksat.',
    learnMore: 'Lue lisää',
    all: 'Katso kaikki ominaisuudet',
    items: [
      {
        screen: 'add-subscription',
        title: 'Lisää sekunneissa',
        text: 'Valitse yli 1 300 suositun palvelun joukosta tai hae mitä tahansa yritystä, niin saat sen oikean logon.',
        alt: 'Recurredin lisäysnäkymä, jossa on ruudukko suosittuja palveluja'
      },
      {
        screen: 'import-describe-result',
        title: 'Tai kuvaile ne omin sanoin',
        text: 'Kirjoita tai sanele luettelosi tavallisin sanoin kielellä, jota Apple Intelligence tukee. Se täyttää tiedot laitteellasi.',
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
        text: 'Vuokra, sähkö tai muu lasku. Recurred kertoo, kun jokin jää maksamatta, ja kirjaa, paljonko se todella maksoi.',
        alt: 'Erääntynyt lasku odottaa, että se merkitään maksetuksi'
      },
      {
        screen: 'analytics-trends',
        title: 'Kaikki valuutat, yksi summa',
        text: 'Maksa euroina, dollareina ja kruunuina. Näe kuukausi ja vuosi omassa valuutassasi ajantasaisilla kursseilla.',
        alt: 'Kuukausittaiset menopylväät, vuosiyhteenveto ja erittely valuutoittain'
      },
      {
        screen: 'optimizer-summary',
        title: 'Lopeta se, mitä et käytä',
        text: 'Kirjaa jonkin aikaa, kuinka usein käytät kutakin palvelua. Optimizer näyttää, mistä luopua ja paljonko säästät.',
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
    text: 'iPhone, iPad ja Mac pysyvät ajan tasalla oman iCloudisi kautta. Lisää tilaus yhdellä, niin se on jo muillakin.',
    macAlt: 'Recurred natiivina Mac-appina: kuukausi, tulevat veloitukset ja kaikki tilaukset',
    ipadAlt: 'Recurred iPadissa: yleisnäkymä ja tilaukset rinnakkain',
    iphoneAlt: 'Recurred iPhonessa'
  },
  duo: {
    eyebrow: 'Tehty iPhone Duolle',
    title: 'Taitettuna tai auki – aina sopiva.',
    text: 'Taitettuna Recurred käyttää koko ulkonäyttöä. Kun avaat sen, kaksi saraketta kohtaa tarkalleen saranan kohdalla, ja kuukautesi on seuraavaksi erääntyvien rinnalla.',
    points: [
      'Koko leveys taitetulla näytöllä',
      'Kaksi saraketta, jotka jakautuvat taitteen kohdalta',
      'Jokainen asento, pysty- tai vaakasuunnassa'
    ],
    videoLabel: 'Recurred iPhone Duossa, kun se avautuu ulkonäytöltä sisänäytölle',
    foldedAlt: 'Recurred taitetussa iPhone Duossa koko ulkonäyttöä käyttäen',
    openAlt: 'Recurred avatussa iPhone Duossa: kuukausi ja tulevat veloitukset kahdessa sarakkeessa'
  },
  privacy: {
    title: 'Tilauksesi pysyvät sinun.',
    text: 'Ne säilyvät laitteellasi ja omassa iCloudissasi, eikä niitä koskaan lähetetä meille.',
    points: [
      'Tiliä ei tarvitse luoda',
      'Ei koskaan pankkitunnuksia',
      'Ei mainoksia eikä seurantaa',
      'Käyttötilastot vain luvallasi'
    ],
    link: 'Lue tietosuojakäytäntö'
  },
  languages: {
    title: 'Puhuu kieltäsi.',
    text: 'Recurred on käännetty 24 kielelle ja toimii minkä tahansa valuutan kanssa.'
  },
  faq: {
    title: 'Kysymyksiä ja vastauksia.',
    items: [
      {
        q: 'Onko Recurred ilmainen?',
        a: 'On. Sen voi ladata ilmaiseksi, siinä ei ole mainoksia, eikä tilausten seuraamiseen tarvita tilausta.'
      },
      {
        q: 'Yhdistyykö Recurred pankkiini?',
        a: 'Ei. Pankkitunnuksia ei tarvita, eikä tiliä tarvitse luoda. Lisäät itse, mistä maksat, joten Recurred ei koskaan pääse käsiksi pankkitileihisi.'
      },
      {
        q: 'Missä tietojani säilytetään?',
        a: 'Laitteellasi ja omassa iCloudissasi, jos otat synkronoinnin käyttöön. Tilauksiasi ei koskaan lähetetä meille. Jos haet yrityksen logoa verkosta, vain kirjoittamasi nimi lähtee hakuun, ja voit poistaa haun käytöstä.'
      },
      {
        q: 'Millä laitteilla se toimii?',
        a: 'iPhonessa, jossa on iOS 18 tai uudempi (myös iPhone Duossa, taitettuna tai auki), iPadissa, jossa on iPadOS 18 tai uudempi, sekä Macissa, jossa on macOS 15 tai uudempi. Yksi lataus App Storesta kattaa kaikki kolme, ja ne synkronoituvat iCloudin kautta.'
      },
      {
        q: 'Muistuttaako se ennen kuin ilmainen kokeilu päättyy?',
        a: 'Kyllä. Merkitse tilaus kokeiluksi, niin Recurred muistuttaa sinua ennen kuin siitä tulee maksullinen, samaan tapaan kuin ennen jokaista uusiutumista.'
      },
      {
        q: 'Voinko seurata laskuja, jotka maksan itse?',
        a: 'Voit. Merkitse vuokra, sähkö tai muu lasku itse maksettavaksi. Recurred kertoo, jos eräpäivä menee ohi maksamatta, ja kirjaa todellisen summan, kun merkitset laskun maksetuksi.'
      },
      {
        q: 'Auttaako Recurred lopettamaan tilaukset, joita en käytä?',
        a: 'Auttaa. Valitsemasi jakson ajan kirjaat, kuinka usein käytät kutakin palvelua. Optimizer lajittelee ne käytön mukaan ja näyttää, paljonko säästäisit vuodessa luopumalla niistä, joita tuskin avaat.'
      },
      {
        q: 'Tarvitsenko Apple Intelligencea?',
        a: 'Et. Sitä käytetään vain tilausten kuvailemiseen omin sanoin ja kuvakkeen ehdottamiseen, ja kumpikin tapahtuu laitteellasi. Kaikki muu, myös CSV-tiedoston tuonti, toimii ilman sitä.'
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
    requirements: 'Ilmainen App Storessa. Vaatii iOS 18:n, iPadOS 18:n tai macOS 15:n tai uudemman.'
  },
  sticky: { tagline: 'Tilausten seuranta', get: 'Hae' },
  footer: {
    tagline: 'Tilausten seuranta iPhonelle, iPadille ja Macille',
    app: 'Recurred',
    elsewhere: 'Muualla',
    follow: 'Seuraa meitä',
    privacyPolicy: 'Tietosuojakäytäntö',
    englishOnly: 'englanniksi'
  }
} satisfies LandingCopy
