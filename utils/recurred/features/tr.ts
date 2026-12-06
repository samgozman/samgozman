import type { FeaturesCopy } from './types'

export default {
  hub: {
    metaTitle: 'Recurred Özellikleri: iPhone için Abonelik ve Fatura Takibi',
    metaDescription:
      'Ödeme takvimi, deneme hatırlatmaları, gecikmiş faturalar, her para birimi, araç takımları ve Optimizer. iPhone, iPad, Mac ve iPhone Duo. Bankaya bağlanmaz.',
    h1: 'Recurred ile yapabileceğiniz her şey, tek tek',
    intro:
      'Recurred abonelik ve faturalarınızı yalnızca size ait tek bir listede toplar, hesabınızdan para çıkmadan önce hatırlatır ve hangisini iptal etmeye değdiğini gösterir. Nasıl çalıştığını görmek için bir özellik seçin.',
    faq: [
      {
        q: 'Recurred ücretsiz mi?',
        a: 'Evet. Recurred ücretsiz indirilir, reklam içermez ve aboneliklerinizi takip etmek için abone olmanız gerekmez.'
      },
      {
        q: 'Recurred banka bilgilerimi istiyor mu?',
        a: 'Hayır. Ödediklerinizi kendiniz eklersiniz: tek bir cümleyle, popüler hizmetler listesinden ya da bir CSV dosyasından. Banka bağlantısı yok, hesap oluşturmanız da gerekmez.'
      },
      {
        q: 'Hangi aygıtlarda çalışır?',
        a: 'iOS 18 veya üzeri yüklü iPhone’larda, katlı ya da açık iPhone Duo’da, iPadOS 18 veya üzeri yüklü iPad’lerde ve macOS 15 veya üzeri yüklü Mac’lerde. Tek bir indirme hepsine yeter; aygıtlarınız iCloud hesabınız üzerinden eşzamanlı kalır.'
      },
      {
        q: 'Recurred hangi dillerde kullanılabilir?',
        a: 'Recurred 24 dile çevrildi ve 160 para birimini destekler.'
      }
    ]
  },
  ui: {
    features: 'Özellikler',
    howItWorks: 'Nasıl çalışır',
    limitsTitle: 'Recurred neleri yapmaz',
    faqTitle: 'Merak ettikleriniz.',
    related: 'İlgili özellikler',
    allFeatures: 'Tüm özellikleri görün',
    learnMore: 'Daha fazla bilgi',
    ctaTitle: 'Kendi aboneliklerinizle deneyin.'
  },
  pages: {
    'free-trial-reminders': {
      metaTitle: 'Ücretsiz Deneme Hatırlatma Uygulaması (iPhone) | Recurred',
      metaDescription:
        'Ücretsiz deneme ücretli plana dönmeden hatırlatma alın, ilk ödemeyi takviminizde görün. Hesap ve banka bağlantısı gerekmez. App Store’da ücretsiz.',
      name: 'Deneme hatırlatmaları',
      h1: 'Ücretsiz deneme hatırlatıcısı: ilk ödemeden önce haberiniz olsun',
      intro:
        'Ücretsiz denemeyi bitiş tarihiyle ekleyin; ücretli plana dönmeden önce Recurred size hatırlatsın. Devam edip etmeyeceğinize zamanında karar verirsiniz; ilk ödeme de her durumda takviminizde görünür.',
      card: 'Deneme ücretliye dönmeden, istediğiniz kadar önce bir hatırlatma.',
      alts: [
        'Recurred abonelik ekleme ekranı ve seçilebilecek popüler hizmetler',
        'Her aboneliğin ödeme gününü gösteren ödeme takvimi',
        'Yaklaşan ödemeleri fiyatlarıyla listeleyen Sıradaki araç takımı'
      ],
      steps: [
        {
          title: 'Denemeyi ekleyin',
          text: 'Hizmeti seçin ya da adını yazın; denemenin biteceği günü ve sonrasında ne kadar ödeyeceğinizi girin.'
        },
        {
          title: 'Ne zaman haber alacağınızı seçin',
          text: 'Hatırlatmayı açın: aynı gün ya da 1, 2, 3, 7, 14, 30 veya 90 gün önce.'
        },
        {
          title: 'Zamanında karar verin',
          text: 'Para çekilmeden hizmetin kendisinden iptal edin ya da devam edin; devam ederseniz Recurred aboneliği bundan sonra ücretli plan olarak takip eder.'
        }
      ],
      sections: [
        {
          title: 'Takvim alarmı neden yetmez',
          body: [
            'Takvim ya da Anımsatıcılar’daki bir uyarı ancak kurmayı hatırlarsanız işe yarar ve fiyatı bilmez. Bir web sitesinde, spor salonunda ya da başka bir mağazada başlattığınız denemeler ise iPhone ayarlarınızda hiç görünmez.',
            'Recurred ise denemeyi ödediğiniz diğer her şeyle aynı listede tutar: bitiş tarihi, sonrasında ödeyeceğiniz fiyat ve seçtiğiniz saatte gelen hatırlatmasıyla birlikte.'
          ],
          bullets: [
            'Her deneme “Deneme yarın bitiyor” ya da “3 gün sonra” gibi bir etiketle göze çarpar',
            'Denemeden sonraki ilk ödemeyi ödeme takviminde gösterir',
            'App Store denemelerinde de diğer tüm hizmetlerde de çalışır'
          ]
        },
        {
          title: 'İlk ödeme zaten takviminizde',
          body: [
            'Ücretli plana dönen denemenin ilk ödemesi, deneme bittiği gün çekilir. Bu tutar takvimde ve ay toplamında yer alır; böylece ödemeyi gelmeden görürsünüz.'
          ]
        },
        {
          title: 'Ana Ekranınızda da',
          body: [
            'Sıradaki araç takımı yaklaşan ödemeleri, denemeden sonraki ilk ödemeyle birlikte, uygulamayı açmanıza gerek kalmadan gösterir.'
          ]
        }
      ],
      limits:
        'Recurred denemelerinizi sizin yerinize ne bulur ne de iptal eder. Hesaplarınıza erişimi olmadığından her denemeyi kendiniz eklersiniz, iptali de hizmetin kendisinden yaparsınız.',
      faq: [
        {
          q: 'Ücretsiz denemeyi ne kadar önce iptal etmeliyim?',
          a: 'App Store aboneliklerinin çoğu, deneme bitmeden en az 24 saat önce iptal etmezseniz yenilenir; diğer hizmetlerin kendi kuralları vardır. Bitiş tarihinden 1 ila 3 gün önce gelen bir hatırlatma her iki durumda da size zaman tanır.'
        },
        {
          q: 'App Store denemelerimin ne zaman bittiğini nereden görürüm?',
          a: 'iPhone’da Ayarlar’ı açın, adınıza, ardından Abonelikler’e dokunun. Bunları web sitelerinde ya da başka mağazalarda başlattığınız denemelerle tek yerde toplamak içinse Recurred var.'
        },
        {
          q: 'Recurred bana otomatik olarak hatırlatır mı?',
          a: 'Aboneliğin hatırlatmasını açtıysanız evet. Kaç gün önce hatırlatılacağını siz seçersiniz; tüm hatırlatmaların geleceği saati de Ayarlar’dan bir kez belirlersiniz.'
        },
        {
          q: 'Deneme bitince uygulamada ne olur?',
          a: 'Bir planın parçası olarak eklenen deneme o ücretli plana dönüşür ve siz sonlandırana kadar listenizde yenilenmeye devam eder. Tek başına eklenen bir deneme ise süresi dolunca biter.'
        }
      ]
    },
    'payment-calendar': {
      metaTitle: 'Abonelik Ödeme Takvimi: iPhone ve Mac | Recurred',
      metaDescription:
        'Yenilemeler ve faturalar tek takvimde, ay toplamı para biriminizde. Gelecek aylara bakın, araç takımı ekleyin, iCloud ile eşzamanlayın. Bankaya bağlanmaz.',
      name: 'Ödeme takvimi',
      h1: 'Tüm abonelik ve faturalarınız için ödeme takvimi',
      intro:
        'Recurred her ödemeyi çekileceği güne yerleştirir; ayın toplamını, yaklaşanları ve gecikenleri kendi para biriminize çevirerek gösterir. Hangi ayların yüklü geçeceğini görmek için ileri kaydırın.',
      card: 'Her ödeme kendi gününde, ayın toplamı ve gelecek aylarla birlikte.',
      alts: [
        'Her aboneliğin simgesinin ödeme gününde göründüğü ödeme takvimi',
        'Ayın ne kadarının ödendiğini gösteren Bu Ay araç takımı',
        'Mac’te Recurred: ay özeti ve tüm abonelikler tek pencerede'
      ],
      steps: [
        {
          title: 'Ödediklerinizi ekleyin',
          text: 'Abonelikler, kira, elektrik ve su faturaları, sigorta: her birini fiyatı, fatura dönemi ve bir sonraki ödeme tarihiyle girin.'
        },
        {
          title: 'Takvimi açın',
          text: 'Her günün kutusunda o gün çekilecek ödemelerin simgeleri görünür; en üstte de ayın toplamı, yaklaşan ve gecikmiş tutarlar yer alır.'
        },
        {
          title: 'İleriye bakın',
          text: 'Yıllık planların ve faturaların hangi aylarda üst üste bindiğini görmek için iki yıl sonrasına kadar istediğiniz aya geçin.'
        }
      ],
      sections: [
        {
          title: 'Pahalı ayları önceden görün',
          body: [
            'Yıllık planlar, üçü birden aynı haftaya denk gelene kadar akla gelmez. Takvimde ise aylar öncesinden, kendi günlerinde, aylık ödemelerin yanında görünürler.'
          ],
          bullets: [
            'Aylık, yıllık, haftalık ve özel fatura dönemleri',
            'Elle ödediğiniz faturalar, gecikenler işaretli',
            'Tutarlar her aboneliğin kendi para biriminde, toplamlar sizinkinde'
          ]
        },
        {
          title: 'Uygulamayı açmadan ayın özeti',
          body: [
            'Bu Ay araç takımı, bu ay şimdiye kadar ne kadar ödediğinizi ve gelecek ayın ne kadar tutacağını gösterir.'
          ]
        },
        {
          title: 'Her aygıtta aynı takvim',
          body: [
            'iPad’de ve Mac’te takvim, listenizin ve toplamlarınızın yanında rahatça yer bulur. Her şey kendi iCloud hesabınız üzerinden eşzamanlı kalır.'
          ]
        }
      ],
      limits:
        'Recurred banka ya da kart ekstrelerinizi okumaz. Takvim yalnızca eklediklerinizi gösterir; listede olmayan bir ödeme takvimde de olmaz.',
      faq: [
        {
          q: 'Tüm abonelik yenilemelerimi tek takvimde görebilir miyim?',
          a: 'Evet. Her abonelik ve fatura ödeme gününde görünür; ayın en üstünde de toplam, kalan ve gecikmiş tutarlar yer alır.'
        },
        {
          q: 'Kira gibi faturalar da takvimde görünür mü?',
          a: 'Evet. Faturayı elle ödenir olarak işaretlediğinizde takvimde diğer abonelikler gibi görünür; günü geçtiği hâlde ödenmemişse de işaretlenir.'
        },
        {
          q: 'Ne kadar ileriye bakabilirim?',
          a: 'İleriye ve geriye iki yıla kadar, ay ay.'
        },
        {
          q: 'iPhone ve Mac arasında eşzamanlanır mı?',
          a: 'Evet, kendi iCloud hesabınız üzerinden. Ayrı bir hesap açmanız gerekmez.'
        }
      ]
    },
    'bill-reminders': {
      metaTitle: 'Fatura Hatırlatma ve Takip Uygulaması (iPhone) | Recurred',
      metaDescription:
        'Kira, elektrik ve diğer faturaları aboneliklerinizin yanında takip edin. Hatırlatma alın, gecikenleri görün, gerçek tutarı kaydedin. Banka bağlantısı yok.',
      name: 'Fatura hatırlatmaları',
      h1: 'Ödeyip ödemediğinizi bilen fatura hatırlatıcısı',
      intro:
        'Bazı faturalar kendiliğinden ödenmez. Kirayı, elektriği ya da başka bir faturayı elle ödenir olarak işaretleyin; Recurred son ödeme gününden önce hatırlatır, son gün geçip de ödenmemişse haber verir ve gerçekte ne kadar ödediğinizi kaydeder.',
      card: 'Kira ve faturalar aboneliklerinizin yanında, gecikenler işaretli.',
      alts: [
        'Recurred uygulamasında ödendi olarak işaretlenmeyi bekleyen gecikmiş faturalar',
        'Yaklaşan ödemeleri ve tüm abonelikleri gösteren Recurred Ana Sayfa ekranı',
        'Yaklaşan ödemeleri fiyatlarıyla listeleyen Sıradaki araç takımı'
      ],
      steps: [
        {
          title: 'Faturayı ekleyin',
          text: 'Kira, Elektrik, Su ya da başka bir faturayı seçin veya adını kendiniz yazın; genelde ödediğiniz tutarı ve son ödeme tarihini girin.'
        },
        {
          title: 'Elle ödenir olarak işaretleyin',
          text: 'Böylece Recurred ödemenin yapıldığını varsaymaz, her seferinde sizin onaylamanızı bekler.'
        },
        {
          title: 'Ödediğinizi onaylayın',
          text: 'Ödendi olarak işaretlerken tutar değiştiyse gerçek tutarı girin. Recurred bunu faturanın fiyat geçmişinde saklar.'
        }
      ],
      sections: [
        {
          title: 'Gecikmiş fatura gözden kaçmaz',
          body: [
            'Ödemeyi kaçırdığınız fatura sessizce ortadan kalkmaz. Siz ödendi olarak işaretleyene kadar gecikmişler listesinde kalır; Recurred de son ödeme gününün ertesi günü size bir hatırlatma gönderir.'
          ]
        },
        {
          title: 'Her ay değişen faturalar',
          body: [
            'Elektrik ve su faturası neredeyse hiçbir ay aynı gelmez. Öderken gerçek tutarı kaydedin; toplamlarınız ve geçmişiniz tahmine değil, gerçekten ödediğinize dayansın.'
          ],
          bullets: [
            'Abonelikler ve faturalar için tek liste',
            'Her fatura için, son ödeme gününden istediğiniz kadar önce hatırlatma',
            'Tüm tutarlar kendi para biriminizde tek bir toplamda'
          ]
        },
        {
          title: 'Ödenecekler Ana Ekranınızda',
          body: [
            'Sıradaki araç takımı, faturalar dahil sıradaki ödemeleri ve tutarlarını uygulamayı açmadan gösterir.'
          ]
        }
      ],
      limits:
        'Recurred fatura ödemez; bankanıza ya da elektrik ve su şirketlerindeki hesaplarınıza da bağlanmaz. Size hatırlatır ve kaydını tutar; faturayı her zamanki yerden ödersiniz.',
      faq: [
        {
          q: 'Elektrik gibi her ay değişen faturaları takip edebilir miyim?',
          a: 'Evet. Faturayı ödendi olarak işaretlerken gerçekte ne kadar tuttuğunu girin. Recurred o ayın tutarını kaydeder ve toplamlarınızı doğru tutar.'
        },
        {
          q: 'Bir faturayı kaçırırsam ne olur?',
          a: 'Siz ödendi olarak işaretleyene kadar gecikmişler listesinde kalır; Recurred de son ödeme gününün ertesi günü size hatırlatır.'
        },
        {
          q: 'Faturaları takip etmek için bankamı bağlamam gerekir mi?',
          a: 'Hayır. Recurred bankanıza hiçbir zaman bağlanmaz. Her faturayı bir kez eklersiniz, ödemeleri de kendiniz onaylarsınız.'
        },
        {
          q: 'Kira ödemesini hatırlatır mı?',
          a: 'Evet. Kirayı ödeme günüyle ekleyin, hatırlatmasını açın ve kaç gün önceden hatırlatılmak istediğinizi seçin.'
        }
      ]
    },
    'no-bank-login': {
      metaTitle: 'Banka Bağlantısı Gerektirmeyen Abonelik Takibi | Recurred',
      metaDescription:
        'Abonelikleri banka bağlantısı ve hesap olmadan takip edin. Verileriniz aygıtınızda ve iCloud’unuzda kalır. Bir cümleyle, dokunarak ya da CSV ile ekleyin.',
      name: 'Banka bağlantısı yok',
      h1: 'Banka bilgilerinizi asla istemeyen abonelik takip uygulaması',
      intro:
        'Recurred ile banka bağlantısı da hesap da gerekmez. Abonelikleriniz aygıtınızda ve kendi iCloud hesabınızda kalır, bize asla gönderilmez. Hepsini eklemek de bir akşamınızı değil, birkaç dakikanızı alır.',
      card: 'Banka bağlantısı yok, hesap yok; listeniz aygıtlarınızdan ve iCloud hesabınızdan çıkmaz.',
      alts: [
        'Tek bir cümleden Recurred tarafından doldurulan abonelikler',
        'Recurred abonelik ekleme ekranı ve seçilebilecek popüler hizmetler',
        'iPad’de Recurred: pano ve abonelikler yan yana'
      ],
      steps: [
        {
          title: 'Ödediklerinizi anlatın',
          text: 'Kendi cümlelerinizle yazın ya da sesle söyleyin: “Netflix aylık 15,49, spor salonu her ayın 1’inde 40” gibi. Ayrıntıları Apple Intelligence doğrudan aygıtınızda doldurur.'
        },
        {
          title: 'Ya da listeden seçin, içe aktarın',
          text: 'Listedeki 1.000’i aşkın hizmetten birini seçin, istediğiniz şirketi aratıp gerçek logosuyla ekleyin ya da bir CSV dosyası içe aktarın.'
        },
        {
          title: 'Kendi iCloud hesabınızla eşzamanlayın',
          text: 'iCloud Eşzamanlama’yı açın; listeniz yalnızca kendi iCloud hesabınız üzerinden diğer aygıtlarınıza gelir.'
        }
      ],
      sections: [
        {
          title: 'Banka bağlantısı size neye mal olur',
          body: [
            'Bankaya bağlanan takip uygulamaları abonelikleri hesap hareketlerinizi okuyarak bulur; bu da üçüncü bir tarafa hesaplarınıza erişim vermek demektir. Recurred ise başka bir yol izler: ne ödediğinizi bir kez siz söylersiniz, hiçbir finansal bilginiz elinizden çıkmaz.',
            'Açık konuşalım, bunun bir bedeli var: Recurred unuttuğunuz bir aboneliği kendiliğinden bulamaz. Unuttuklarınızın çoğunu yakalamak için iPhone’da Ayarlar’da adınıza, ardından Abonelikler’e dokunup bakmanız ve geçen ayın ekstresine göz atmanız yeterli.'
          ]
        },
        {
          title: 'Verileriniz nerede duruyor',
          body: [
            'Eklediğiniz her şey aygıtınızda saklanır. iCloud eşzamanlama açıksa iPhone, iPad ve Mac arasında yalnızca kendi iCloud hesabınız üzerinden aktarılır. Ne bir Recurred hesabı ne de listenizi tutan bir Recurred sunucusu var.'
          ],
          bullets: [
            'Reklam yok, izleme yok',
            'Anonim kullanım verisi yalnızca izin verirseniz',
            'İnternette logo ararken yalnızca yazdığınız ad gönderilir; bu özellik kapatılabilir'
          ]
        },
        {
          title: 'Daha büyük ekranlar, aynı gizlilik',
          body: [
            'iPad’de ve Mac’te listenizin ve toplamlarınızın daha fazlası aynı anda ekrana sığar; veriler yine aygıtta saklanır, iCloud eşzamanlama da aynı şekilde çalışır.'
          ]
        }
      ],
      limits:
        'Banka erişimi olmadığı için Recurred abonelikleri otomatik olarak algılayamaz ya da eklemediğiniz bir ödemeyi fark edemez. Liste sizin kontrolünüzdedir.',
      faq: [
        {
          q: 'Banka erişimi gerektirmeyen bir abonelik takip uygulaması var mı?',
          a: 'Evet. Recurred tamamen sizin eklediklerinizle çalışır; ne banka bağlantısı ne de hesap gerekir.'
        },
        {
          q: 'Recurred aboneliklerimi otomatik olarak bulur mu?',
          a: 'Hayır, banka erişimi olmadan bunu yapamaz. Ama tek bir cümleyle anlatmak, hazır listeden seçmek ya da CSV içe aktarmak eklemeyi hızlandırır.'
        },
        {
          q: 'Verilerim nerede saklanıyor, eşzamanlama için hesap gerekir mi?',
          a: 'Aygıtınızda; eşzamanlamayı açarsanız kendi iCloud hesabınızda da. Hesap gerekmez ve abonelikleriniz bize asla gönderilmez.'
        },
        {
          q: 'Aboneliklerimi bir elektronik tablodan içe aktarabilir miyim?',
          a: 'Evet. Ad, fiyat, para birimi, fatura dönemi, başlangıç tarihi ve kategori sütunları olan bir CSV içe aktarın. Elinizdeki listeyi bir yapay zekâ aracıyla bu biçime dönüştürmeniz için Recurred hazır bir istem de sunar.'
        }
      ]
    },
    optimizer: {
      metaTitle: 'İptal Edilecek Abonelikleri Bulun | Recurred Optimizer',
      metaDescription:
        'Abonelikleri ne sıklıkla kullandığınızı bir hafta ya da birkaç ay kaydedin; Optimizer neyi iptal edeceğinizi ve yıllık tasarrufu gösterir. Bankaya bağlanmaz.',
      name: 'Optimizer',
      h1: 'Gereksiz abonelikleri bulun, ne kadar tasarruf edeceğinizi görün',
      intro:
        'Herkes kullanmadığınız abonelikleri iptal etmenizi söyler ama hangileri olduğunu nasıl anlayacağınızı söyleyen yok. Optimizer ile bir süre gerçek kullanımınızı kaydedersiniz; abonelikler buna göre sıralanır, az kullandıklarınızı bırakınca yıllık tasarrufunuz görünür.',
      card: 'Bir süre ne kadar kullandığınızı kaydedin, sonra neyi bırakacağınızı ve yıllık tasarrufu görün.',
      alts: [
        'İptal edilen aboneliklerden yıllık tasarrufu gösteren Optimizer özeti',
        'Recurred uygulamasında aylık harcama çubukları ve yıllık özet'
      ],
      steps: [
        {
          title: 'Abonelikleri ve süreyi seçin',
          text: 'Neyi gözden geçireceğinizi seçin ve 1 ya da 2 hafta, 1, 3 ya da 6 ay veya bir yıl boyunca takip edin.'
        },
        {
          title: 'Kullandığınız günleri işaretleyin',
          text: 'Bugün’e ya da takvimdeki günlere dokunun. Kaydetmeyi unutmamak için isterseniz günlük veya haftalık bir hatırlatma da alabilirsiniz.'
        },
        {
          title: 'Sonucu görün',
          text: 'Her hizmet ne sıklıkla kullandığınıza göre değerlendirilir. Neredeyse hiç ya da hiç kullanmadıklarınız iptal adaylarıdır.'
        },
        {
          title: 'İptal edin, raporu saklayın',
          text: 'Yıllık tasarrufu görmek için iptal ettiklerinizi işaretleyin; raporu da sonradan dönüp bakmak için saklayın.'
        }
      ],
      sections: [
        {
          title: 'Hatırladığınıza değil, yaptığınıza dayanır',
          body: [
            'Bir ay sonra çoğu insan bir hizmeti olduğundan daha çok kullandığını sanır. Kullandığınız günleri o gün işaretlerseniz karar verirken elinizde sağlam bir kayıt olur; sıralamayı da Optimizer yapar.'
          ],
          bullets: [
            'Sık, ara sıra ya da nadiren kullanılanlar bir bakışta',
            'Hiç açmadığınız abonelikler en başta işaretli',
            'Tasarruf yıllık olarak, kendi para biriminizde'
          ]
        },
        {
          title: 'Farkı yıllık toplamınızda görün',
          body: [
            'Bir aboneliği sonlandırdığınızda Analiz’deki aylık çubuklar ve yıllık toplamlar da onunla birlikte düşer; tasarruf kâğıt üzerinde kalmaz, gözle görülür.'
          ]
        }
      ],
      limits:
        'Recurred uygulama kullanımınızı izlemez ve sizin yerinize hiçbir şeyi iptal etmez. Kullanımı kendiniz kaydeder, her hizmeti kendisinden iptal edersiniz.',
      faq: [
        {
          q: 'Hangi abonelikleri kullanmadığımı nasıl anlarım?',
          a: 'Optimizer ile belirli bir süre boyunca her aboneliği kullandığınız günleri kaydedin. Süre sonunda hangilerine neredeyse hiç dokunmadığınızı görürsünüz.'
        },
        {
          q: 'Recurred abonelikleri benim yerime iptal edebilir mi?',
          a: 'Hayır. Recurred neyi iptal edebileceğinizi ve ne kadar tasarruf edeceğinizi gösterir; iptali siz hizmetin kendisinden yaparsınız, ardından aboneliği uygulamada sona erdi olarak işaretlersiniz.'
        },
        {
          q: 'Karar vermeden önce ne kadar takip etmeliyim?',
          a: 'Dijital platformlar ve uygulama abonelikleri için genelde bir ay yeterli. Spor salonu ya da yıllık bir plan için üç ay daha doğru bir fikir verir.'
        },
        {
          q: 'Optimizer telefon kullanımımı otomatik olarak izler mi?',
          a: 'Hayır. Recurred diğer uygulamalarda ne yaptığınızı asla izlemez. Her hizmeti kullandığınız günleri siz işaretlersiniz.'
        }
      ]
    },
    'multi-currency': {
      metaTitle: 'Farklı Para Birimleriyle Abonelik Takibi (iPhone) | Recurred',
      metaDescription:
        'Her abonelik kendi para biriminde, toplam sizinkinde. 160 para birimi, güncel döviz kurları, 24 dil. Banka bağlantısı gerekmez, her ülkede çalışır.',
      name: 'Her para birimi',
      h1: 'Farklı para birimlerinde abonelik takibi, tek toplamda',
      intro:
        'Bir hizmeti dolarla, diğerini euroyla, kirayı da kendi para biriminizle mi ödüyorsunuz? Recurred her aboneliği ödediğiniz para biriminde tutar ve hepsini sizinkinde toplar.',
      card: 'Her abonelik kendi para biriminde, tüm toplamlar sizinkinde.',
      alts: [
        'Aylık harcama, yıllık özet ve para birimine göre dağılım',
        'Yaklaşan ödemeleri ve abonelikleri gösteren Recurred Ana Sayfa ekranı'
      ],
      steps: [
        {
          title: 'Temel para biriminizi belirleyin',
          text: 'Recurred aygıtınızın para birimiyle başlar. İstediğiniz zaman Ayarlar’dan değiştirebilirsiniz.'
        },
        {
          title: 'Her aboneliği ödediğiniz para birimiyle ekleyin',
          text: 'Fiyat ekstrenizdekiyle birebir aynı olsun diye 160 para birimi arasından seçin.'
        },
        {
          title: 'Tek toplama bakın',
          text: 'Ay ve yıl toplamları, takvim ve Optimizer tasarrufları temel para biriminizde görünür.'
        }
      ],
      sections: [
        {
          title: 'Kurlar güncel, internet yokken de hazır',
          body: [
            'Recurred döviz kurlarını, bir günden eski olduklarında geliştiricisinin işlettiği bir servisten yeniler. Bağlantı yoksa son aldığı kurlarla devam eder; kurlar eskidiyse de size söyler.'
          ],
          bullets: [
            'Hangi para biriminde ne kadar ödediğinizin dökümü',
            'Her ülkede aynı şekilde çalışır, banka bağlantısı gerekmez',
            'Uygulamanın kendisi de 24 dilde'
          ]
        },
        {
          title: 'Hayatı birden fazla ülkeye yayılanlar için',
          body: [
            'Yurt dışında yaşayanlar, başka bir ülkede okuyan öğrenciler ve iki ülkede birden hizmetlere ödeme yapan herkes, her seferinde kafadan kur çevirmek yerine tek ve net bir rakam görür.'
          ]
        }
      ],
      limits:
        'Recurred para birimlerini yalnızca gösterim ve toplamlar için çevirir. Para transferi yapmaz, bankanızın yurt dışı ödemelere eklediği ücretleri de göstermez.',
      faq: [
        {
          q: 'Toplam benim para birimime çevriliyor mu?',
          a: 'Evet. Her toplam, grafik ve tasarruf temel para biriminizde gösterilir; her abonelik ise kendi para birimini korur.'
        },
        {
          q: 'Döviz kurları nereden geliyor?',
          a: 'Recurred geliştiricisinin işlettiği bir kur servisinden. Kurlar bir günden eski olunca yenilenir ve yalnızca kurlar indirilir: sizinle ilgili hiçbir şey gönderilmez.'
        },
        {
          q: 'Kaç para birimi destekleniyor?',
          a: '160 para birimi: ABD doları ve eurodan Ukrayna grivnasına ve Hindistan rupisine kadar.'
        },
        {
          q: 'Türkiye’de de çalışır mı?',
          a: 'Evet. Banka bağlantısı gerektirmediği için her ülkede, 24 dilde aynı şekilde çalışır.'
        }
      ]
    },
    widgets: {
      metaTitle: 'iPhone Abonelik Araç Takımları (Widget): Sıradaki ve Bu Ay',
      metaDescription:
        'Yaklaşan ödemeler ve bu ayki harcamanız Ana Ekranınızda. Sıradaki ve Bu Ay araç takımlarının ne gösterdiğini, boyutlarını ve nasıl ekleneceğini öğrenin.',
      name: 'Araç takımları',
      h1: 'Ana Ekranınız için abonelik araç takımları',
      intro:
        'Recurred araç takımları, uygulamayı açmanıza gerek kalmadan yaklaşan ödemeleri ve ayın gidişatını gösterir. Sıradaki küçük ve orta, Bu Ay ise orta boyutta gelir.',
      card: 'Sıradaki ödemeleriniz ve ayın harcaması, doğrudan Ana Ekranınızda.',
      alts: [
        'Yaklaşan üç ödemeyi fiyatlarıyla gösteren Sıradaki araç takımı',
        'Şimdiye kadar ne kadar ödendiğini gösteren Bu Ay araç takımı',
        'Yaklaşan ödemeleri ve abonelikleri gösteren Recurred Ana Sayfa ekranı'
      ],
      steps: [
        {
          title: 'Ana Ekran’a dokunup basılı tutun',
          text: 'Uygulamalar titremeye başlayana kadar bekleyin, sonra Düzenle’ye, ardından Araç Takımı Ekle’ye dokunun.'
        },
        {
          title: 'Arama alanına Recurred yazın',
          text: 'Sıradaki ya da Bu Ay araç takımını seçin ve istediğiniz boyuta kaydırın.'
        },
        {
          title: 'Yerleştirin',
          text: 'Araç Takımı Ekle’ye dokunun ve istediğiniz yere sürükleyin. Araç takımı kendiliğinden güncellenir.'
        }
      ],
      sections: [
        {
          title: 'Sıradaki: en yakın ödemeler',
          body: [
            'Küçük araç takımı, bir sonraki ödeme gününde ödenecek her şeyi tutarıyla bir araya getirir. Orta boyutlu olan ise sıradaki üç ödemeyi adları ve fiyatlarıyla listeler.'
          ]
        },
        {
          title: 'Bu Ay: ay nasıl gidiyor',
          body: [
            'Bu Ay, bu ayki harcamanın ne kadarının ödendiğini ve gelecek ayın ne kadar tutacağını gösterir.'
          ],
          bullets: [
            'Açık, koyu ve renk tonlu Ana Ekranlar',
            'Tutarlar temel para biriminizde',
            'iPad’de ve Mac masaüstünde de'
          ]
        }
      ],
      limits:
        'Henüz Kilitli Ekran araç takımı yok. Araç takımları da düzenlemek için değil, göz atmak içindir: değişiklikleri uygulamada yaparsınız.',
      faq: [
        {
          q: 'Recurred araç takımları ne gösterir?',
          a: 'Sıradaki, yaklaşan ödemeleri tutarlarıyla gösterir. Bu Ay ise bu ay ne kadar ödendiğini ve gelecek ay için bir tahmini gösterir.'
        },
        {
          q: 'Hangi boyutlar var?',
          a: 'Sıradaki küçük ve orta, Bu Ay ise orta boyutta.'
        },
        {
          q: 'Kilitli Ekran araç takımları var mı?',
          a: 'Henüz yok. İki araç takımı da iPhone’da ve iPad’de Ana Ekran, Mac’te masaüstü içindir.'
        },
        {
          q: 'Araç takımları ücretsiz mi?',
          a: 'Evet, ücretsiz indirmeyle birlikte gelirler.'
        }
      ]
    },
    'iphone-duo': {
      metaTitle: 'iPhone Duo için Abonelik Takip Uygulaması | Recurred',
      metaDescription:
        'Recurred, iPhone Duo için katlı ve açık hâlde ayrı düzenlerle tasarlandı: dış ekranın tamamı ve katlama yerinde ayrılan iki sütun. App Store’da ücretsiz.',
      name: 'iPhone Duo',
      h1: 'iPhone Duo için tasarlanmış abonelik takip uygulaması',
      intro:
        'Çoğu uygulama iPhone Duo’da yalnızca ekrana göre esnetilir. Recurred ise her duruşa ayrı bir düzen sunar: katlıyken dış ekranın tamamını kullanır, açtığınızda tam menteşede birleşen iki sütuna geçer.',
      card: 'Katlı ve açık hâlde ayrı düzen, katlama yerinde ayrılan sütunlarla.',
      alts: [
        'Açık bir iPhone Duo’da Recurred: ay özeti ve yaklaşan ödemeler iki sütunda',
        'Katlı bir iPhone Duo’da dış ekranın tamamını kullanan Recurred',
        'Her aboneliğin ödeme gününü gösteren ödeme takvimi'
      ],
      steps: [
        {
          title: 'Katlıyken kullanın',
          text: 'Dış ekranda uygulamanın tamamı açılır; düzen sistem sütununun yanına yerleşir, araç çubuğu kenarda durur.'
        },
        {
          title: 'Daha fazlası için açın',
          text: 'Ana Sayfa, Analiz ve bir aboneliğin ayrıntıları, tam katlama yerinde birleşen iki sütuna ayrılır.'
        },
        {
          title: 'İstediğiniz gibi çevirin',
          text: 'Dikey ya da yatay, soldan sağa ya da sağdan sola: her duruş kendi düzenini korur.'
        }
      ],
      sections: [
        {
          title: 'Menteşede ayrılan iki sütun',
          body: [
            'Açıkken Recurred ay özetinizi sıradaki ödemelerin, listenizi de ayrıntılarının yanına koyar. Katlama yerinin üzerine hiçbir şey denk gelmez; iki yarıyı da okumak rahattır.'
          ]
        },
        {
          title: 'Katlıyken boşa alan yok',
          body: [
            'Dış ekran dar ve uzundur, bir kenarında sistem sütunu bulunur. Recurred düzenini buna göre kurar; düğmeler ve tutarlar saatten ve kameradan uzak kalır.'
          ]
        },
        {
          title: 'Tüm aygıtlarınızda aynı liste',
          body: [
            'iPhone Duo’da eklediğiniz her şey, kendi iCloud hesabınız üzerinden iPad’inizde ve Mac’inizde de yer alır.'
          ]
        }
      ],
      limits:
        'iPhone Duo düzenleri, iPhone Duo ile birlikte gelen iOS sürümünü gerektirir. Diğer iPhone modellerinde Recurred normal iPhone düzenini kullanır.',
      faq: [
        {
          q: 'Recurred iPhone Duo için optimize edildi mi?',
          a: 'Evet. Katlı hâldeki dış ekran ve açık hâldeki iç ekran için özel düzenleri var; katlama yerinde ayrılan iki sütun da buna dahil.'
        },
        {
          q: 'Açtığımda ne değişir?',
          a: 'Ana Sayfa, Analiz ve abonelik ayrıntıları, menteşenin iki yanında birer sütun olacak şekilde yayılır; böylece aynı anda daha fazlasını görürsünüz.'
        },
        {
          q: 'Verilerim iPhone Duo ile diğer aygıtlarım arasında eşzamanlanır mı?',
          a: 'Evet, kendi iCloud hesabınız üzerinden; hesap oluşturmanız gerekmez.'
        },
        {
          q: 'iPhone Duo’da ücretsiz mi?',
          a: 'Evet. Diğer iPhone, iPad ve Mac’lerde olduğu gibi ücretsiz indirilir.'
        }
      ]
    },
    'mac-ipad': {
      metaTitle: 'Mac, iPad ve iPhone için Abonelik Takibi | Recurred',
      metaDescription:
        'Gerçek bir Mac uygulaması; iPad, iPhone ve iPhone Duo ile kendi iCloud hesabınız üzerinden eşzamanlı. Tek ücretsiz indirme, hesap ve banka bağlantısı yok.',
      name: 'Mac ve iPad',
      h1: 'Mac, iPad ve iPhone’unuz için tek abonelik takip uygulaması',
      intro:
        'Recurred her aygıtta o aygıt için yazılmış bir uygulamadır, ekrana göre büyütülmüş bir telefon uygulaması değil. iPhone’unuza eklediğiniz abonelik, kendi iCloud hesabınız üzerinden Mac’inizde ve iPad’inizde de hazırdır.',
      card: 'Mac, iPad, iPhone ve iPhone Duo’ya özel uygulama, iCloud ile eşzamanlı.',
      alts: [
        'Mac uygulaması olarak Recurred: ay özeti, yaklaşan ödemeler ve tüm abonelikler',
        'iPad’de Recurred: pano ve abonelikler yan yana',
        'Açık bir iPhone Duo’da iki sütunlu Recurred'
      ],
      steps: [
        {
          title: 'Bir kez indirin',
          text: 'App Store’dan bir kez ücretsiz indirmeniz iPhone, iPad ve Mac için yeterli.'
        },
        {
          title: 'iCloud Eşzamanlama’yı açın',
          text: 'Her aygıtta aynı Apple Hesabı ile oturum açmış olmanız yeterli; Recurred hesabı gerekmez.'
        },
        {
          title: 'Hangisi elinizin altındaysa onu kullanın',
          text: 'Bir aygıtta yaptığınız değişiklikler diğerlerinde de görünür.'
        }
      ],
      sections: [
        {
          title: 'Gerçek bir Mac uygulaması',
          body: [
            'macOS 15 veya üzerinde Recurred, boyutunu değiştirebileceğiniz bir pencerede gerçek bir Mac uygulaması olarak çalışır; toplamlarınız, takviminiz ve listeniz ekrana yayılır. Masaüstü araç takımları da birlikte gelir.'
          ]
        },
        {
          title: 'iPad’de daha fazlasına yer var',
          body: [
            'iPad’de pano, yaklaşan ödemeler ve abonelikler yan yana durur; bir aboneliğin ayrıntıları listenin yanında açılır.'
          ],
          bullets: [
            'iPadOS 18 veya üzeri',
            'iCloud ile aynı liste ve ayarlar'
          ]
        },
        {
          title: 'iPhone Duo’da da',
          body: [
            'Katlıyken de açıkken de iPhone Duo’ya özel düzenler var; iki sütun katlama yerinde ayrılır.'
          ]
        }
      ],
      limits:
        'Eşzamanlama için her aygıtta aynı Apple Hesabı ile iCloud gerekir. Android, Windows ya da web sürümü yoktur.',
      faq: [
        {
          q: 'Gerçek bir Mac uygulaması var mı?',
          a: 'Evet. Recurred, macOS 15 veya üzeri için geliştirilmiş gerçek bir Mac uygulamasıdır; Mac’te çalışan bir iPad uygulaması değildir.'
        },
        {
          q: 'iCloud eşzamanlama iPhone, iPad ve Mac arasında çalışıyor mu?',
          a: 'Evet. Her aygıtta aynı Apple Hesabı ile eşzamanlamayı açın; listeniz kendi iCloud hesabınız üzerinden eşzamanlı kalır.'
        },
        {
          q: 'Her aygıt için yeniden satın almam gerekir mi?',
          a: 'Hayır. iPhone, iPad ve Mac için App Store’dan tek bir ücretsiz indirme yeterli.'
        },
        {
          q: 'Android ya da Windows sürümü var mı?',
          a: 'Hayır. Recurred yalnızca Apple aygıtları için, her birine özel olarak geliştirildi.'
        }
      ]
    }
  }
} satisfies FeaturesCopy
