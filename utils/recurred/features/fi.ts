import type { FeaturesCopy } from './types'

export default {
  hub: {
    metaTitle: 'Recurredin ominaisuudet: tilausten ja laskujen hallinta',
    metaDescription:
      'Maksukalenteri, kokeilumuistutukset, erääntyneet laskut, kaikki valuutat, widgetit ja Optimizer. iPhone, iPad, Mac ja iPhone Duo. Ei pankkitunnuksia.',
    h1: 'Mitä kaikkea Recurred osaa',
    intro:
      'Recurred kokoaa tilauksesi ja laskusi yhteen yksityiseen listaan, muistuttaa ennen veloituksia ja näyttää, mistä kannattaa luopua. Valitse ominaisuus, niin näet, miten se toimii.',
    faq: [
      {
        q: 'Onko Recurred ilmainen?',
        a: 'On. Recurredin voi ladata ilmaiseksi, siinä ei ole mainoksia, eikä tilausten seuraamiseen tarvita tilausta.'
      },
      {
        q: 'Tarvitseeko Recurred pankkitunnuksiani?',
        a: 'Ei. Lisäät maksusi itse: yhdellä lauseella (Apple Intelligencen tukemilla kielillä), suosittujen palvelujen listasta tai CSV-tiedostosta. Pankkiyhteyttä ei ole, eikä tiliä tarvitse luoda.'
      },
      {
        q: 'Millä laitteilla se toimii?',
        a: 'iPhonessa (iOS 18 tai uudempi), iPhone Duossa taitettuna tai auki, iPadissa (iPadOS 18 tai uudempi) ja Macissa (macOS 15 tai uudempi). Yksi lataus kattaa ne kaikki, ja tiedot synkronoituvat iCloudisi kautta.'
      },
      {
        q: 'Millä kielillä Recurred on saatavilla?',
        a: 'Recurred on käännetty 24 kielelle, ja se toimii 160 valuutan kanssa.'
      }
    ]
  },
  ui: {
    features: 'Ominaisuudet',
    howItWorks: 'Näin se toimii',
    limitsTitle: 'Mitä Recurred ei tee',
    faqTitle: 'Kysymyksiä ja vastauksia.',
    related: 'Muita ominaisuuksia',
    allFeatures: 'Katso kaikki ominaisuudet',
    learnMore: 'Lue lisää',
    ctaTitle: 'Kokeile omilla tilauksillasi.'
  },
  pages: {
    'free-trial-reminders': {
      metaTitle: 'Muistutus ilmaisen kokeilun päättymisestä | Recurred',
      metaDescription:
        'Saat muistutuksen, ennen kuin kokeilu muuttuu maksulliseksi, ja ensimmäinen maksu näkyy kalenterissa. Ei tiliä eikä pankkitunnuksia. Ilmainen App Storessa.',
      name: 'Kokeilumuistutukset',
      h1: 'Muistutus ilmaisesta kokeilusta ennen ensimmäistä veloitusta',
      intro:
        'Lisää ilmainen kokeilu ja sen päättymispäivä, niin Recurred muistuttaa, ennen kuin siitä tulee maksullinen. Ehdit päättää, jatkatko vai et, ja ensimmäinen maksu on joka tapauksessa jo kalenterissa.',
      card: 'Muistutus juuri niin ajoissa kuin haluat, ennen kuin kokeilu muuttuu maksulliseksi.',
      alts: [
        'Tilauksen lisääminen Recurredissa, valittavana suosittuja palveluja',
        'Maksukalenteri, joka näyttää, minä päivänä kukin tilaus veloitetaan',
        'Seuraavaksi-widget, jossa näkyvät seuraavat veloitukset hintoineen'
      ],
      steps: [
        {
          title: 'Lisää kokeilu',
          text: 'Valitse palvelu tai kirjoita sen nimi. Lisää kokeilun päättymispäivä ja hinta, joka sen jälkeen veloitetaan.'
        },
        {
          title: 'Valitse muistutuksen ajankohta',
          text: 'Laita muistutus päälle ja valitse: samana päivänä tai 1, 2, 3, 7, 14, 30 tai 90 päivää etukäteen.'
        },
        {
          title: 'Päätä ajoissa',
          text: 'Irtisano kokeilu palvelussa ennen ensimmäistä veloitusta. Jos jatkat, Recurred seuraa sitä siitä eteenpäin maksullisena tilauksena.'
        }
      ],
      sections: [
        {
          title: 'Miksi muistutusappi on parempi kuin kalenterihälytys',
          body: [
            'Kalenterin tai Muistutukset-apin hälytys pitää muistaa tehdä itse, eikä se tiedä hinnasta mitään. Verkossa, kuntosalilla tai muussa kaupassa aloitetut kokeilut eivät näy iPhonen asetuksissa lainkaan.',
            'Recurredissa kokeilu on samassa listassa kaiken muun kanssa, mistä maksat: päättymispäivä, sen jälkeinen hinta ja muistutus haluamaasi kellonaikaan.'
          ],
          bullets: [
            'Kokeilu erottuu listasta: ”Kokeilu päättyy huomenna” tai ”3 päivän päästä”',
            'Kokeilun jälkeinen ensimmäinen maksu näkyy maksukalenterissa',
            'Toimii App Store -kokeiluissa ja kaikissa muissa palveluissa'
          ]
        },
        {
          title: 'Ensimmäinen maksu on jo kalenterissa',
          body: [
            'Kun kokeilu muuttuu maksulliseksi, ensimmäinen veloitus osuu sen päättymispäivälle. Maksu näkyy maksukalenterissa ja kuukauden summassa, joten tiedät siitä hyvissä ajoin.'
          ]
        },
        {
          title: 'Myös Koti-valikossa',
          body: [
            'Seuraavaksi-widgetistä näet lähestyvät veloitukset avaamatta appia, myös kokeilun jälkeisen ensimmäisen maksun.'
          ]
        }
      ],
      limits:
        'Recurred ei etsi kokeilujasi eikä irtisano niitä. Sillä ei ole pääsyä tileihisi, joten lisäät jokaisen kokeilun itse ja irtisanot sen palvelussa.',
      faq: [
        {
          q: 'Kuinka ajoissa ilmainen kokeilu kannattaa irtisanoa?',
          a: 'Useimmat App Storen tilaukset uusiutuvat, ellet irtisano niitä viimeistään 24 tuntia ennen kokeilun päättymistä, ja muilla palveluilla on omat sääntönsä. Muistutus 1–3 päivää ennen päättymispäivää antaa pelivaraa kummassakin tapauksessa.'
        },
        {
          q: 'Mistä näen, milloin App Store -kokeiluni päättyvät?',
          a: 'Avaa iPhonessa Asetukset, napauta nimeäsi ja sitten Tilaukset. Recurredissa ne ovat samassa listassa verkossa ja muissa kaupoissa aloitettujen kokeilujen kanssa.'
        },
        {
          q: 'Muistuttaako Recurred automaattisesti?',
          a: 'Muistuttaa, kun laitat tilauksen muistutuksen päälle. Valitset itse, montako päivää etukäteen se tulee. Kellonaika on kaikille muistutuksille sama, ja sen voi vaihtaa Asetuksista.'
        },
        {
          q: 'Mitä Recurredissa tapahtuu, kun kokeilu päättyy?',
          a: 'Jos lisäsit kokeilun osaksi tilausta, siitä tulee maksullinen tilaus, joka uusiutuu listassasi, kunnes lopetat sen. Pelkkä kokeilu vain päättyy.'
        }
      ]
    },
    'payment-calendar': {
      metaTitle: 'Tilausten maksukalenteri iPhoneen ja Maciin | Recurred',
      metaDescription:
        'Uusiutumiset ja laskut yhdessä kalenterissa, kuukauden summa omassa valuutassasi. Tulevat kuukaudet, widgetit ja iCloud-synkronointi. Ei pankkitunnuksia.',
      name: 'Maksukalenteri',
      h1: 'Maksukalenteri kaikille tilauksille ja laskuille',
      intro:
        'Recurred merkitsee jokaisen maksun veloituspäivälleen ja näyttää kuukauden summan sekä tulossa olevat ja erääntyneet maksut omaan valuuttaasi muunnettuina. Pyyhkäisemällä eteenpäin näet, mitkä kuukaudet ovat kalliita.',
      card: 'Jokainen maksu omana päivänään, kuukauden summa ja tulevat kuukaudet.',
      alts: [
        'Maksukalenteri, jossa kunkin tilauksen kuvake näkyy sen veloituspäivänä',
        'Tämä kuukausi -widget, joka näyttää, paljonko kuukaudesta on maksettu',
        'Recurred Macissa: kuukausi ja kaikki tilaukset samassa ikkunassa'
      ],
      steps: [
        {
          title: 'Lisää kaikki, mistä maksat',
          text: 'Tilaukset, vuokra, sähkö ja vesi, vakuutukset: jokainen hintoineen, laskutusjaksoineen ja seuraavine päivämäärineen.'
        },
        {
          title: 'Avaa kalenteri',
          text: 'Jokaisen päivän kohdalla näkyvät sinä päivänä veloitettavien tilausten kuvakkeet. Yläreunassa ovat kuukauden summa sekä tulossa olevat ja erääntyneet maksut.'
        },
        {
          title: 'Katso eteenpäin',
          text: 'Pyyhkäise jopa kaksi vuotta eteenpäin, niin näet, milloin vuositilaukset ja laskut kasautuvat.'
        }
      ],
      sections: [
        {
          title: 'Kalliit kuukaudet tiedossa ajoissa',
          body: [
            'Vuositilaukset on helppo unohtaa, kunnes kolme niistä osuu samalle viikolle. Kalenterissa ne ovat oikeina päivinään kuukausia etukäteen, jokaisen kuukausimaksun rinnalla.'
          ],
          bullets: [
            'Kuukausittaiset, vuosittaiset, viikoittaiset ja mukautetut laskutusjaksot',
            'Itse maksettavat laskut, erääntyneet merkittyinä',
            'Summat kunkin tilauksen omassa valuutassa, kokonaissummat sinun valuutassasi'
          ]
        },
        {
          title: 'Kuukausi yhdellä silmäyksellä avaamatta appia',
          body: [
            'Tämä kuukausi -widgetistä näet, paljonko rahaa on jo mennyt tässä kuussa ja miltä ensi kuun menot näyttävät.'
          ]
        },
        {
          title: 'Sama kalenteri kaikilla laitteilla',
          body: [
            'iPadissa ja Macissa kalenterille riittää tilaa listasi ja summiesi rinnalla. Kaikki pysyy ajan tasalla oman iCloudisi kautta.'
          ]
        }
      ],
      limits:
        'Recurred ei lue pankki- tai korttitiliotteitasi. Kalenterissa näkyy vain se, minkä olet lisännyt listaasi.',
      faq: [
        {
          q: 'Näenkö kaikki tilausten uusiutumiset samassa kalenterissa?',
          a: 'Näet. Jokainen tilaus ja lasku näkyy veloituspäivänään, ja kuukauden yläreunasta näet kokonaissumman, vielä tulossa olevat maksut ja mahdolliset erääntyneet.'
        },
        {
          q: 'Näkyvätkö kalenterissa myös laskut, kuten vuokra?',
          a: 'Näkyvät. Merkitse lasku itse maksettavaksi, niin se näkyy kalenterissa samalla tavalla kuin tilaukset ja merkitään erääntyneeksi, jos eräpäivä menee ohi maksamatta.'
        },
        {
          q: 'Kuinka pitkälle eteenpäin voin katsoa?',
          a: 'Enintään kaksi vuotta eteen- tai taaksepäin, kuukausi kerrallaan.'
        },
        {
          q: 'Synkronoituuko se iPhonen ja Macin välillä?',
          a: 'Synkronoituu, oman yksityisen iCloudisi kautta. Tiliä ei tarvitse luoda.'
        }
      ]
    },
    'bill-reminders': {
      metaTitle: 'Muistutus laskujen eräpäivistä iPhonessa | Recurred',
      metaDescription:
        'Seuraa vuokraa, sähköä ja muita laskuja tilaustesi rinnalla. Saat muistutuksen, näet erääntyneet ja kirjaat todellisen summan. Ei pankkitunnuksia.',
      name: 'Laskumuistutukset',
      h1: 'Laskumuistutus, joka huomaa maksamatta jääneen laskun',
      intro:
        'Kaikki laskut eivät veloitu itsestään. Merkitse vuokra, sähkö tai muu lasku itse maksettavaksi, niin saat muistutuksen ennen eräpäivää ja tiedon, jos lasku jää maksamatta. Recurred kirjaa myös, paljonko todella maksoit.',
      card: 'Vuokra ja asumiskulut tilaustesi rinnalla, erääntyneet laskut merkittyinä.',
      alts: [
        'Erääntyneet laskut odottavat Recurredissa, että ne merkitään maksetuiksi',
        'Recurredin Koti-näkymä: tulevat veloitukset ja kaikki tilaukset',
        'Seuraavaksi-widget, jossa näkyvät seuraavat veloitukset hintoineen'
      ],
      steps: [
        {
          title: 'Lisää lasku',
          text: 'Valitse Vuokra, Sähkö, Vesi tai jokin muu lasku, tai kirjoita oma. Anna laskun tavallinen summa ja eräpäivä.'
        },
        {
          title: 'Merkitse se itse maksettavaksi',
          text: 'Silloin Recurred ei oleta maksun menneen läpi, vaan odottaa, että vahvistat sen.'
        },
        {
          title: 'Vahvista, mitä maksoit',
          text: 'Kun merkitset laskun maksetuksi, anna todellinen summa, jos se muuttui. Recurred tallentaa sen laskun hintahistoriaan.'
        }
      ],
      sections: [
        {
          title: 'Erääntynyt lasku ei unohdu',
          body: [
            'Maksamatta jäänyt lasku ei katoa hiljaa minnekään. Jokainen avoin maksu pysyy erääntyneiden listalla, kunnes merkitset sen maksetuksi, ja Recurred muistuttaa siitä eräpäivää seuraavana päivänä.'
          ]
        },
        {
          title: 'Laskut, joiden summa vaihtelee',
          body: [
            'Sähkö- ja vesilasku ovat harvoin kahta kertaa samansuuruisia. Kirjaa todellinen summa maksaessasi, niin kokonaissummat ja historia perustuvat oikeisiin maksuihin eivätkä arvioihin.'
          ],
          bullets: [
            'Yksi lista tilauksille ja laskuille',
            'Muistutus ennen jokaisen laskun eräpäivää, niin aikaisin kuin haluat',
            'Kaikki summat muunnettuina yhdeksi kokonaissummaksi omassa valuutassasi'
          ]
        },
        {
          title: 'Erääntyvät maksut Koti-valikossa',
          body: [
            'Seuraavaksi-widgetistä näet lähimmät veloitukset ja laskut summineen avaamatta appia.'
          ]
        }
      ],
      limits:
        'Recurred ei maksa laskuja eikä yhdisty pankkiisi tai energia- ja vesiyhtiösi palveluihin. Se muistuttaa ja pitää kirjaa, ja sinä maksat laskun siellä, missä ennenkin.',
      faq: [
        {
          q: 'Voinko seurata laskuja, joiden summa vaihtelee, kuten sähkölaskua?',
          a: 'Voit. Kun merkitset laskun maksetuksi, anna sen todellinen summa. Recurred tallentaa summan sille kuukaudelle ja pitää kokonaissummat oikeina.'
        },
        {
          q: 'Mitä tapahtuu, jos lasku jää maksamatta?',
          a: 'Se pysyy erääntyneiden listalla, kunnes merkitset sen maksetuksi, ja Recurred muistuttaa sinua eräpäivää seuraavana päivänä.'
        },
        {
          q: 'Pitääkö laskujen seurantaan yhdistää pankki?',
          a: 'Ei. Recurred ei koskaan yhdisty pankkiisi. Lisäät jokaisen laskun kerran ja vahvistat maksut itse.'
        },
        {
          q: 'Muistuttaako Recurred vuokran eräpäivästä?',
          a: 'Muistuttaa. Lisää Vuokra ja sen eräpäivä, laita muistutus päälle ja valitse, montako päivää etukäteen haluat sen.'
        }
      ]
    },
    'no-bank-login': {
      metaTitle: 'Tilausten hallinta ilman pankkitunnuksia | Recurred',
      metaDescription:
        'Seuraa tilauksia ilman pankkiyhteyttä ja tiliä. Tiedot pysyvät laitteellasi ja iCloudissasi. Lisää ne listasta, CSV-tiedostosta tai yhdellä lauseella.',
      name: 'Ei pankkitunnuksia',
      h1: 'Tilausten hallinta, joka ei koskaan kysy pankkitunnuksia',
      intro:
        'Recurred ei vaadi pankkiyhteyttä eikä tiliä. Tilauksesi pysyvät laitteellasi ja omassa iCloudissasi, eikä niitä koskaan lähetetä meille. Niiden lisääminen vie silti minuutteja, ei koko iltaa.',
      card: 'Ei pankkiyhteyttä eikä tiliä. Listasi pysyy laitteillasi ja iCloudissasi.',
      alts: [
        'Tilaukset, jotka Recurred täytti niitä kuvailevasta lauseesta',
        'Tilauksen lisääminen Recurredissa, valittavana suosittuja palveluja',
        'Recurred iPadissa: yleisnäkymä ja tilaukset rinnakkain'
      ],
      steps: [
        {
          title: 'Kuvaile, mistä maksat',
          text: 'Kirjoita tai sanele se vapaasti, esimerkiksi ”Netflix 15,49 kuussa, kuntosali 40 joka kuun 1. päivä”. Apple Intelligence täyttää tiedot laitteellasi, kun käytät kieltä, jota se tukee.'
        },
        {
          title: 'Tai lisää listasta tai tiedostosta',
          text: 'Valitse yli 1\u00a0000 valmiin palvelun joukosta tai hae mitä tahansa yritystä, niin saat sen oikean logon. Voit myös tuoda CSV-tiedoston.'
        },
        {
          title: 'Synkronoi yksityisesti',
          text: 'Laita iCloud-synkronointi päälle, niin listasi näkyy muillakin laitteillasi oman yksityisen iCloudisi kautta.'
        }
      ],
      sections: [
        {
          title: 'Pankkiyhteyden hinta',
          body: [
            'Pankkiin yhdistetyt seurantasovellukset löytävät tilaukset lukemalla tilitapahtumiasi, eli annat ulkopuoliselle pääsyn tileihisi. Recurred toimii toisin: kerrot itse kerran, mistä maksat, eikä mikään tieto raha-asioistasi lähde käsistäsi.',
            'Rehellisyyden nimissä: Recurred ei löydä tilausta, jonka olet unohtanut. Useimmat löytyvät, kun käyt läpi viime kuun tiliotteen ja katsot iPhonesta kohdan Asetukset › nimesi › Tilaukset.'
          ]
        },
        {
          title: 'Missä tietosi ovat',
          body: [
            'Kaikki lisäämäsi tallennetaan laitteellesi. Kun iCloud-synkronointi on päällä, tiedot kulkevat iPhonen, iPadin ja Macin välillä oman yksityisen iCloudisi kautta. Recurred-tiliä ei ole, eikä mikään Recurred-palvelin säilytä listaasi.'
          ],
          bullets: [
            'Ei mainoksia eikä seurantaa',
            'Anonyymit käyttötilastot vain luvallasi',
            'Logon haku verkosta lähettää vain kirjoittamasi nimen, ja haun voi poistaa käytöstä'
          ]
        },
        {
          title: 'Isommat näytöt, sama yksityisyys',
          body: [
            'iPadissa ja Macissa näet kerralla enemmän listastasi ja summistasi, samalla paikallisella tallennuksella ja samalla iCloud-synkronoinnilla.'
          ]
        }
      ],
      limits:
        'Ilman pääsyä pankkiin Recurred ei voi tunnistaa tilauksia automaattisesti eikä huomata veloitusta, jota et ole lisännyt. Lista pysyy sinun hallinnassasi.',
      faq: [
        {
          q: 'Onko tilausten seurantaan sovellusta, joka ei vaadi pankkitunnuksia?',
          a: 'On. Recurred toimii kokonaan sen varassa, mitä itse lisäät, ilman pankkiyhteyttä ja ilman tiliä.'
        },
        {
          q: 'Löytääkö Recurred tilaukseni automaattisesti?',
          a: 'Ei, koska sillä ei ole pääsyä pankkiisi. Lisääminen käy silti nopeasti: kuvaile tilaukset yhdellä lauseella (Apple Intelligencen tukemilla kielillä), valitse valmiista listasta tai tuo CSV-tiedosto.'
        },
        {
          q: 'Missä tietoni säilytetään, ja tarvitsenko tilin synkronointiin?',
          a: 'Laitteellasi ja omassa yksityisessä iCloudissasi, jos otat synkronoinnin käyttöön. Tiliä ei tarvita, eikä tilauksiasi koskaan lähetetä meille.'
        },
        {
          q: 'Voinko tuoda tilaukseni laskentataulukosta?',
          a: 'Voit. Tuo CSV-tiedosto, jossa on sarakkeet nimelle, hinnalle, valuutalle, laskutusjaksolle, aloituspäivälle ja kategorialle. Recurred voi myös antaa valmiin kehotteen, jolla muutat minkä tahansa listan tällaiseksi tiedostoksi tekoälytyökalun avulla.'
        }
      ]
    },
    optimizer: {
      metaTitle: 'Löydä turhat tilaukset: Recurred Optimizer iPhonelle',
      metaDescription:
        'Kirjaa tilaustesi käyttöä viikosta muutamaan kuukauteen. Optimizer näyttää, mitkä kannattaa lopettaa ja paljonko säästäisit vuodessa. Ei pankkitunnuksia.',
      name: 'Optimizer',
      h1: 'Selvitä, mitkä tilaukset kannattaa lopettaa ja paljonko säästät',
      intro:
        'Kaikki neuvovat lopettamaan sen, mitä et käytä, mutta kukaan ei kerro, mistä sen tietää. Optimizerin avulla sen näkee: kirjaat valitsemasi jakson ajan, kuinka usein käytät kutakin tilausta, ja Optimizer lajittelee ne ja laskee vuosisäästön, jos karsit turhat.',
      card: 'Kirjaa käyttöä jonkin aikaa, niin näet, mistä kannattaa luopua ja paljonko säästät vuodessa.',
      alts: [
        'Optimizer-yhteenveto ja lopetetuista tilauksista syntyvä vuosisäästö',
        'Kuukausittaiset menopylväät ja vuosiyhteenveto Recurredissa'
      ],
      steps: [
        {
          title: 'Valitse tilaukset ja jakso',
          text: 'Valitse tarkasteltavat tilaukset ja seurannan pituus: 1 tai 2 viikkoa, 1, 3 tai 6 kuukautta tai vuosi.'
        },
        {
          title: 'Kirjaa päivät, joina käytät niitä',
          text: 'Napauta Tänään tai valitse päivät kalenterista. Halutessasi saat päivittäisen tai viikoittaisen muistutuksen kirjaamisesta.'
        },
        {
          title: 'Katso tulos',
          text: 'Jokainen palvelu arvioidaan sen mukaan, kuinka usein käytit sitä. Harvoin tai ei koskaan käytetyistä kannattaa luopua.'
        },
        {
          title: 'Karsi ja säilytä raportti',
          text: 'Merkitse, mitkä lopetat, niin näet vuosisäästön, ja säilytä raportti, jotta voit palata siihen myöhemmin.'
        }
      ],
      sections: [
        {
          title: 'Perustuu siihen, mitä teit, ei siihen, mitä muistat',
          body: [
            'Kuukauden päästä useimmat luulevat käyttävänsä palvelua enemmän kuin oikeasti käyttävät. Kun kirjaat päivät sitä mukaa, sinulla on päätöksen tueksi omat merkintäsi, ja Optimizer hoitaa lajittelun.'
          ],
          bullets: [
            'Usein, joskus tai harvoin käytetyt yhdellä silmäyksellä',
            'Tilaukset, joita et avannut kertaakaan, nostetaan kärkeen',
            'Säästö vuodessa, omassa valuutassasi'
          ]
        },
        {
          title: 'Ero näkyy vuosisummassa',
          body: [
            'Kun lopetat tilauksen, kuukausipylväät ja vuosisummat Analyysi-näkymässä laskevat sen mukana, joten säästö näkyy eikä jää pelkäksi lupaukseksi.'
          ]
        }
      ],
      limits:
        'Recurred ei seuraa appien käyttöäsi eikä lopeta mitään puolestasi. Kirjaat käytön itse ja irtisanot tilaukset kussakin palvelussa.',
      faq: [
        {
          q: 'Mistä tiedän, mitä tilauksia en käytä?',
          a: 'Lisää ne Optimizeriin valitsemasi jakson ajaksi ja kirjaa jokainen päivä, jona käytät niitä. Lopuksi näet, mihin tuskin koskit.'
        },
        {
          q: 'Voiko Recurred irtisanoa tilaukset puolestani?',
          a: 'Ei. Se näyttää, mistä kannattaa luopua ja paljonko säästäisit. Irtisanot tilauksen itse palvelussa ja merkitset sen sitten Recurredissa lopetetuksi.'
        },
        {
          q: 'Kuinka kauan kannattaa seurata ennen päätöstä?',
          a: 'Kuukausi riittää useimpiin suoratoisto- ja sovellustilauksiin. Kuntosalin tai vuositilauksen kohdalla kolme kuukautta antaa todenmukaisemman kuvan.'
        },
        {
          q: 'Seuraako Optimizer puhelimen käyttöäni automaattisesti?',
          a: 'Ei. Recurred ei koskaan seuraa, mitä teet muissa apeissa. Napautat itse päiviä, joina käytit kutakin palvelua.'
        }
      ]
    },
    'multi-currency': {
      metaTitle: 'Tilausten hallinta eri valuutoissa iPhonella | Recurred',
      metaDescription:
        'Jokainen tilaus omassa valuutassaan, yksi summa sinun valuutassasi. 160 valuuttaa, ajantasaiset kurssit, 24 kieltä. Ei pankkitunnuksia, toimii kaikkialla.',
      name: 'Kaikki valuutat',
      h1: 'Tilaukset eri valuutoissa, yksi yhteissumma',
      intro:
        'Maksatko yhdestä palvelusta dollareina, toisesta euroina ja vuokrasi kotimaasi valuutassa? Recurred pitää jokaisen tilauksen siinä valuutassa, jossa maksat, ja laskee kaiken yhteen sinun valuutassasi.',
      card: 'Jokainen tilaus omassa valuutassaan, kaikki summat sinun valuutassasi.',
      alts: [
        'Kuukausittaiset menot, vuosiyhteenveto ja erittely valuutoittain',
        'Recurredin Koti-näkymä: tulevat veloitukset ja tilaukset'
      ],
      steps: [
        {
          title: 'Valitse perusvaluutta',
          text: 'Recurred käyttää aluksi laitteesi valuuttaa. Voit vaihtaa sen milloin tahansa Asetuksista.'
        },
        {
          title: 'Lisää tilaus siinä valuutassa, jossa maksat',
          text: 'Valitse valuutta 160 vaihtoehdosta, niin hinta täsmää tiliotteesi kanssa.'
        },
        {
          title: 'Katso yhteissumma',
          text: 'Kuukauden ja vuoden summat, kalenteri ja Optimizerin säästöt näkyvät kaikki perusvaluutassasi.'
        }
      ],
      sections: [
        {
          title: 'Ajantasaiset kurssit, myös ilman verkkoa',
          body: [
            'Recurred hakee uudet valuuttakurssit kehittäjänsä ylläpitämästä palvelusta, kun edelliset ovat päivän vanhoja. Ilman verkkoyhteyttä se käyttää viimeksi haettuja kursseja ja kertoo, jos ne ovat vanhentuneet.'
          ],
          bullets: [
            'Erittely siitä, paljonko maksat kussakin valuutassa',
            'Toimii samalla tavalla joka maassa, ilman pankkia',
            'Recurred itse on käännetty 24 kielelle'
          ]
        },
        {
          title: 'Kun elämä on kahdessa maassa',
          body: [
            'Ulkomailla asuvat ja opiskelevat sekä kaikki, jotka maksavat palveluista kahdessa maassa, näkevät yhden selvän summan, eikä valuuttoja tarvitse muuntaa päässä joka kerta.'
          ]
        }
      ],
      limits:
        'Recurred muuntaa summat vain näyttämistä ja kokonaissummia varten. Se ei siirrä rahaa eikä näytä kuluja, joita pankkisi lisää ulkomaisiin maksuihin.',
      faq: [
        {
          q: 'Muunnetaanko kokonaissumma omaan valuuttaani?',
          a: 'Muunnetaan. Jokainen summa, kaavio ja säästö näytetään perusvaluutassasi, mutta kukin tilaus säilyttää oman valuuttansa.'
        },
        {
          q: 'Mistä valuuttakurssit tulevat?',
          a: 'Recurredin kehittäjän ylläpitämästä kurssipalvelusta. Kurssit päivitetään, kun ne ovat päivän vanhoja. Palvelusta vain haetaan kurssit, eikä sinusta lähetetä sinne mitään.'
        },
        {
          q: 'Montako valuuttaa tuetaan?',
          a: '160 valuuttaa, Yhdysvaltain dollarista ja eurosta Ukrainan hryvniaan ja Intian rupiaan.'
        },
        {
          q: 'Toimiiko Recurred Suomessa?',
          a: 'Toimii. Se ei tarvitse pankkiyhteyttä, joten se toimii samoin missä tahansa maassa, 24 kielellä.'
        }
      ]
    },
    widgets: {
      metaTitle: 'Tilauswidgetit iPhoneen: Seuraavaksi ja Tämä kuukausi',
      metaDescription:
        'Seuraavat veloitukset ja tämän kuun menot suoraan Koti-valikossa. Näin Recurredin Seuraavaksi- ja Tämä kuukausi -widgetit toimivat ja näin lisäät ne.',
      name: 'Widgetit',
      h1: 'Tilauswidgetit Koti-valikkoon',
      intro:
        'Recurredin widgeteistä näet appia avaamatta, mitä on pian veloitettavana ja miten kuukausi etenee. Seuraavaksi on saatavilla pienenä ja keskikokoisena, Tämä kuukausi keskikokoisena.',
      card: 'Seuraavat veloitukset ja kuukauden menot suoraan Koti-valikossa.',
      alts: [
        'Seuraavaksi-widget, jossa näkyy kolme seuraavaa veloitusta hintoineen',
        'Tämä kuukausi -widget, joka näyttää, paljonko on maksettu tähän mennessä',
        'Recurredin Koti-näkymä: tulevat veloitukset ja tilaukset'
      ],
      steps: [
        {
          title: 'Pidä Koti-valikon tyhjää aluetta painettuna',
          text: 'Odota, kunnes apit alkavat heilua, ja napauta sitten Muokkaa ja Lisää widget.'
        },
        {
          title: 'Hae Recurredia',
          text: 'Valitse Seuraavaksi tai Tämä kuukausi ja pyyhkäise haluamaasi kokoon.'
        },
        {
          title: 'Sijoita se',
          text: 'Napauta Lisää widget ja vedä se haluamaasi paikkaan. Se pysyy itsestään ajan tasalla.'
        }
      ],
      sections: [
        {
          title: 'Seuraavaksi: mitä veloitetaan ensimmäisenä',
          body: [
            'Pieni widget näyttää yhteissumman kaikesta, mikä erääntyy seuraavana veloituspäivänä. Keskikokoinen näyttää kolme seuraavaa maksua nimineen ja hintoineen.'
          ]
        },
        {
          title: 'Tämä kuukausi: miten kuukausi etenee',
          body: [
            'Tämä kuukausi näyttää, paljonko kuukauden menoista on jo maksettu ja miltä ensi kuun menot näyttävät.'
          ],
          bullets: [
            'Vaalea, tumma ja sävytetty Koti-valikko',
            'Summat perusvaluutassasi',
            'Myös iPadissa ja Macin työpöydällä'
          ]
        }
      ],
      limits:
        'Lukitun näytön widgetejä ei vielä ole. Widgeteistä näet tiedot, mutta muutokset tehdään apissa.',
      faq: [
        {
          q: 'Mitä Recurredin widgetit näyttävät?',
          a: 'Seuraavaksi näyttää pian veloitettavat maksut summineen. Tämä kuukausi näyttää, paljonko tässä kuussa on maksettu, ja ennusteen ensi kuulle.'
        },
        {
          q: 'Mitä kokoja on saatavilla?',
          a: 'Seuraavaksi on pieni ja keskikokoinen, Tämä kuukausi keskikokoinen.'
        },
        {
          q: 'Onko lukitun näytön widgetejä?',
          a: 'Ei vielä. Molemmat widgetit toimivat iPhonen ja iPadin Koti-valikossa sekä Macin työpöydällä.'
        },
        {
          q: 'Ovatko widgetit ilmaisia?',
          a: 'Ovat. Ne kuuluvat ilmaiseen lataukseen.'
        }
      ]
    },
    'iphone-duo': {
      metaTitle: 'Tilausten hallinta iPhone Duolle | Recurred',
      metaDescription:
        'Recurredissa on iPhone Duolle omat asettelut: taitettuna koko ulkonäyttö, avattuna kaksi saraketta taitteen molemmin puolin. Ilmainen App Storessa.',
      name: 'iPhone Duo',
      h1: 'Tilausten hallinta, joka on tehty iPhone Duolle',
      intro:
        'Useimmat apit vain venyvät iPhone Duossa. Recurredilla on oma asettelu kumpaankin asentoon: koko ulkonäyttö taitettuna ja avattuna kaksi saraketta, jotka kohtaavat tarkalleen saranan kohdalla.',
      card: 'Oma asettelu taitettuna ja auki. Avattuna sarakkeet kohtaavat taitteen kohdalla.',
      alts: [
        'Recurred avatussa iPhone Duossa: kuukausi ja tulevat veloitukset kahdessa sarakkeessa',
        'Recurred taitetussa iPhone Duossa, koko ulkonäyttö käytössä',
        'Maksukalenteri, joka näyttää, minä päivänä kukin tilaus veloitetaan'
      ],
      steps: [
        {
          title: 'Käytä taitettuna',
          text: 'Ulkonäytöllä toimii koko appi järjestelmäsarakkeen vieressä, ja työkalupalkki kulkee sivussa.'
        },
        {
          title: 'Avaa, niin näet enemmän',
          text: 'Koti, Analyysi ja tilauksen tiedot jakautuvat kahteen sarakkeeseen, jotka kohtaavat tarkalleen taitteen kohdalla.'
        },
        {
          title: 'Käännä miten päin tahansa',
          text: 'Pysty- tai vaakasuunnassa, vasemmalta oikealle tai oikealta vasemmalle: jokainen asento säilyttää oman asettelunsa.'
        }
      ],
      sections: [
        {
          title: 'Kaksi saraketta, jako saranan kohdalla',
          body: [
            'Avattuna Recurred näyttää kuukauden ja seuraavaksi erääntyvät maksut vierekkäin, samoin tilauslistan ja valitun tilauksen tiedot. Mikään ei jää taitteen päälle, joten kumpikin puolisko on helppo lukea.'
          ]
        },
        {
          title: 'Taitettuna ilman hukkatilaa',
          body: [
            'Ulkonäyttö on kapea ja korkea, ja järjestelmäsarake kulkee sen toisessa reunassa. Recurred asettuu sen ympärille, joten painikkeet ja summat pysyvät erillään kellosta ja kamerasta.'
          ]
        },
        {
          title: 'Sama lista kaikilla laitteillasi',
          body: [
            'Kaikki, mitä lisäät iPhone Duossa, on myös iPadissasi ja Macissasi oman iCloudisi kautta.'
          ]
        }
      ],
      limits:
        'iPhone Duon asettelut vaativat iOS-version, jonka kanssa iPhone Duo toimitetaan. Muissa iPhoneissa Recurred käyttää tavallista iPhone-asetteluaan.',
      faq: [
        {
          q: 'Onko Recurred optimoitu iPhone Duolle?',
          a: 'On. Sillä on omat asettelut taitetun laitteen ulkonäytölle ja avatun laitteen sisänäytölle, jossa näkymä jakautuu kahteen sarakkeeseen taitteen kohdalta.'
        },
        {
          q: 'Mikä muuttuu, kun avaan sen?',
          a: 'Koti, Analyysi ja tilauksen tiedot levittäytyvät kahteen sarakkeeseen, yksi saranan kummallekin puolelle, joten näet kerralla enemmän.'
        },
        {
          q: 'Synkronoituvatko tietoni iPhone Duon ja muiden laitteideni välillä?',
          a: 'Synkronoituvat, oman yksityisen iCloudisi kautta, eikä tiliä tarvitse luoda.'
        },
        {
          q: 'Onko se ilmainen iPhone Duossa?',
          a: 'On. Se on sama ilmainen lataus kuin kaikissa muissakin iPhoneissa, iPadeissa ja Maceissa.'
        }
      ]
    },
    'mac-ipad': {
      metaTitle: 'Tilausten hallinta Macille, iPadille ja iPhonelle | Recurred',
      metaDescription:
        'Natiivi Mac-appi sekä iPad, iPhone ja iPhone Duo, synkronoituna oman iCloudisi kautta. Yksi ilmainen lataus, ei tiliä eikä pankkiyhteyttä.',
      name: 'Mac ja iPad',
      h1: 'Tilausten hallinta Macille, iPadille ja iPhonelle',
      intro:
        'Recurred on natiivi appi jokaisella laitteella, ei sopivaksi venytetty puhelinappi. Lisää tilaus iPhonessa, niin se on jo Macissa ja iPadissa oman iCloudisi kautta.',
      card: 'Natiivi appi Macissa, iPadissa, iPhonessa ja iPhone Duossa, synkronoituna iCloudin kautta.',
      alts: [
        'Recurred natiivina Mac-appina: kuukausi, tulevat veloitukset ja kaikki tilaukset',
        'Recurred iPadissa: yleisnäkymä ja tilaukset rinnakkain',
        'Recurred avatussa iPhone Duossa kahdessa sarakkeessa'
      ],
      steps: [
        {
          title: 'Lataa kerran',
          text: 'Yksi ilmainen lataus App Storesta kattaa iPhonen, iPadin ja Macin.'
        },
        {
          title: 'Laita iCloud-synkronointi päälle',
          text: 'Tee tämä jokaisella laitteella, jolla olet kirjautunut samalla Apple-tilillä. Recurred-tiliä ei tarvita.'
        },
        {
          title: 'Käytä sitä, joka on käsillä',
          text: 'Yhdellä laitteella tehdyt muutokset näkyvät muillakin.'
        }
      ],
      sections: [
        {
          title: 'Aito Mac-appi',
          body: [
            'macOS 15:ssä tai uudemmassa Recurred toimii natiivina Mac-appina ikkunassa, jonka kokoa voit muuttaa, ja summasi, kalenterisi ja listasi levittäytyvät näytölle. Mukana tulevat myös työpöydän widgetit.'
          ]
        },
        {
          title: 'iPadissa näet enemmän kerralla',
          body: [
            'iPadissa yleisnäkymä, tulevat veloitukset ja tilaukset ovat rinnakkain, ja tilauksen tiedot avautuvat listan viereen.'
          ],
          bullets: [
            'iPadOS 18 tai uudempi',
            'Sama lista ja asetukset iCloudin kautta'
          ]
        },
        {
          title: 'Ja iPhone Duossa',
          body: [
            'iPhone Duossa on omat asettelut taitettuna ja auki, ja avattuna näkymä jakautuu kahteen sarakkeeseen taitteen kohdalta.'
          ]
        }
      ],
      limits:
        'Synkronointi vaatii iCloudin jokaisella laitteella samalla Apple-tilillä. Android-, Windows- tai verkkoversiota ei ole.',
      faq: [
        {
          q: 'Onko Recurredista aito Mac-versio?',
          a: 'On. Recurred on natiivi Mac-appi macOS 15:lle tai uudemmalle, ei Macissa toimiva iPad-appi.'
        },
        {
          q: 'Toimiiko iCloud-synkronointi iPhonen, iPadin ja Macin välillä?',
          a: 'Toimii. Laita synkronointi päälle jokaisella laitteella samalla Apple-tilillä, niin listasi pysyy ajan tasalla yksityisen iCloudisi kautta.'
        },
        {
          q: 'Pitääkö se ostaa uudelleen jokaiselle laitteelle?',
          a: 'Ei. Se on yksi ilmainen lataus App Storesta iPhonelle, iPadille ja Macille.'
        },
        {
          q: 'Onko Androidille tai Windowsille versiota?',
          a: 'Ei ole. Recurred on tehty vain Applen laitteille, jotta se olisi täysin natiivi jokaisella.'
        }
      ]
    }
  }
} satisfies FeaturesCopy
