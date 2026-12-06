import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred: Abonelik Takip Uygulaması (iPhone, iPad, Mac)',
    description:
      'Abonelikleriniz yenilenmeden haberiniz olsun. Ücretsiz deneme bitmeden hatırlatma, ödeme takvimi ve Optimizer. Hesap yok, banka bağlantısı yok.'
  },
  nav: { features: 'Özellikler', privacy: 'Gizlilik', support: 'Destek', language: 'Dil' },
  hero: {
    eyebrow: 'iPhone, iPad ve Mac için abonelik takibi',
    title: 'Her yenilemeden *önce haberiniz olsun.*',
    text: 'Yaklaşan ödemeleri görün, ücretsiz deneme bitmeden hatırlatma alın, gereksiz abonelikleri fark edin.',
    chips: ['Hesap gerekmez', 'Bankaya bağlanmaz', 'Tamamen Türkçe'],
    note: 'Ücretsiz indirin, reklam yok.',
    alt: 'iPhone’da Recurred: yakında yenilenecekler ve her aboneliğin fiyatı ile yenileme tarihi'
  },
  badgeAlt: 'App Store’dan İndirin',
  tour: {
    title: 'Her ödeme gözünüzün önünde.',
    text: 'Sırada ne olduğunu, hangi gün ne ödeyeceğinizi, yılın toplamını ve nelerden vazgeçebileceğinizi görün.',
    label: 'iPhone’da Recurred: kısa tanıtım',
    play: 'Tanıtımı oynat',
    pause: 'Tanıtımı duraklat'
  },
  features: {
    title: 'Her ödemenin bir yeri var.',
    learnMore: 'Daha fazla bilgi',
    all: 'Tüm özellikleri görün',
    items: [
      {
        screen: 'add-subscription',
        title: 'Saniyeler içinde ekleyin',
        text: '1.000’i aşkın popüler hizmetten birini seçin ya da istediğiniz şirketi aratıp gerçek logosuyla ekleyin.',
        alt: 'Recurred ekleme ekranında seçilebilecek popüler hizmetler'
      },
      {
        screen: 'import-describe-result',
        title: 'Ya da sadece anlatın',
        text: 'Aboneliklerinizi kendi cümlelerinizle yazın ya da sesli söyleyin. Ayrıntıları Apple Intelligence doğrudan aygıtınızda doldurur.',
        alt: 'Tek bir cümleden Recurred tarafından doldurulan abonelikler'
      },
      {
        screen: 'analytics-calendar',
        title: 'Her ödeme kendi gününde',
        text: 'Ay takvimi, hesabınızdan hangi gün para çıkacağını gösterir. Hiçbir ödeme habersiz gelmez.',
        alt: 'Her aboneliğin ödeme gününde göründüğü ödeme takvimi'
      },
      {
        screen: 'overdue',
        title: 'Elle ödediğiniz faturalar',
        text: 'Kira, elektrik ya da herhangi bir fatura: ödemesi geciken olursa Recurred haber verir, ödediğinizde de gerçek tutarı kaydeder.',
        alt: 'Ödendi olarak işaretlenmeyi bekleyen gecikmiş bir fatura'
      },
      {
        screen: 'analytics-trends',
        title: 'Farklı para birimleri, tek toplam',
        text: 'Euro, dolar ya da sterlinle ödeseniz de ayın ve yılın toplamını kendi para biriminizde görürsünüz. Kurlar güncel tutulur.',
        alt: 'Aylık harcama çubukları, yıllık özet ve para birimine göre dağılım'
      },
      {
        screen: 'optimizer-summary',
        title: 'Kullanmadığınızı iptal edin',
        text: 'Bir süre her hizmeti ne sıklıkla kullandığınızı işaretleyin. Optimizer neyi bırakabileceğinizi ve ne kadar tasarruf edeceğinizi gösterir.',
        alt: 'İptal edilen aboneliklerden yıllık tasarrufu gösteren Optimizer özeti'
      }
    ]
  },
  reminders: {
    title: 'Para çekilmeden önce haber verir.',
    text: 'Abonelik yenilenmeden ya da ücretsiz deneme ücretliye dönmeden önce hatırlatma gelir. Araç takımları da ödenecekleri Ana Ekranınızda gösterir.',
    upNextAlt: 'Yaklaşan üç ödemeyi fiyatlarıyla gösteren Sıradaki araç takımı',
    thisMonthAlt: 'Bu ay şimdiye kadar ne kadar ödendiğini gösteren Bu Ay araç takımı'
  },
  devices: {
    title: 'Tüm aygıtlarınızda aynı liste.',
    text: 'iPhone, iPad ve Mac kendi iCloud hesabınız üzerinden eşzamanlanır. Birine eklediğiniz abonelik diğerlerinde de karşınıza çıkar.',
    macAlt: 'Mac uygulaması olarak Recurred: ay özeti, yaklaşan ödemeler ve tüm abonelikler',
    ipadAlt: 'iPad’de Recurred: pano ve abonelikler yan yana',
    iphoneAlt: 'iPhone’da Recurred'
  },
  duo: {
    eyebrow: 'iPhone Duo için tasarlandı',
    title: 'Katlıyken de açıkken de tam oturur.',
    text: 'Katlıyken Recurred dış ekranın tamamını kullanır. Açtığınızda iki sütun tam menteşede birleşir; ay özetiniz sıradaki ödemelerin hemen yanında durur.',
    points: [
      'Katlı ekranda tam genişlik',
      'Katlama yerinde ayrılan iki sütun',
      'Dikey ya da yatay, her duruşta'
    ],
    videoLabel: 'iPhone Duo’da dış ekrandan iç ekrana açılan Recurred',
    foldedAlt: 'Katlı bir iPhone Duo’da dış ekranın tamamını kullanan Recurred',
    openAlt: 'Açık bir iPhone Duo’da Recurred: ay özeti ve yaklaşan ödemeler iki sütunda'
  },
  privacy: {
    title: 'Abonelik bilgileriniz sizde kalır.',
    text: 'Aygıtınızda ve kendi iCloud hesabınızda saklanır, bize asla gönderilmez.',
    points: [
      'Hesap oluşturmanız gerekmez',
      'Bankanıza asla bağlanmaz',
      'Reklam yok, izleme yok',
      'Kullanım verisi yalnızca izninizle'
    ],
    link: 'Gizlilik politikasını okuyun'
  },
  languages: {
    title: 'Sizin dilinizden konuşur.',
    text: 'Recurred 24 dile çevrildi ve her para birimiyle çalışır.'
  },
  faq: {
    title: 'Merak ettikleriniz.',
    items: [
      {
        q: 'Recurred ücretsiz mi?',
        a: 'Evet. Ücretsiz indirilir, reklam içermez ve aboneliklerinizi takip etmek için abone olmanız gerekmez.'
      },
      {
        q: 'Recurred bankama bağlanıyor mu?',
        a: 'Hayır. Banka bilgilerinizi istemez, hesap oluşturmanız da gerekmez. Ödediklerinizi kendiniz eklersiniz; bu yüzden Recurred finansal hesaplarınıza hiçbir zaman dokunmaz.'
      },
      {
        q: 'Verilerim nerede saklanıyor?',
        a: 'Aygıtınızda; eşzamanlamayı açarsanız kendi iCloud hesabınızda da. Abonelikleriniz bize asla gönderilmez. Bir şirketin logosunu internette ararsanız logoyu bulmak için yalnızca yazdığınız ad gönderilir; bu özelliği kapatabilirsiniz.'
      },
      {
        q: 'Hangi aygıtlarda çalışır?',
        a: 'iOS 18 veya üzeri yüklü iPhone’larda (katlı ya da açık iPhone Duo dahil), iPadOS 18 veya üzeri yüklü iPad’lerde ve macOS 15 veya üzeri yüklü Mac’lerde. App Store’dan bir kez indirmeniz üçü için de yeter; hepsi iCloud ile eşzamanlı kalır.'
      },
      {
        q: 'Ücretsiz deneme bitmeden hatırlatır mı?',
        a: 'Evet. Aboneliği deneme olarak işaretlemeniz yeterli: Recurred, yenilemelerde olduğu gibi deneme ücretliye dönmeden önce de hatırlatır.'
      },
      {
        q: 'Elle ödediğim faturaları takip edebilir miyim?',
        a: 'Evet. Kirayı, elektriği ya da başka bir faturayı elle ödenir olarak işaretleyin. Günü geçtiği hâlde ödenmemişse Recurred haber verir; ödendi olarak işaretlediğinizde de gerçek tutarı kaydeder.'
      },
      {
        q: 'Recurred kullanmadığım abonelikleri iptal etmeme yardımcı olur mu?',
        a: 'Evet. Seçtiğiniz bir süre boyunca her hizmeti ne sıklıkla kullandığınızı kaydedersiniz. Ardından Optimizer hizmetleri kullanıma göre sıralar ve neredeyse hiç açmadıklarınızdan vazgeçerseniz yılda ne kadar tasarruf edeceğinizi gösterir.'
      },
      {
        q: 'Apple Intelligence gerekli mi?',
        a: 'Hayır. Apple Intelligence yalnızca iki iş için, doğrudan aygıtınızda kullanılır: aboneliklerinizi kendi cümlelerinizle anlatmak ve simge önerisi almak. CSV içe aktarma dahil geri kalan her şey onsuz da çalışır.'
      },
      {
        q: 'Android sürümü var mı?',
        a: 'Hayır, planlanan bir sürüm de yok. Recurred yalnızca iPhone, iPad ve Mac için, bu platformların kendi teknolojileriyle geliştirildi.'
      },
      {
        q: 'Recurred uygulamasını kim geliştiriyor?',
        a: 'Bağımsız bir geliştirici, yani ben. Uygulamayı önce kendi aboneliklerimi düzene sokmak için yaptım, sonra başkalarıyla paylaşmaya değecek hâle getirdim.'
      }
    ]
  },
  cta: {
    title: 'Aboneliklerinizi kontrol altına alın.',
    text: 'Abonelikleri takip etmek için abone olmanız gerekmez.',
    requirements: 'App Store’da ücretsiz. iOS 18, iPadOS 18 veya macOS 15 ve üzeri gerekir.'
  },
  sticky: { tagline: 'Abonelik takibi', get: 'Al' },
  footer: {
    tagline: 'iPhone, iPad ve Mac için abonelik takibi',
    app: 'Recurred',
    elsewhere: 'Diğer bağlantılar',
    follow: 'Takip edin',
    privacyPolicy: 'Gizlilik Politikası',
    englishOnly: 'İngilizce'
  }
} satisfies LandingCopy
