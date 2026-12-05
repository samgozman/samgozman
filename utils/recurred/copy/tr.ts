import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred: iPhone, iPad ve Mac için Abonelik Takip Uygulaması',
    description:
      'Her yenilemeyi paranız çekilmeden önce bilin. Ücretsiz denemeler bitmeden hatırlatma, ödeme takvimi ve Optimizer. Hesap yok, banka girişi yok.'
  },
  nav: { features: 'Özellikler', privacy: 'Gizlilik', support: 'Destek', language: 'Dil' },
  hero: {
    eyebrow: 'iPhone, iPad ve Mac için abonelik takibi',
    title: 'Her yenilemeyi *paranız çekilmeden önce* bilin.',
    text: 'Sıradaki yenilemeleri görün, ücretsiz denemeler bitmeden hatırlatma alın, neyi iptal edeceğinizi bulun.',
    chips: ['Hesap yok', 'Banka girişi yok', 'Tamamen Türkçe'],
    note: 'Ücretsiz ve reklamsız.',
    alt: "iPhone'da Recurred: sıradaki yenilemeler ve fiyatları ile yenileme tarihleriyle tüm abonelikler"
  },
  badgeAlt: "App Store'dan İndirin",
  tour: {
    title: 'Her ödeme gözünüzün önünde.',
    text: 'Sıradaki yenilemeler, kendi gününde her ödeme, tek toplamda tüm yıl ve nelerden vazgeçebileceğiniz.',
    label: "iPhone'da Recurred ile kısa bir tur",
    play: 'Turu oynat',
    pause: 'Turu duraklat'
  },
  features: {
    title: 'Ödeme şeklinize göre tasarlandı.',
    learnMore: 'Daha fazla bilgi',
    all: 'Tüm özellikleri görün',
    items: [
      {
        screen: 'add-subscription',
        title: 'Saniyeler içinde ekleyin',
        text: "1.300'den fazla popüler hizmet arasından seçin ya da gerçek logosunu kullanmak için herhangi bir şirketi arayın.",
        alt: 'Seçilebilecek popüler hizmetlerin ızgarasını gösteren Recurred ekleme ekranı'
      },
      {
        screen: 'import-describe-result',
        title: 'Ya da sadece anlatın',
        text: 'Listenizi kendi sözlerinizle yazın ya da dikte edin. Ayrıntıları Apple Intelligence aygıtınızda doldurur.',
        alt: 'Bir cümleyle anlatılan ve Recurred tarafından doldurulan abonelikler'
      },
      {
        screen: 'analytics-calendar',
        title: 'Her ödeme kendi gününde',
        text: 'Aylık takvim, paranın hesabınızdan tam olarak ne zaman çıktığını gösterir. Hiçbir ödeme habersiz gelmez.',
        alt: 'Her aboneliğin ödeme gününde göründüğü ödeme takvimi'
      },
      {
        screen: 'overdue',
        title: 'Elle ödediğiniz faturalar',
        text: 'Kira, elektrik, bir ödeme talebi. Biri ödenmeden kalırsa Recurred haber verir ve gerçekte ne kadar tuttuğunu kaydeder.',
        alt: 'Ödendi olarak işaretlenmeyi bekleyen gecikmiş bir fatura'
      },
      {
        screen: 'analytics-trends',
        title: 'Her para birimi, tek toplam',
        text: 'Türk lirası, euro ya da dolar fark etmez. Ayı ve yılı kendi para biriminizde görün; döviz kurları güncel tutulur.',
        alt: 'Aylık harcama çubukları, yıllık özet ve para birimine göre dağılım'
      },
      {
        screen: 'optimizer-summary',
        title: 'Kullanmadığınızı iptal edin',
        text: 'Bir süre her hizmeti ne sıklıkla kullandığınızı kaydedin. Optimizer nelerden vazgeçebileceğinizi ve ne kadar tasarruf edeceğinizi gösterir.',
        alt: 'İptal edilen aboneliklerden yıllık tasarrufu gösteren Optimizer özeti'
      }
    ]
  },
  reminders: {
    title: 'Ödeme alınmadan önce haber verir.',
    text: 'Her yenilemeden ve ücretsiz deneme ücretliye dönmeden önce hatırlatma gelir. Araç takımları da vadesi gelenleri Ana Ekranınızda gösterir.',
    upNextAlt: 'Gelecek üç ödemeyi fiyatlarıyla gösteren Sıradaki araç takımı',
    thisMonthAlt: 'Bu ay şimdiye kadar ne kadar ödendiğini gösteren Bu Ay araç takımı'
  },
  devices: {
    title: 'Her aygıtta tek liste.',
    text: 'iPhone, iPad ve Mac, kendi iCloud hesabınızla eşzamanlı kalır. Birine eklediğiniz abonelik diğerlerinde de hazırdır.',
    macAlt: 'Yerel Mac uygulaması olarak Recurred: ay özeti, yaklaşan ödemeler ve tüm abonelikler',
    ipadAlt: "iPad'de Recurred: pano ve abonelikler yan yana",
    iphoneAlt: "iPhone'da Recurred"
  },
  duo: {
    eyebrow: 'iPhone Duo için tasarlandı',
    title: 'Katlı ya da açık, tam oturur.',
    text: 'Katlıyken Recurred dış ekranın tamamını kullanır. Açtığınızda iki sütun tam menteşede birleşir; ayınız sıradaki ödemelerin hemen yanında durur.',
    points: [
      'Katlı ekranda tam genişlik',
      'Katlama yerinde ayrılan iki sütun',
      'Dikey ya da yatay, her duruşta'
    ],
    videoLabel: "iPhone Duo'da dış ekrandan iç ekrana açılan Recurred",
    foldedAlt: "Katlı bir iPhone Duo'da dış ekranın tamamını kullanan Recurred",
    openAlt: "Açık bir iPhone Duo'da Recurred: ay ve yaklaşan ödemeler iki sütunda"
  },
  privacy: {
    title: 'Abonelikleriniz size ait kalır.',
    text: 'Aygıtınızda ve kendi iCloud hesabınızda saklanır, bize asla gönderilmez.',
    points: [
      'Oluşturulacak hesap yok',
      'Asla banka girişi yok',
      'Reklam yok, izleme yok',
      'Kullanım verisi izninizle'
    ],
    link: 'Gizlilik politikasını okuyun'
  },
  languages: {
    title: 'Sizin dilinizi konuşur.',
    text: 'Recurred 24 dile çevrildi ve her para birimiyle çalışır.'
  },
  faq: {
    title: 'Merak ettikleriniz.',
    items: [
      {
        q: 'Recurred ücretsiz mi?',
        a: 'Evet. Ücretsiz indirilir ve reklam içermez. Aboneliklerinizi takip etmek için abonelik gerekmez.'
      },
      {
        q: 'Recurred bankama bağlanıyor mu?',
        a: 'Hayır. Banka girişi yok, oluşturulacak hesap da yok. Ödediklerinizi kendiniz eklersiniz; bu yüzden Recurred finansal hesaplarınıza asla dokunmaz.'
      },
      {
        q: 'Verilerim nerede saklanıyor?',
        a: "Aygıtınızda ve eşzamanlamayı açarsanız kendi iCloud hesabınızda. Abonelikleriniz bize asla gönderilmez. Bir şirketin logosunu web'de ararsanız, bulmak için yalnızca yazdığınız ad gönderilir; bu özelliği kapatabilirsiniz."
      },
      {
        q: 'Hangi aygıtlarda çalışır?',
        a: "iOS 18 veya daha yenisini kullanan iPhone'da (katlı ya da açık iPhone Duo dahil), iPadOS 18 veya daha yenisini kullanan iPad'de ve macOS 15 veya daha yenisini kullanan Mac'te. App Store'dan bir kez indirmeniz üçü için de yeterli; hepsi iCloud ile eşzamanlı kalır."
      },
      {
        q: 'Ücretsiz deneme bitmeden hatırlatır mı?',
        a: 'Evet. Bir aboneliği deneme olarak işaretleyin; Recurred her yenilemeden önce yaptığı gibi, deneme ücretliye dönmeden önce de size hatırlatır.'
      },
      {
        q: 'Elle ödediğim faturaları takip edebilir miyim?',
        a: 'Evet. Kirayı, elektriği ya da bir ödeme talebini elle ödenir olarak işaretleyin. Recurred ödeme günü ödenmeden geçerse size haber verir, ödendi olarak işaretlediğinizde de gerçek tutarı kaydeder.'
      },
      {
        q: 'Recurred kullanmadığım abonelikleri iptal etmeme yardımcı olur mu?',
        a: 'Evet. Seçtiğiniz bir süre boyunca her hizmeti ne sıklıkla kullandığınızı kaydedersiniz. Ardından Optimizer hizmetleri kullanıma göre sıralar ve neredeyse hiç açmadıklarınızdan vazgeçerseniz yılda ne kadar tasarruf edeceğinizi gösterir.'
      },
      {
        q: 'Apple Intelligence gerekli mi?',
        a: 'Hayır. Yalnızca aboneliklerinizi kendi sözlerinizle anlatmanızı ve simge önerilerini destekler; ikisi de aygıtınızda çalışır. CSV içe aktarma dahil diğer her şey onsuz da çalışır.'
      },
      {
        q: 'Android sürümü var mı?',
        a: "Hayır, planlanan bir sürüm de yok. Recurred iPhone, iPad ve Mac'te tamamen yerel olacak şekilde geliştirildi."
      },
      {
        q: 'Recurred uygulamasını kim geliştiriyor?',
        a: 'Tek bir bağımsız geliştirici. Uygulamayı kendi aboneliklerimi kontrol altına almak için yaptım, sonra paylaşmaya değecek kadar iyi hâle getirdim.'
      }
    ]
  },
  cta: {
    title: 'Aboneliklerinizi kontrol altına alın.',
    text: 'Aboneliklerinizi takip etmek için abonelik gerekmez.',
    requirements:
      "App Store'da ücretsiz. iOS 18, iPadOS 18, macOS 15 veya daha yenisini gerektirir."
  },
  sticky: { tagline: 'Abonelik takibi', get: 'Al' },
  footer: {
    tagline: 'iPhone, iPad ve Mac için abonelik takibi',
    app: 'Recurred',
    elsewhere: 'Diğer bağlantılar',
    follow: 'Bizi takip edin',
    privacyPolicy: 'Gizlilik Politikası',
    englishOnly: 'İngilizce'
  }
} satisfies LandingCopy
