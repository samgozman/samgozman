import type { FeaturesCopy } from './types'

export default {
  hub: {
    metaTitle: 'Recurred Özellikleri: iPhone için Abonelik ve Fatura Takibi',
    metaDescription:
      'Ödeme takvimi, deneme hatırlatmaları, geciken fatura takibi, her para birimi, araç takımları, Optimizer. iPhone, iPad, Mac, iPhone Duo. Banka girişi yok.',
    h1: 'Recurred ile yapabileceğiniz her şey, tek tek',
    intro:
      'Recurred aboneliklerinizi ve faturalarınızı gizli tek bir listede tutar, para hesabınızdan çıkmadan önce hatırlatır ve neyi iptal etmeye değdiğini gösterir. Nasıl çalıştığını görmek için bir özellik seçin.',
    faq: [
      {
        q: 'Recurred ücretsiz mi?',
        a: 'Evet. Recurred ücretsiz indirilir ve reklam içermez. Aboneliklerinizi takip etmek için abonelik gerekmez.'
      },
      {
        q: 'Recurred için banka girişi gerekiyor mu?',
        a: 'Hayır. Ödediklerinizi kendiniz eklersiniz: bir cümleyle, popüler hizmetler listesinden ya da bir CSV dosyasından. Banka bağlantısı da, oluşturulacak hesap da yok.'
      },
      {
        q: 'Hangi aygıtlarda çalışır?',
        a: "iOS 18 veya daha yenisini kullanan iPhone'da, katlı ya da açık iPhone Duo'da, iPadOS 18 veya daha yenisini kullanan iPad'de ve macOS 15 veya daha yenisini kullanan Mac'te. Tek indirme hepsi için yeterli; hepsi kendi iCloud hesabınızla eşzamanlı kalır."
      },
      {
        q: 'Recurred hangi dillerde kullanılabilir?',
        a: 'Recurred 24 dile çevrildi ve 160 para birimiyle çalışır.'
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
      metaTitle: 'iPhone için Ücretsiz Deneme Hatırlatıcısı | Recurred',
      metaDescription:
        "Ücretsiz deneme ücretli plana dönmeden önce hatırlatma alın, ilk ödemeyi takviminizde görün. Hesap yok, banka girişi yok. App Store'da ücretsiz.",
      name: 'Deneme hatırlatmaları',
      h1: 'Ücretsiz deneme hatırlatıcısı: ilk ödemeden önce haberiniz olsun',
      intro:
        'Ücretsiz denemeyi bitiş tarihiyle ekleyin; Recurred deneme ücretli plana dönmeden önce size hatırlatır. Devam edip etmeyeceğinize zamanında karar verirsiniz, ilk ödeme de her durumda takviminizde sizi bekler.',
      card: 'Deneme ödemeye dönüşmeden önce, istediğiniz kadar erken bir hatırlatma.',
      alts: [
        'Seçilebilecek popüler hizmetleri gösteren Recurred abonelik ekleme ekranı',
        'Her aboneliğin ödeme gününü gösteren ödeme takvimi',
        'Yaklaşan ödemeleri fiyatlarıyla listeleyen Sıradaki araç takımı'
      ],
      steps: [
        {
          title: 'Denemeyi ekleyin',
          text: 'Hizmeti seçin ya da adını yazın; denemenin bittiği günü ve sonrasında ne kadar tutacağını girin.'
        },
        {
          title: 'Ne zaman haber alacağınızı seçin',
          text: 'Hatırlatmasını açın: aynı gün ya da 1, 2, 3, 7, 14, 30 veya 90 gün önce.'
        },
        {
          title: 'Zamanında karar verin',
          text: 'Ödeme alınmadan önce hizmetin kendisinden iptal edin ya da devam edin; Recurred bundan sonra onu ücretli plan olarak takip eder.'
        }
      ],
      sections: [
        {
          title: 'Hatırlatma uygulaması neden takvim alarmından daha iyi',
          body: [
            'Takvim ya da Anımsatıcılar uyarısı ancak siz kurmayı hatırlarsanız var olur ve fiyattan haberi yoktur. Bir web sitesinde, spor salonunda ya da başka bir mağazada başlattığınız denemeler iPhone ayarlarınızda hiç görünmez.',
            'Recurred içinde deneme, ödediğiniz diğer her şeyin yanında durur: bitiş tarihi, sonrasındaki fiyatı ve seçtiğiniz saatte gelen hatırlatmasıyla.'
          ],
          bullets: [
            'Her denemeyi “Deneme yarın bitiyor” ya da “3 gün sonra” diye öne çıkarır',
            'Denemeden sonraki ilk ödemeyi ödeme takviminde gösterir',
            'App Store denemelerinde de diğer tüm hizmetlerde de çalışır'
          ]
        },
        {
          title: 'İlk ödeme zaten takviminizde',
          body: [
            'Ücretli plana dönen bir denemenin ödemeleri bittiği gün başlar. Bu ödeme, ödeme takviminde ve ay toplamında görünür; böylece ödeme gelmeden onu görürsünüz.'
          ]
        },
        {
          title: 'Ana Ekranınızda da',
          body: [
            'Sıradaki araç takımı, denemeden sonraki ilk ödeme dahil, yaklaşan ödemeleri uygulamayı açmadan gösterir.'
          ]
        }
      ],
      limits:
        'Recurred denemelerinizi sizin yerinize bulmaz ya da iptal etmez. Hesaplarınıza erişimi yoktur; bu yüzden her denemeyi kendiniz ekler ve hizmetin kendisinden iptal edersiniz.',
      faq: [
        {
          q: 'Ücretsiz denemeyi ne kadar önce iptal etmeliyim?',
          a: 'App Store aboneliklerinin çoğu, deneme bitmeden en az 24 saat önce iptal etmezseniz yenilenir; diğer hizmetlerin kendi kuralları vardır. Bitiş tarihinden 1 ila 3 gün önceki bir hatırlatma her iki durumda da size zaman tanır.'
        },
        {
          q: 'App Store denemelerimin ne zaman bittiğini nereden görürüm?',
          a: "iPhone'da Ayarlar'ı açın, adınıza dokunun, ardından Abonelikler'e dokunun. Recurred ise bunları web sitelerinden ve diğer mağazalardan başlattığınız denemelerle bir arada tuttuğunuz yerdir."
        },
        {
          q: 'Recurred bana otomatik olarak hatırlatır mı?',
          a: "Bir aboneliğin hatırlatmasını açtığınızda evet. Kaç gün önce olacağını siz seçersiniz; tüm hatırlatmalar için tek bir saati de Ayarlar'da belirlersiniz."
        },
        {
          q: 'Deneme bitince Recurred içinde ne olur?',
          a: 'Bir planın parçası olarak eklenen deneme o ücretli plana dönüşür ve siz sonlandırana kadar listenizde yenilenmeye devam eder. Tek başına eklenen bir deneme ise sadece sona erer.'
        }
      ]
    },
    'payment-calendar': {
      metaTitle: 'Abonelik Ödeme Takvimi: iPhone ve Mac | Recurred',
      metaDescription:
        'Her yenileme ve fatura tek takvimde, ay toplamı kendi para biriminizde. İleriye bakın, araç takımı ekleyin, iCloud ile eşzamanlayın. Banka girişi yok.',
      name: 'Ödeme takvimi',
      h1: 'Tüm abonelik ve faturalarınız için ödeme takvimi',
      intro:
        'Recurred her ödemeyi gerçekleştiği güne koyar; ayın toplamını, kalanları ve gecikmiş olanları kendi para biriminize çevirerek gösterir. Hangi ayların pahalı geçeceğini görmek için ileri kaydırın.',
      card: 'Her ödeme kendi gününde, ayın toplamı ve gelecek aylarla birlikte.',
      alts: [
        'Her aboneliğin simgesinin ödeme gününde göründüğü ödeme takvimi',
        'Ayın ne kadarının ödendiğini gösteren Bu Ay araç takımı',
        "Mac'te Recurred: ay ve tüm abonelikler tek pencerede"
      ],
      steps: [
        {
          title: 'Ödediklerinizi ekleyin',
          text: 'Abonelikler, kira, elektrik ve su, sigorta: her biri fiyatı, fatura dönemi ve sonraki tarihiyle.'
        },
        {
          title: 'Takvimi açın',
          text: 'Her gün, o gün ödenenlerin simgelerini gösterir; üst kısımda ayın toplamı, yaklaşan ve gecikmiş tutarlar yer alır.'
        },
        {
          title: 'İleriye bakın',
          text: 'Yıllık planların ve faturaların ne zaman üst üste geldiğini görmek için iki yıl sonrasına kadar istediğiniz aya kaydırın.'
        }
      ],
      sections: [
        {
          title: 'Pahalı ayları önceden görün',
          body: [
            'Yıllık planlar, üçü aynı haftaya denk gelene kadar kolayca unutulur. Takvimde ise aylar öncesinden, gerçek günlerinde ve her aylık ödemenin yanında dururlar.'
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
            'Bu Ay araç takımı, bu ay şimdiye kadar ne kadar ödendiğini ve gelecek ayın şimdiden ne kadar tuttuğunu takip eder.'
          ]
        },
        {
          title: 'Her aygıtta aynı takvim',
          body: [
            "iPad'de ve Mac'te takvim, listenizin ve toplamlarınızın yanında rahatça yer bulur. Her şey kendi iCloud hesabınızla eşzamanlı kalır."
          ]
        }
      ],
      limits:
        'Recurred banka ya da kart ekstrelerinizi okumaz. Takvim eklediklerinizi gösterir; yani ancak listeniz kadar eksiksizdir.',
      faq: [
        {
          q: 'Tüm abonelik yenilemelerimi tek takvimde görebilir miyim?',
          a: 'Evet. Her abonelik ve fatura ödendiği günde görünür; ay başlığı da toplamı, kalanları ve gecikmiş olanları hesaplar.'
        },
        {
          q: 'Takvimde kira gibi faturalar da var mı?',
          a: 'Evet. Bir faturayı elle ödenir olarak işaretleyin; takvimde her abonelik gibi görünür, günü ödenmeden geçerse de işaretlenir.'
        },
        {
          q: 'Ne kadar ileriye bakabilirim?',
          a: 'Her iki yönde iki yıla kadar, ay ay.'
        },
        {
          q: 'iPhone ve Mac arasında eşzamanlanır mı?',
          a: 'Evet, kendi gizli iCloud hesabınız üzerinden. Oluşturulacak hesap yok.'
        }
      ]
    },
    'bill-reminders': {
      metaTitle: 'iPhone Fatura Hatırlatıcı ve Takip Uygulaması | Recurred',
      metaDescription:
        'Kira, elektrik ve diğer faturaları aboneliklerinizin yanında takip edin. Hatırlatma alın, gecikenleri görün, gerçek tutarı kaydedin. Banka girişi yok.',
      name: 'Fatura hatırlatmaları',
      h1: 'Ödemediğinizi fark eden fatura hatırlatıcısı',
      intro:
        'Bazı faturalar kendiliğinden ödenmez. Kirayı, elektriği ya da bir ödeme talebini elle ödenir olarak işaretleyin; Recurred son ödeme gününden önce hatırlatır, gün ödenmeden geçerse haber verir ve gerçekte ne ödediğinizi kaydeder.',
      card: 'Kira ve faturalar aboneliklerinizin yanında, gecikenler işaretli.',
      alts: [
        'Recurred içinde ödendi olarak işaretlenmeyi bekleyen gecikmiş faturalar',
        'Yaklaşan ödemeleri ve tüm abonelikleri gösteren Recurred Ana Sayfa ekranı',
        'Yaklaşan ödemeleri fiyatlarıyla listeleyen Sıradaki araç takımı'
      ],
      steps: [
        {
          title: 'Faturayı ekleyin',
          text: 'Kira, Elektrik, Su ya da başka bir faturayı seçin veya kendiniz yazın; olağan tutarını ve son ödeme tarihini girin.'
        },
        {
          title: 'Elle ödenir olarak işaretleyin',
          text: 'Recurred bundan sonra ödemenin yapıldığını varsaymak yerine her ödemeyi onaylamanızı bekler.'
        },
        {
          title: 'Ödediğinizi onaylayın',
          text: 'Ödendi olarak işaretlerken tutar değiştiyse gerçek tutarı girin. Recurred bunu faturanın fiyat geçmişinde saklar.'
        }
      ],
      sections: [
        {
          title: 'Gecikme bir tahmin değil, bir durum',
          body: [
            'Kaçırılan bir fatura sessizce kaybolmaz. Ödenmemiş her ödeme, siz ödendi olarak işaretleyene kadar gecikmişler listesinde kalır; Recurred de son ödeme gününün ertesi günü bir hatırlatma gönderir.'
          ]
        },
        {
          title: 'Her ay değişen faturalar',
          body: [
            'Elektrik ve su faturası nadiren iki kez aynı gelir. Öderken gerçek tutarı kaydedin; toplamlarınız ve geçmişiniz bir tahmini değil, gerçekte harcadığınızı izler.'
          ],
          bullets: [
            'Abonelikler ve faturalar için tek liste',
            'Her faturanın son ödeme gününden önce, istediğiniz kadar erken bir hatırlatma',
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
        'Recurred fatura ödemez; bankanıza ya da elektrik, su gibi abonelik hesaplarınıza bağlanmaz. Size hatırlatır ve kaydı tutar; faturayı her zaman ödediğiniz yerden ödersiniz.',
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
          a: 'Hayır. Recurred bankanıza asla bağlanmaz. Her faturayı bir kez ekler, ödemeleri kendiniz onaylarsınız.'
        },
        {
          q: 'Kirayı da hatırlatabilir mi?',
          a: 'Evet. Kirayı ödeme günüyle ekleyin, hatırlatmayı açın ve kaç gün önce gelmesini istediğinizi seçin.'
        }
      ]
    },
    'no-bank-login': {
      metaTitle: 'Banka Girişi Olmadan Abonelik Takip Uygulaması | Recurred',
      metaDescription:
        'Banka bağlantısı ve hesap olmadan abonelik takibi. Verileriniz aygıtınızda ve iCloud hesabınızda kalır. Bir cümleyle, bir dokunuşla ya da CSV ile ekleyin.',
      name: 'Banka girişi yok',
      h1: 'Banka bilgilerinizi asla istemeyen abonelik takip uygulaması',
      intro:
        'Recurred ile banka bağlantısı da hesap da gerekmez. Abonelikleriniz aygıtınızda ve kendi iCloud hesabınızda kalır, bize asla gönderilmez. Yine de eklemek bir akşamınızı değil, birkaç dakikanızı alır.',
      card: 'Banka bağlantısı yok, hesap yok; listeniz aygıtlarınızdan ve iCloud hesabınızdan çıkmaz.',
      alts: [
        'Bir cümleyle anlatılan ve Recurred tarafından doldurulan abonelikler',
        'Seçilebilecek popüler hizmetleri gösteren Recurred abonelik ekleme ekranı',
        "iPad'de Recurred: pano ve abonelikler yan yana"
      ],
      steps: [
        {
          title: 'Ödediklerinizi anlatın',
          text: "Sade sözcüklerle yazın ya da dikte edin: “Netflix aylık 229,99, spor salonu her ayın 1'inde 1.500” gibi. Ayrıntıları Apple Intelligence aygıtınızda doldurur."
        },
        {
          title: 'Ya da seçin ve içe aktarın',
          text: '1.329 yerleşik hizmet arasından seçin, gerçek logosunu kullanmak için herhangi bir şirketi arayın ya da bir CSV dosyası içe aktarın.'
        },
        {
          title: 'Gizliliğinizi koruyarak eşzamanlayın',
          text: "iCloud Eşzamanlama'yı açın; listeniz kendi gizli iCloud hesabınız üzerinden diğer aygıtlarınızda da görünür."
        }
      ],
      sections: [
        {
          title: 'Banka bağlantısı size neye mal olur',
          body: [
            'Bankaya bağlı takip uygulamaları abonelikleri işlemlerinizi okuyarak bulur; bu da üçüncü bir tarafa hesaplarınıza erişim vermek demektir. Recurred diğer yolu seçer: ne ödediğinizi bir kez siz söylersiniz ve hiçbir finansal bilgi elinizden çıkmaz.',
            "Açık konuşalım, bunun bir bedeli var: Recurred unuttuğunuz bir aboneliği kendisi keşfedemez. iPhone'unuzda Ayarlar'a, ardından adınıza, sonra Abonelikler'e kısa bir göz atmak ve geçen ayın ekstresine bakmak çoğunu yakalar."
          ]
        },
        {
          title: 'Verileriniz nerede duruyor',
          body: [
            'Eklediğiniz her şey aygıtınızda saklanır. iCloud eşzamanlama açıksa iPhone, iPad ve Mac arasında kendi gizli iCloud hesabınız üzerinden taşınır. Recurred hesabı da, listenizi tutan bir Recurred sunucusu da yoktur.'
          ],
          bullets: [
            'Reklam yok, izleme yok',
            'Anonim kullanım verisi yalnızca izin verirseniz',
            "Logo için web'de arama yalnızca yazdığınız adı gönderir ve kapatılabilir"
          ]
        },
        {
          title: 'Daha büyük ekranlar, aynı gizlilik',
          body: [
            "iPad'de ve Mac'te listenizi ve toplamlarınızı aynı anda daha geniş görürsünüz; yerel depolama ve iCloud eşzamanlama aynıdır."
          ]
        }
      ],
      limits:
        'Banka erişimi olmadığı için Recurred abonelikleri otomatik olarak algılayamaz ya da eklemediğiniz bir ödemeyi fark edemez. Liste sizin kontrolünüzdedir.',
      faq: [
        {
          q: 'Banka erişimi gerektirmeyen bir abonelik takip uygulaması var mı?',
          a: 'Evet. Recurred tamamen sizin eklediklerinizle çalışır; banka bağlantısı da hesap da yoktur.'
        },
        {
          q: 'Recurred aboneliklerimi otomatik olarak bulur mu?',
          a: 'Hayır. Banka erişimi olmadan bulamaz. Onları tek bir cümleyle anlatmak, yerleşik listeden seçmek ya da bir CSV içe aktarmak eklemeyi hızlandırır.'
        },
        {
          q: 'Verilerim nerede saklanıyor, eşzamanlama için hesap gerekir mi?',
          a: 'Aygıtınızda; eşzamanlamayı açarsanız kendi gizli iCloud hesabınızda da. Hesap gerekmez ve abonelikleriniz bize asla gönderilmez.'
        },
        {
          q: 'Aboneliklerimi bir elektronik tablodan içe aktarabilir miyim?',
          a: 'Evet. Ad, fiyat, para birimi, fatura dönemi, başlangıç tarihi ve kategori sütunları olan bir CSV içe aktarın. Recurred, herhangi bir listeyi bir yapay zekâ aracıyla bu dosyaya dönüştürmeniz için hazır bir istem de sunabilir.'
        }
      ]
    },
    optimizer: {
      metaTitle: 'İptal Edilecek Abonelikleri Bulun | Recurred Optimizer',
      metaDescription:
        'Abonelikleri ne sıklıkla kullandığınızı bir hafta ya da birkaç ay kaydedin. Optimizer neyi iptal edeceğinizi, yıllık tasarrufu gösterir. Banka girişi yok.',
      name: 'Optimizer',
      h1: 'Hangi abonelikleri iptal edeceğinizi ve ne kadar tasarruf edeceğinizi bulun',
      intro:
        'Herkes kullanmadığınız abonelikleri iptal etmenizi söyler ama hangileri olduğunu nasıl anlayacağınızı kimse söylemez. Optimizer belirli bir süre gerçek kullanımı kaydetmenizi ister, ardından aboneliklerinizi buna göre sıralar ve gerisini bırakırsanız yıllık tasarrufu gösterir.',
      card: 'Bir süre gerçek kullanımı kaydedin, sonra neyi bırakacağınızı ve yıllık tasarrufu görün.',
      alts: [
        'İptal edilen aboneliklerden yıllık tasarrufu gösteren Optimizer özeti',
        'Recurred içinde aylık harcama çubukları ve yıllık özet'
      ],
      steps: [
        {
          title: 'Abonelikleri ve süreyi seçin',
          text: 'Neyi gözden geçireceğinizi seçin ve 1 ya da 2 hafta, 1, 3 ya da 6 ay veya bir yıl boyunca takip edin.'
        },
        {
          title: 'Kullandığınız günleri kaydedin',
          text: "Bugün'e ya da takvimdeki günlere dokunun. İsterseniz kayıt için günlük veya haftalık bir hatırlatma da alabilirsiniz."
        },
        {
          title: 'Sonucu görün',
          text: 'Her hizmet ne sıklıkla kullandığınıza göre değerlendirilir. Çok az kullanılanlar ya da hiç kullanılmayanlar elenecek olanlardır.'
        },
        {
          title: 'Bırakın ve raporu saklayın',
          text: 'Yıllık tasarrufu görmek için iptal ettiklerinizi işaretleyin ve raporu daha sonra bakmak üzere saklayın.'
        }
      ],
      sections: [
        {
          title: 'Hatırladığınıza değil, yaptığınıza dayanır',
          body: [
            'Bir ay sonra çoğu insan bir hizmeti olduğundan daha çok kullandığını sanır. Günleri o anda kaydettiğinizde elinizde karar verebileceğiniz bir kayıt olur; sıralamayı Optimizer yapar.'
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
            "Bir aboneliği sonlandırdığınızda Analiz'deki aylık çubuklarınız ve yıllık toplamlarınız da onunla birlikte düşer; tasarruf yalnızca vaat edilmez, görünür."
          ]
        }
      ],
      limits:
        'Recurred uygulama kullanımınızı izlemez ve sizin yerinize hiçbir şeyi iptal etmez. Kullanımı kendiniz kaydeder, her hizmeti kendisinden iptal edersiniz.',
      faq: [
        {
          q: 'Hangi abonelikleri kullanmadığımı nasıl anlarım?',
          a: 'Onları Optimizer ile belirli bir süre takip edin ve kullandığınız her günü kaydedin. Süre sonunda hangilerine neredeyse hiç dokunmadığınızı gösterir.'
        },
        {
          q: 'Recurred abonelikleri benim yerime iptal edebilir mi?',
          a: 'Hayır. Neyi iptal edeceğinizi ve ne kadar tasarruf edeceğinizi gösterir; iptali hizmetin kendisinden yapar, ardından Recurred içinde sona erdi olarak işaretlersiniz.'
        },
        {
          q: 'Karar vermeden önce ne kadar takip etmeliyim?',
          a: 'Çoğu dijital yayın ve uygulama aboneliği için bir ay uygundur. Spor salonu ya da yıllık bir plan için üç ay daha adil bir tablo sunar.'
        },
        {
          q: 'Optimizer telefon kullanımımı otomatik olarak izler mi?',
          a: 'Hayır. Recurred diğer uygulamalarda ne yaptığınızı asla izlemez. Her hizmeti kullandığınız günlere siz dokunursunuz.'
        }
      ]
    },
    'multi-currency': {
      metaTitle: 'iPhone için Çoklu Para Birimli Abonelik Takibi | Recurred',
      metaDescription:
        'Her aboneliğe kendi para birimini verin, toplamı sizinkinde görün. 160 para birimi, güncel kurlar, 24 dil. Banka girişi yok, her ülkede çalışır.',
      name: 'Her para birimi',
      h1: 'Abonelikleri her para biriminde takip edin, tek toplamı görün',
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
          text: "Recurred aygıtınızın para birimiyle başlar. İstediğiniz zaman Ayarlar'dan değiştirebilirsiniz."
        },
        {
          title: 'Her aboneliği ödediğiniz para birimiyle ekleyin',
          text: 'Fiyat ekstrenizle birebir eşleşsin diye 160 para birimi arasından seçin.'
        },
        {
          title: 'Tek toplama bakın',
          text: 'Ay ve yıl toplamları, takvim ve Optimizer tasarrufları temel para biriminizde görünür.'
        }
      ],
      sections: [
        {
          title: 'Çevrimdışıyken bile güncel kurlar',
          body: [
            'Recurred döviz kurlarını, bir günü doldurduklarında geliştiricisinin işlettiği bir hizmetten yeniler. Bağlantı yoksa elindeki son kurları kullanmaya devam eder ve kurlar eskirse size bildirir.'
          ],
          bullets: [
            'Her para biriminde ne ödediğinizin dökümü',
            'Her ülkede aynı şekilde çalışır, banka gerekmez',
            'Recurred 24 dilde kullanılabilir'
          ]
        },
        {
          title: 'Birden fazla ülkede yaşayanlar için',
          body: [
            'Yurt dışında yaşayanlar, yurt dışında okuyan öğrenciler ve iki ülkede hizmetlere ödeme yapan herkes, her seferinde kafadan çevirmek yerine tek ve net bir rakam görür.'
          ]
        }
      ],
      limits:
        'Recurred yalnızca gösterim ve toplamlar için çevirir. Para transferi yapmaz ve bankanızın yurt dışı ödemelere eklediği ücretleri göstermez.',
      faq: [
        {
          q: 'Toplam benim para birimime çevriliyor mu?',
          a: 'Evet. Her toplam, grafik ve tasarruf temel para biriminizde gösterilir; her abonelik ise kendi para birimini korur.'
        },
        {
          q: 'Döviz kurları nereden geliyor?',
          a: 'Recurred geliştiricisinin işlettiği bir kur hizmetinden. Bir günü doldurduklarında yenilenirler ve yalnızca kurlar alınır: sizinle ilgili hiçbir şey gönderilmez.'
        },
        {
          q: 'Kaç para birimi destekleniyor?',
          a: 'Yüz altmış; ABD doları ve eurodan Ukrayna grivnası ve Hindistan rupisine kadar.'
        },
        {
          q: 'ABD dışında da çalışır mı?',
          a: 'Evet. Banka bağlantısı gerektirmediği için her ülkede, 24 dilde aynı şekilde çalışır.'
        }
      ]
    },
    widgets: {
      metaTitle: 'iPhone Abonelik Araç Takımları (Widget) | Recurred',
      metaDescription:
        'Sıradaki ödemeleri ve bu ayki harcamayı Ana Ekranınızda görün. Sıradaki ve Bu Ay araç takımları ne gösterir, hangi boyutlarda gelir, nasıl eklenir?',
      name: 'Araç takımları',
      h1: 'Ana Ekranınız için abonelik araç takımları',
      intro:
        'Recurred araç takımları, uygulamayı açmadan neyin ödenmek üzere olduğunu ve ayın nasıl gittiğini gösterir. Sıradaki küçük ve orta, Bu Ay ise orta boyutta gelir.',
      card: 'Sıradaki ödemeleriniz ve ayın harcaması, doğrudan Ana Ekranınızda.',
      alts: [
        'Yaklaşan üç ödemeyi fiyatlarıyla gösteren Sıradaki araç takımı',
        'Şimdiye kadar ne kadar ödendiğini takip eden Bu Ay araç takımı',
        'Yaklaşan ödemeleri ve abonelikleri gösteren Recurred Ana Sayfa ekranı'
      ],
      steps: [
        {
          title: "Ana Ekran'a dokunup basılı tutun",
          text: "Uygulamalar titremeye başlayana kadar bekleyin, sonra Düzenle'ye, ardından Araç Takımı Ekle'ye dokunun."
        },
        {
          title: 'Arama alanına Recurred yazın',
          text: "Sıradaki ya da Bu Ay'ı seçin ve istediğiniz boyuta kaydırın."
        },
        {
          title: 'Yerleştirin',
          text: "Araç Takımı Ekle'ye dokunun ve istediğiniz yere sürükleyin. Kendini güncel tutar."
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
            'Bu Ay, ayın harcamasının ne kadarının ödendiğini ve gelecek ayın şimdiden ne kadar tuttuğunu gösterir.'
          ],
          bullets: [
            'Açık, koyu ve renklendirilmiş Ana Ekranlar',
            'Tutarlar temel para biriminizde',
            "iPad'de ve Mac masaüstünde de"
          ]
        }
      ],
      limits:
        'Henüz Kilitli Ekran araç takımı yok; araç takımları da düzenlemek için değil, bakmak içindir: değişiklikler uygulamada yapılır.',
      faq: [
        {
          q: 'Recurred araç takımları ne gösterir?',
          a: 'Sıradaki, ödenmek üzere olan ödemeleri tutarlarıyla gösterir. Bu Ay araç takımı ise bu ay ne kadar ödendiğini ve gelecek ay için bir tahmini gösterir.'
        },
        {
          q: 'Hangi boyutlar var?',
          a: 'Sıradaki küçük ve orta, Bu Ay ise orta boyutta.'
        },
        {
          q: 'Kilitli Ekran araç takımları var mı?',
          a: "Henüz yok. İki araç takımı da iPhone'da ve iPad'de Ana Ekran, Mac'te masaüstü içindir."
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
        "Recurred, iPhone Duo için katlı ve açık hâlde ayrı düzenlerle tasarlandı: dış ekranın tamamı ve katlama yerinde ayrılan iki sütun. App Store'da ücretsiz.",
      name: 'iPhone Duo',
      h1: 'iPhone Duo için tasarlanmış abonelik takip uygulaması',
      intro:
        "Çoğu uygulama iPhone Duo'da yalnızca genişler. Recurred her duruş için ayrı bir düzene sahiptir: katlıyken dış ekranın tamamı, açtığınızda ise tam menteşede birleşen iki sütun.",
      card: 'Katlı ve açık hâlde ayrı düzen, katlama yerinde ayrılan sütunlarla.',
      alts: [
        "Açık bir iPhone Duo'da Recurred: ay ve yaklaşan ödemeler iki sütunda",
        "Katlı bir iPhone Duo'da dış ekranın tamamını kullanan Recurred",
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
            'Açıkken Recurred ayınızı sıradaki ödemelerin, listenizi de ayrıntılarının yanına koyar. Katlama yerinin üzerine hiçbir şey denk gelmez; iki yarıyı da okumak rahattır.'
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
            "iPhone Duo'da eklediğiniz her şey, kendi iCloud hesabınız üzerinden iPad'inizde ve Mac'inizde de yer alır."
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
          a: 'Evet, kendi gizli iCloud hesabınız üzerinden; oluşturulacak hesap yok.'
        },
        {
          q: "iPhone Duo'da ücretsiz mi?",
          a: 'Evet. Diğer tüm iPhone, iPad ve Mac modellerindekiyle aynı ücretsiz indirmedir.'
        }
      ]
    },
    'mac-ipad': {
      metaTitle: 'Mac, iPad ve iPhone için Abonelik Takibi | Recurred',
      metaDescription:
        'Yerel bir Mac uygulaması; iPad, iPhone ve iPhone Duo ile kendi iCloud hesabınız üzerinden eşzamanlı. Tek ücretsiz indirme, hesap yok, banka bağlantısı yok.',
      name: 'Mac ve iPad',
      h1: "Mac, iPad ve iPhone'unuz için tek abonelik takip uygulaması",
      intro:
        "Recurred her aygıtta yerel bir uygulamadır; ekrana sığsın diye büyütülmüş bir telefon uygulaması değildir. iPhone'unuza eklediğiniz abonelik, kendi iCloud hesabınız üzerinden Mac'inizde ve iPad'inizde de hazırdır.",
      card: "Mac, iPad, iPhone ve iPhone Duo'da yerel uygulama, iCloud ile eşzamanlı.",
      alts: [
        'Yerel Mac uygulaması olarak Recurred: ay, yaklaşan ödemeler ve tüm abonelikler',
        "iPad'de Recurred: pano ve abonelikler yan yana",
        "Açık bir iPhone Duo'da iki sütunlu Recurred"
      ],
      steps: [
        {
          title: 'Bir kez indirin',
          text: "Tek App Store sayfası iPhone, iPad ve Mac'i ücretsiz olarak kapsar."
        },
        {
          title: "iCloud Eşzamanlama'yı açın",
          text: 'Her aygıtta, aynı Apple Hesabı ile oturum açmış olarak. Recurred hesabı gerekmez.'
        },
        {
          title: 'Hangisi yakınsa onu kullanın',
          text: 'Bir aygıtta yaptığınız değişiklikler diğerlerinde de görünür.'
        }
      ],
      sections: [
        {
          title: 'Gerçek bir Mac uygulaması',
          body: [
            'macOS 15 veya daha yenisinde Recurred, yeniden boyutlandırabileceğiniz bir pencerede yerel Mac uygulaması olarak çalışır; toplamlarınız, takviminiz ve listeniz ekrana yayılır. Masaüstü araç takımları da birlikte gelir.'
          ]
        },
        {
          title: "iPad'de daha fazlasına yer var",
          body: [
            "iPad'de pano, yaklaşan ödemeler ve abonelikler yan yana durur; bir aboneliğin ayrıntıları listenin yanında açılır."
          ],
          bullets: [
            'iPadOS 18 veya daha yenisi',
            'Split View ve Sahne Müdürü pencerelerinde çalışır',
            'iCloud ile aynı liste ve ayarlar'
          ]
        },
        {
          title: "Ve iPhone Duo'da",
          body: [
            "Katlı ya da açık, iPhone Duo'ya özel düzenler var; iki sütun katlama yerinde ayrılır."
          ]
        }
      ],
      limits:
        'Eşzamanlama için her aygıtta aynı Apple Hesabı ile iCloud gerekir. Android, Windows ya da web sürümü yoktur.',
      faq: [
        {
          q: 'Gerçek bir Mac uygulaması var mı?',
          a: "Evet. Recurred, macOS 15 veya daha yenisi için yerel bir Mac uygulamasıdır; Mac'te çalışan bir iPad uygulaması değildir."
        },
        {
          q: 'iCloud eşzamanlama iPhone, iPad ve Mac arasında çalışıyor mu?',
          a: 'Evet. Her aygıtta aynı Apple Hesabı ile eşzamanlamayı açın; listeniz gizli iCloud hesabınız üzerinden eşzamanlı kalır.'
        },
        {
          q: 'Her aygıt için yeniden satın almam gerekir mi?',
          a: "Hayır. iPhone, iPad ve Mac için App Store'dan tek bir ücretsiz indirmedir."
        },
        {
          q: 'Android ya da Windows sürümü var mı?',
          a: 'Hayır. Recurred, her birinde tamamen yerel olsun diye yalnızca Apple aygıtları için geliştirildi.'
        }
      ]
    }
  }
} satisfies FeaturesCopy
