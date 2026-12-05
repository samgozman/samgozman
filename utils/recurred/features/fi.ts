import type { FeaturesCopy } from './types'

export default {
  hub: {
    metaTitle: 'Recurredin ominaisuudet: tilausten ja laskujen seuranta',
    metaDescription:
      'Maksukalenteri, kokeilumuistutukset, erääntyneet laskut, kaikki valuutat, widgetit ja Optimizer. iPhone, iPad, Mac, iPhone Duo. Ei pankkitunnuksia.',
    h1: 'Kaikki, mitä Recurred osaa, yksi asia kerrallaan',
    intro:
      'Recurred kokoaa tilauksesi ja laskusi yhteen yksityiseen listaan, muistuttaa ennen kuin raha lähtee ja näyttää, mistä kannattaa luopua. Valitse ominaisuus ja katso, miten se toimii.',
    faq: [
      {
        q: 'Onko Recurred ilmainen?',
        a: 'On. Recurredin voi ladata ilmaiseksi, siinä ei ole mainoksia, eikä tilausten seuraamiseen tarvita tilausta.'
      },
      {
        q: 'Tarvitseeko Recurred pankkitunnuksiani?',
        a: 'Ei. Lisäät itse, mistä maksat: kuvailemalla sen lauseella kielellä, jota Apple Intelligence tukee, valitsemalla suosittujen palvelujen listasta tai CSV-tiedostosta. Pankkiyhteyttä ei ole, eikä tiliä tarvitse luoda.'
      },
      {
        q: 'Millä laitteilla se toimii?',
        a: 'iPhonessa, jossa on iOS 18 tai uudempi, iPhone Duossa taitettuna tai auki, iPadissa, jossa on iPadOS 18 tai uudempi, sekä Macissa, jossa on macOS 15 tai uudempi. Yksi lataus kattaa ne kaikki, ja ne pysyvät ajan tasalla iCloudisi kautta.'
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
      metaTitle: 'Muistutus ennen kuin ilmainen kokeilu päättyy | Recurred',
      metaDescription:
        'Muistutus ennen kuin ilmainen kokeilu muuttuu maksulliseksi, ja ensimmäinen maksu näkyy kalenterissa. Ei tiliä, ei pankkitunnuksia. Ilmainen App Storessa.',
      name: 'Kokeilumuistutukset',
      h1: 'Muistutus ennen kuin ilmainen kokeilu muuttuu maksulliseksi',
      intro:
        'Lisää ilmainen kokeilu ja sen päättymispäivä, niin Recurred muistuttaa sinua ennen kuin siitä tulee maksullinen. Ehdit päättää, pidätkö sen, ja ensimmäinen maksu odottaa kalenterissa joka tapauksessa.',
      card: 'Muistutus ennen kuin kokeilusta tulee maksu, niin ajoissa kuin tarvitset.',
      alts: [
        'Tilauksen lisääminen Recurredissa, valittavana suosittuja palveluja',
        'Maksukalenteri, joka näyttää, minä päivänä kukin tilaus veloitetaan',
        'Seuraavaksi-widget, jossa näkyvät seuraavat veloitukset hintoineen'
      ],
      steps: [
        {
          title: 'Lisää kokeilu',
          text: 'Valitse palvelu tai kirjoita sen nimi, ja anna kokeilun päättymispäivä sekä hinta, joka sen jälkeen veloitetaan.'
        },
        {
          title: 'Valitse, milloin saat muistutuksen',
          text: 'Laita sen muistutus päälle: samana päivänä tai 1, 2, 3, 7, 14, 30 tai 90 päivää ennen.'
        },
        {
          title: 'Päätä ajoissa',
          text: 'Irtisano kokeilu palvelussa ennen ensimmäistä veloitusta, tai pidä se, niin Recurred seuraa sitä siitä lähtien maksullisena tilauksena.'
        }
      ],
      sections: [
        {
          title: 'Miksi muistutusappi on parempi kuin kalenterihälytys',
          body: [
            'Kalenterin tai Muistutusten hälytys on olemassa vain, jos muistat luoda sen, eikä se tiedä hinnasta mitään. Verkkosivustolla, kuntosalilla tai toisessa kaupassa aloitetut kokeilut eivät näy iPhonesi asetuksissa lainkaan.',
            'Recurredissa kokeilu on kaiken muun maksamasi rinnalla: päättymispäivä, sen jälkeinen hinta ja muistutus valitsemaasi kellonaikaan.'
          ],
          bullets: [
            'Näyttää kokeilun muodossa ”Kokeilu päättyy huomenna” tai ”3 päivän päästä”, joten se erottuu',
            'Näyttää kokeilun jälkeisen ensimmäisen maksun maksukalenterissa',
            'Toimii App Store -kokeiluille ja mille tahansa muulle palvelulle'
          ]
        },
        {
          title: 'Ensimmäinen maksu on jo kalenterissa',
          body: [
            'Maksulliseksi muuttuva kokeilu alkaa laskuttaa päättymispäivänään. Maksu näkyy maksukalenterissa ja kuukauden summassa, joten näet sen tulevan ennen kuin se veloitetaan.'
          ]
        },
        {
          title: 'Myös Koti-valikossa',
          body: [
            'Seuraavaksi-widget näyttää pian veloitettavat maksut avaamatta appia, myös kokeilun jälkeisen ensimmäisen maksun.'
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
          a: 'Avaa iPhonessa Asetukset, napauta nimeäsi ja sitten Tilaukset. Recurredissa pidät ne samassa paikassa verkkosivustoilla ja muissa kaupoissa aloitettujen kokeilujen kanssa.'
        },
        {
          q: 'Muistuttaako Recurred automaattisesti?',
          a: 'Kyllä, kun laitat tilauksen muistutuksen päälle. Valitset, montako päivää etukäteen, ja asetuksista yhden kellonajan kaikille muistutuksille.'
        },
        {
          q: 'Mitä Recurredissa tapahtuu, kun kokeilu päättyy?',
          a: 'Tilauksen osana lisätty kokeilu muuttuu maksulliseksi tilaukseksi ja uusiutuu listassasi, kunnes lopetat sen. Erillinen kokeilu yksinkertaisesti päättyy.'
        }
      ]
    },
    'payment-calendar': {
      metaTitle: 'Tilausten maksukalenteri iPhoneen ja Maciin | Recurred',
      metaDescription:
        'Kaikki uusiutumiset ja laskut samassa kalenterissa, kuukauden summa omassa valuutassasi. Selaa tulevia kuukausia, synkronoi iCloudilla. Ei pankkitunnuksia.',
      name: 'Maksukalenteri',
      h1: 'Maksukalenteri kaikille tilauksille ja laskuille',
      intro:
        'Recurred merkitsee jokaisen maksun sen veloituspäivälle ja näyttää kuukauden summan sekä tulossa olevat ja erääntyneet maksut omaan valuuttaasi muunnettuina. Pyyhkäise eteenpäin ja näe, mitkä kuukaudet tulevat kalliiksi.',
      card: 'Jokainen maksu omana päivänään, kuukauden summa ja tulevat kuukaudet.',
      alts: [
        'Maksukalenteri, jossa kunkin tilauksen kuvake näkyy sen veloituspäivänä',
        'Tämä kuukausi -widget, joka näyttää, paljonko kuukaudesta on maksettu',
        'Recurred Macissa: kuukausi ja kaikki tilaukset samassa ikkunassa'
      ],
      steps: [
        {
          title: 'Lisää, mistä maksat',
          text: 'Tilaukset, vuokra, sähkö ja vesi, vakuutukset: jokainen hintoineen, laskutusjaksoineen ja seuraavine päivämäärineen.'
        },
        {
          title: 'Avaa kalenteri',
          text: 'Jokaisessa päivässä näkyvät silloin veloitettavien kuvakkeet, ja yläosassa näkyvät kuukauden summa sekä tulossa olevat ja erääntyneet summat.'
        },
        {
          title: 'Katso eteenpäin',
          text: 'Pyyhkäise mihin tahansa kuukauteen jopa kaksi vuotta eteenpäin ja näe, milloin vuositilaukset ja laskut kasautuvat.'
        }
      ],
      sections: [
        {
          title: 'Näe kalliit kuukaudet ajoissa',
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
            'Tämä kuukausi -widget näyttää, paljonko rahaa on jo mennyt tässä kuussa ja millaisilta ensi kuun menot näyttävät.'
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
        'Recurred ei lue pankki- tai korttitiliotteitasi. Kalenteri näyttää sen, minkä lisäät, joten se on vain niin kattava kuin listasi.',
      faq: [
        {
          q: 'Näenkö kaikki tilausten uusiutumiset samassa kalenterissa?',
          a: 'Näet. Jokainen tilaus ja lasku näkyy veloituspäivänään, ja kuukauden yläosa laskee yhteen kokonaissumman, vielä tulossa olevat ja mahdolliset erääntyneet.'
        },
        {
          q: 'Näkyvätkö kalenterissa myös laskut, kuten vuokra?',
          a: 'Näkyvät. Merkitse lasku itse maksettavaksi, niin se näkyy kalenterissa kuten mikä tahansa tilaus, ja se merkitään erääntyneeksi, jos päivä menee ohi maksamatta.'
        },
        {
          q: 'Kuinka pitkälle eteenpäin voin katsoa?',
          a: 'Jopa kaksi vuotta kumpaankin suuntaan, kuukausi kerrallaan.'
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
      h1: 'Laskumuistutukset, jotka tietävät, mitä et ole maksanut',
      intro:
        'Kaikki laskut eivät veloitu itsestään. Merkitse vuokra, sähkö tai muu lasku itse maksettavaksi, niin Recurred muistuttaa ennen eräpäivää, kertoo, jos päivä menee ohi maksamatta, ja kirjaa, paljonko todella maksoit.',
      card: 'Vuokra ja asumisen laskut tilausten rinnalla, erääntyneet merkittyinä.',
      alts: [
        'Erääntyneet laskut odottavat Recurredissa, että ne merkitään maksetuiksi',
        'Recurredin Koti-näkymä: tulevat veloitukset ja kaikki tilaukset',
        'Seuraavaksi-widget, jossa näkyvät seuraavat veloitukset hintoineen'
      ],
      steps: [
        {
          title: 'Lisää lasku',
          text: 'Valitse Vuokra, Sähkö, Vesi tai muu lasku tai kirjoita oma, ja anna sen tavallinen summa ja eräpäivä.'
        },
        {
          title: 'Merkitse se itse maksettavaksi',
          text: 'Silloin Recurred odottaa, että vahvistat jokaisen maksun, sen sijaan että olettaisi sen menneen läpi.'
        },
        {
          title: 'Vahvista, mitä maksoit',
          text: 'Kun merkitset laskun maksetuksi, anna todellinen summa, jos se muuttui. Recurred tallentaa sen laskun hintahistoriaan.'
        }
      ],
      sections: [
        {
          title: 'Erääntynyt on tila, ei arvaus',
          body: [
            'Maksamatta jäänyt lasku ei katoa hiljaa. Jokainen maksamaton maksu pysyy erääntyneiden listalla, kunnes merkitset sen maksetuksi, ja Recurred muistuttaa sinua eräpäivää seuraavana päivänä.'
          ]
        },
        {
          title: 'Laskut, jotka muuttuvat joka kuukausi',
          body: [
            'Sähkö ja vesi maksavat harvoin kahdesti saman verran. Kirjaa todellinen summa, kun maksat, niin summasi ja historiasi seuraavat sitä, mitä oikeasti maksoit, eivätkä arviota.'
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
            'Seuraavaksi-widget näyttää seuraavat veloitukset summineen, myös laskut, avaamatta appia.'
          ]
        }
      ],
      limits:
        'Recurred ei maksa laskuja eikä yhdisty pankkiisi tai energia- ja vesiyhtiösi palveluihin. Se muistuttaa ja pitää kirjaa, ja sinä maksat laskun siellä, missä aina ennenkin.',
      faq: [
        {
          q: 'Voinko seurata laskuja, jotka muuttuvat joka kuukausi, kuten sähköä?',
          a: 'Voit. Kun merkitset laskun maksetuksi, anna sen todellinen summa. Recurred tallentaa summan sille kuukaudelle ja pitää kokonaissummasi oikeina.'
        },
        {
          q: 'Mitä tapahtuu, jos lasku jää maksamatta?',
          a: 'Se pysyy erääntyneiden listalla, kunnes merkitset sen maksetuksi, ja Recurred muistuttaa sinua eräpäivää seuraavana päivänä.'
        },
        {
          q: 'Pitääkö pankki yhdistää, jotta voin seurata laskuja?',
          a: 'Ei. Recurred ei koskaan yhdisty pankkiisi. Lisäät jokaisen laskun kerran ja vahvistat maksut itse.'
        },
        {
          q: 'Voiko se muistuttaa vuokrasta?',
          a: 'Voi. Lisää Vuokra ja sen eräpäivä, laita muistutus päälle ja valitse, montako päivää etukäteen haluat sen.'
        }
      ]
    },
    'no-bank-login': {
      metaTitle: 'Tilausten seuranta ilman pankkitunnuksia | Recurred',
      metaDescription:
        'Ei pankkiyhteyttä, ei tiliä. Tilauksesi pysyvät laitteellasi ja iCloudissasi. Lisää listasta, CSV:nä tai lauseella Apple Intelligencen tukemalla kielellä.',
      name: 'Ei pankkitunnuksia',
      h1: 'Tilausten seuranta, joka ei koskaan kysy pankkitunnuksia',
      intro:
        'Recurredissa ei ole pankkiyhteyttä eikä tiliä. Tilauksesi pysyvät laitteellasi ja omassa iCloudissasi, eikä niitä koskaan lähetetä meille. Niiden lisääminen vie silti minuutteja, ei koko iltaa.',
      card: 'Ei pankkiyhteyttä, ei tiliä, eikä listasi koskaan lähde laitteiltasi ja iCloudista.',
      alts: [
        'Tilaukset, jotka Recurred täytti niitä kuvailevasta lauseesta',
        'Tilauksen lisääminen Recurredissa, valittavana suosittuja palveluja',
        'Recurred iPadissa: yleisnäkymä ja tilaukset rinnakkain'
      ],
      steps: [
        {
          title: 'Kuvaile, mistä maksat',
          text: 'Kirjoita tai sanele se tavallisin sanoin, esimerkiksi ”Netflix 15,49 kuukaudessa, kuntosali 40 kuun 1. päivänä”. Apple Intelligence täyttää tiedot laitteellasi, kun kirjoitat kielellä, jota se tukee.'
        },
        {
          title: 'Tai valitse ja tuo',
          text: 'Valitse 1 329 valmiin palvelun joukosta, hae mitä tahansa yritystä saadaksesi sen oikean logon tai tuo CSV-tiedosto.'
        },
        {
          title: 'Synkronoi yksityisesti',
          text: 'Laita iCloud-synkronointi päälle, niin listasi näkyy muillakin laitteillasi oman yksityisen iCloudisi kautta.'
        }
      ],
      sections: [
        {
          title: 'Mitä pankkiyhteys maksaisi sinulle',
          body: [
            'Pankkiin yhdistetyt seurantasovellukset löytävät tilaukset lukemalla tilitapahtumiasi, mikä tarkoittaa, että annat ulkopuoliselle pääsyn tileihisi. Recurred kulkee toista tietä: kerrot kerran, mistä maksat, eikä mikään taloudellinen tieto koskaan lähde käsistäsi.',
            'Kääntöpuoli on rehellinen: Recurred ei voi löytää tilausta, jonka olet unohtanut. Kun avaat iPhonessa Asetukset, napautat nimeäsi ja sitten Tilaukset ja käyt läpi viime kuun tiliotteen, löydät useimmat.'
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
          q: 'Onko olemassa tilausten seurantaa, joka ei tarvitse pankkitunnuksia?',
          a: 'On. Recurred toimii kokonaan sen varassa, mitä itse lisäät, ilman pankkiyhteyttä ja ilman tiliä.'
        },
        {
          q: 'Löytääkö Recurred tilaukseni automaattisesti?',
          a: 'Ei. Ilman pääsyä pankkiin se ei pysty siihen. Lisääminen käy silti nopeasti: kuvaile tilaukset yhdellä lauseella kielellä, jota Apple Intelligence tukee, valitse valmiista listasta tai tuo CSV-tiedosto.'
        },
        {
          q: 'Missä tietoni säilytetään, ja tarvitsenko tilin synkronointiin?',
          a: 'Laitteellasi ja omassa yksityisessä iCloudissasi, jos otat synkronoinnin käyttöön. Tiliä ei tarvita, eikä tilauksiasi koskaan lähetetä meille.'
        },
        {
          q: 'Voinko tuoda tilaukseni taulukosta?',
          a: 'Voit. Tuo CSV-tiedosto, jossa on sarakkeet nimelle, hinnalle, valuutalle, laskutusjaksolle, aloituspäivälle ja kategorialle. Recurred voi myös antaa valmiin kehotteen, jolla muutat minkä tahansa listan tällaiseksi tiedostoksi tekoälytyökalun avulla.'
        }
      ]
    },
    optimizer: {
      metaTitle: 'Löydä turhat tilaukset: Recurred Optimizer iPhonelle',
      metaDescription:
        'Kirjaa viikon tai muutaman kuukauden ajan, miten usein käytät tilauksiasi. Optimizer näyttää, mitä karsia ja paljonko säästät vuodessa. Ei pankkitunnuksia.',
      name: 'Optimizer',
      h1: 'Selvitä, mitkä tilaukset kannattaa lopettaa ja paljonko säästät',
      intro:
        'Kaikki neuvovat lopettamaan sen, mitä et käytä, mutta kukaan ei kerro, mistä sen tietää. Optimizer pyytää sinua kirjaamaan todellisen käytön valitsemasi jakson ajan, lajittelee tilauksesi sen mukaan ja näyttää, paljonko säästät vuodessa karsimalla loput.',
      card: 'Kirjaa todellista käyttöä jonkin aikaa ja näe, mistä luopua ja paljonko säästät vuodessa.',
      alts: [
        'Optimizer-yhteenveto ja lopetetuista tilauksista syntyvä vuosisäästö',
        'Kuukausittaiset menopylväät ja vuosiyhteenveto Recurredissa'
      ],
      steps: [
        {
          title: 'Valitse tilaukset ja jakso',
          text: 'Valitse, mitä haluat tarkastella, ja seuraa sitä 1 tai 2 viikkoa, 1, 3 tai 6 kuukautta tai vuoden.'
        },
        {
          title: 'Kirjaa päivät, joina käytät niitä',
          text: 'Napauta Tänään tai napauta päiviä kalenterissa. Halutessasi saat päivittäisen tai viikoittaisen muistutuksen kirjaamisesta.'
        },
        {
          title: 'Katso tulos',
          text: 'Jokainen palvelu arvioidaan sen mukaan, kuinka usein käytit sitä. Harvoin tai ei lainkaan käytetyt ovat niitä, joista kannattaa luopua.'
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
            'Kuukauden päästä useimmat uskovat käyttävänsä palvelua enemmän kuin oikeasti käyttävät. Kun kirjaat päivät sitä mukaa, sinulla on päätöksen tueksi omat merkintäsi, ja Optimizer hoitaa lajittelun.'
          ],
          bullets: [
            'Usein, joskus tai harvoin käytetyt yhdellä silmäyksellä',
            'Tilaukset, joita et avannut kertaakaan, nostetaan ensimmäisiksi',
            'Säästö vuodessa, omassa valuutassasi'
          ]
        },
        {
          title: 'Näe ero vuosisummassasi',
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
          a: 'Seuraa niitä Optimizerin avulla valitsemasi jakson ajan ja kirjaa jokainen päivä, jona käytät niitä. Lopuksi näet, mihin tuskin koskit.'
        },
        {
          q: 'Voiko Recurred irtisanoa tilaukset puolestani?',
          a: 'Ei. Se näyttää, mistä luopua ja paljonko säästäisit. Irtisanot itse palvelussa ja merkitset sen sitten Recurredissa lopetetuksi.'
        },
        {
          q: 'Kuinka kauan kannattaa seurata ennen päätöstä?',
          a: 'Kuukausi riittää useimpiin suoratoisto- ja sovellustilauksiin. Kuntosalista tai vuositilauksesta kolme kuukautta antaa reilumman kuvan.'
        },
        {
          q: 'Seuraako Optimizer puhelimen käyttöäni automaattisesti?',
          a: 'Ei. Recurred ei koskaan seuraa, mitä teet muissa apeissa. Napautat itse päiviä, joina käytit kutakin palvelua.'
        }
      ]
    },
    'multi-currency': {
      metaTitle: 'Tilausten seuranta eri valuutoissa iPhonella | Recurred',
      metaDescription:
        'Jokainen tilaus omassa valuutassaan, yksi summa sinun valuutassasi. 160 valuuttaa, ajantasaiset kurssit, 24 kieltä. Ei pankkitunnuksia, toimii kaikkialla.',
      name: 'Kaikki valuutat',
      h1: 'Seuraa tilauksia missä tahansa valuutassa, näe yksi summa',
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
          text: 'Recurred käyttää aluksi laitteesi valuuttaa. Voit vaihtaa sen milloin tahansa asetuksista.'
        },
        {
          title: 'Lisää jokainen tilaus niin kuin maksat sen',
          text: 'Valitse sen valuutta 160 vaihtoehdosta, jotta hinta vastaa tiliotettasi täsmälleen.'
        },
        {
          title: 'Lue yksi summa',
          text: 'Kuukauden ja vuoden summat, kalenteri ja Optimizerin säästöt näkyvät kaikki perusvaluutassasi.'
        }
      ],
      sections: [
        {
          title: 'Kurssit pysyvät ajan tasalla, myös ilman yhteyttä',
          body: [
            'Recurred päivittää valuuttakurssit kehittäjänsä ylläpitämästä palvelusta, kun ne ovat päivän vanhoja. Ilman verkkoyhteyttä se käyttää viimeisimpiä kurssejaan ja kertoo, jos ne vanhentuvat.'
          ],
          bullets: [
            'Erittely siitä, paljonko maksat kussakin valuutassa',
            'Toimii samoin kaikissa maissa, eikä pankkia tarvita',
            'Recurred itse puhuu 24 kieltä'
          ]
        },
        {
          title: 'Tehty arkeen, joka ulottuu yli rajojen',
          body: [
            'Ulkomailla asuvat, ulkomailla opiskelevat ja kaikki, jotka maksavat palveluista kahdessa maassa, saavat yhden rehellisen luvun sen sijaan, että muuntaisivat summia päässään joka kerta.'
          ]
        }
      ],
      limits:
        'Recurred muuntaa summat vain näyttämistä ja kokonaissummia varten. Se ei siirrä rahaa eikä näytä kuluja, joita pankkisi lisää ulkomaisiin maksuihin.',
      faq: [
        {
          q: 'Muunnetaanko kokonaissumma omaan valuuttaani?',
          a: 'Kyllä. Jokainen summa, kaavio ja säästö näytetään perusvaluutassasi, ja jokainen tilaus pitää oman valuuttansa.'
        },
        {
          q: 'Mistä valuuttakurssit tulevat?',
          a: 'Recurredin kehittäjän ylläpitämästä kurssipalvelusta. Ne päivittyvät, kun ne ovat päivän vanhoja, ja vain kurssit haetaan: sinusta ei lähetetä mitään.'
        },
        {
          q: 'Montako valuuttaa tuetaan?',
          a: 'Satakuusikymmentä, Yhdysvaltain dollarista ja eurosta Ukrainan hryvniaan ja Intian rupiaan.'
        },
        {
          q: 'Toimiiko se Yhdysvaltojen ulkopuolella, esimerkiksi Suomessa?',
          a: 'Toimii. Se ei tarvitse pankkiyhteyttä, joten se toimii samoin missä tahansa maassa, 24 kielellä.'
        }
      ]
    },
    widgets: {
      metaTitle: 'Tilauswidgetit iPhoneen: Seuraavaksi ja Tämä kuukausi',
      metaDescription:
        'Näe seuraavat veloitukset ja tämän kuun menot Koti-valikossa. Mitä Recurredin Seuraavaksi- ja Tämä kuukausi -widgetit näyttävät, koot ja käyttöönotto.',
      name: 'Widgetit',
      h1: 'Tilauswidgetit Koti-valikkoon',
      intro:
        'Recurredin widgetit näyttävät, mitä on pian veloitettavana ja miten kuukausi etenee, avaamatta appia. Seuraavaksi on saatavilla pienenä ja keskikokoisena, Tämä kuukausi keskikokoisena.',
      card: 'Seuraavat veloitukset ja kuukauden menot suoraan Koti-valikossa.',
      alts: [
        'Seuraavaksi-widget, jossa näkyy kolme seuraavaa veloitusta hintoineen',
        'Tämä kuukausi -widget, joka näyttää, paljonko on maksettu tähän mennessä',
        'Recurredin Koti-näkymä: tulevat veloitukset ja tilaukset'
      ],
      steps: [
        {
          title: 'Pidä Koti-valikon tyhjää aluetta painettuna',
          text: 'Odota, kunnes apit alkavat heilua, ja napauta sitten Muokkaa ja Lisää widgetti.'
        },
        {
          title: 'Hae Recurredia',
          text: 'Valitse Seuraavaksi tai Tämä kuukausi ja pyyhkäise haluamaasi kokoon.'
        },
        {
          title: 'Sijoita se',
          text: 'Napauta Lisää widgetti ja vedä se haluamaasi paikkaan. Se pysyy itsestään ajan tasalla.'
        }
      ],
      sections: [
        {
          title: 'Seuraavaksi: mitä veloitetaan ensimmäisenä',
          body: [
            'Pieni widget kokoaa summineen kaiken, mikä erääntyy seuraavana veloituspäivänä. Keskikokoinen näyttää kolme seuraavaa maksua nimineen ja hintoineen.'
          ]
        },
        {
          title: 'Tämä kuukausi: miten kuukausi etenee',
          body: [
            'Tämä kuukausi näyttää, paljonko kuukauden menoista on jo maksettu ja millaisilta ensi kuun menot näyttävät.'
          ],
          bullets: [
            'Vaalea, tumma ja sävytetty Koti-valikko',
            'Summat perusvaluutassasi',
            'Myös iPadissa ja Macin työpöydällä'
          ]
        }
      ],
      limits:
        'Lukitun näytön widgettejä ei vielä ole, ja widgetit ovat katsomista eivätkä muokkaamista varten: muutokset tehdään apissa.',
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
          q: 'Onko lukitun näytön widgettejä?',
          a: 'Ei vielä. Molemmat widgetit ovat Koti-valikkoon iPhonessa ja iPadissa sekä Macin työpöydälle.'
        },
        {
          q: 'Ovatko widgetit ilmaisia?',
          a: 'Ovat, ne sisältyvät ilmaiseen lataukseen.'
        }
      ]
    },
    'iphone-duo': {
      metaTitle: 'Tilausten seuranta iPhone Duolle | Recurred',
      metaDescription:
        'Recurred on tehty iPhone Duolle omin asetteluin taitettuna ja auki: koko ulkonäyttö sekä kaksi taitteesta jakautuvaa saraketta. Ilmainen App Storessa.',
      name: 'iPhone Duo',
      h1: 'Tilausten seuranta, joka on tehty iPhone Duolle',
      intro:
        'Useimmat apit vain venyvät iPhone Duossa. Recurredilla on oma asettelu kumpaankin asentoon: koko ulkonäyttö taitettuna ja avattuna kaksi saraketta, jotka kohtaavat tarkalleen saranan kohdalla.',
      card: 'Oma asettelu taitettuna ja auki, sarakkeet jakautuvat taitteen kohdalta.',
      alts: [
        'Recurred avatussa iPhone Duossa: kuukausi ja tulevat veloitukset kahdessa sarakkeessa',
        'Recurred taitetussa iPhone Duossa koko ulkonäyttöä käyttäen',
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
            'Avattuna Recurred näyttää kuukautesi seuraavaksi erääntyvien rinnalla ja tilauslistasi valitsemasi tilauksen tietojen rinnalla. Mikään ei asetu taitteen päälle, joten kumpaakaan puoliskoa ei ole hankala lukea.'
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
          a: 'On. Sillä on omat asettelut taitetun laitteen ulkonäytölle ja avatun laitteen sisänäytölle, mukaan lukien kaksi taitteen kohdalta jakautuvaa saraketta.'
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
      metaTitle: 'Tilausten seuranta Macille, iPadille ja iPhonelle | Recurred',
      metaDescription:
        'Natiivi Mac-appi sekä iPad, iPhone ja iPhone Duo, ajan tasalla oman iCloudisi kautta. Yksi ilmainen lataus, ei luotavaa tiliä, ei yhdistettävää pankkia.',
      name: 'Mac ja iPad',
      h1: 'Yksi tilausten seuranta Macille, iPadille ja iPhonelle',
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
          text: 'Yksi App Store -sivu kattaa iPhonen, iPadin ja Macin maksutta.'
        },
        {
          title: 'Laita iCloud-synkronointi päälle',
          text: 'Jokaisella laitteella, kirjautuneena samalla Apple-tilillä. Recurred-tiliä ei tarvita.'
        },
        {
          title: 'Käytä sitä, joka on lähimpänä',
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
          title: 'Tilaa nähdä enemmän iPadissa',
          body: [
            'iPadissa yleisnäkymä, tulevat veloitukset ja tilaukset ovat rinnakkain, ja tilauksen tiedot avautuvat listan viereen.'
          ],
          bullets: [
            'iPadOS 18 tai uudempi',
            'Toimii Split View- ja Stage Manager -ikkunoissa',
            'Sama lista ja asetukset iCloudin kautta'
          ]
        },
        {
          title: 'Ja iPhone Duossa',
          body: [
            'Taitettuna tai auki iPhone Duo saa omat asettelunsa, ja kaksi saraketta jakautuu taitteen kohdalta.'
          ]
        }
      ],
      limits:
        'Synkronointi vaatii iCloudin jokaisella laitteella samalla Apple-tilillä. Android-, Windows- tai verkkoversiota ei ole.',
      faq: [
        {
          q: 'Onko Recurredista aito Mac-appi?',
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
