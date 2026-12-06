import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred：iPhone、iPad 與 Mac 訂閱管理 App',
    description:
      '每筆續訂扣款前就知道。免費試用到期前提醒你，還有付款行事曆和最佳化工具。免註冊，也不用綁銀行。'
  },
  nav: { features: '功能', privacy: '隱私', support: '支援', language: '語言' },
  hero: {
    eyebrow: 'iPhone、iPad 與 Mac 的訂閱管理工具',
    title: '每一筆\u200B續訂，*扣款前\u200B就知道。*',
    text: '下一筆續訂馬上看得到，免費試用到期前會提醒你，該取消哪些也心裡有數。',
    chips: ['免註冊帳號', '不用綁銀行', '繁體中文介面'],
    note: '免費下載，沒有廣告。',
    alt: 'iPhone 上的 Recurred：接下來要續訂的項目，以及每個訂閱的價格和續訂日期'
  },
  badgeAlt: '在 App Store 下載',
  tour: {
    title: '每筆\u200B付款，一目了然。',
    text: '下一筆要續訂的、每筆付款落在哪一天、一整年總共多少，還有哪些可以省。',
    label: 'iPhone 上的 Recurred 簡短導覽',
    play: '播放導覽',
    pause: '暫停導覽'
  },
  features: {
    title: '你怎麼付，\u200B它就\u200B怎麼記。',
    learnMore: '了解更多',
    all: '查看所有功能',
    items: [
      {
        screen: 'add-subscription',
        title: '幾秒就能加好',
        text: '從超過 1,000 種熱門服務中挑選，其他公司搜尋一下，也能用上它的標誌。',
        alt: 'Recurred 的新增畫面，列出可供挑選的熱門服務'
      },
      {
        screen: 'import-describe-result',
        title: '或者，用一句話說完',
        text: '用平常說話的方式打字或口述，Apple Intelligence 會在裝置上幫你填好細節。',
        alt: 'Recurred 根據一句描述自動填好的訂閱'
      },
      {
        screen: 'analytics-calendar',
        title: '每筆付款都在行事曆上',
        text: '每筆錢哪一天付出去，行事曆上都標得清清楚楚，不會再被突然的扣款嚇到。',
        alt: '付款行事曆，每個訂閱都標在付款當天'
      },
      {
        screen: 'overdue',
        title: '手動付款的帳單',
        text: '房租、電費、各種繳費單都能記。哪一筆過了期限還沒繳，Recurred 會提醒你，也會記下實際繳了多少。',
        alt: '一筆逾期帳單，等待標示為已付款'
      },
      {
        screen: 'analytics-trends',
        title: '不同幣別，一次加總',
        text: '用歐元、美元、英鎊付款都沒關係，當月和全年總額一律換算成你的貨幣，匯率也會定期更新。',
        alt: '每月支出長條圖、年度摘要，以及依貨幣區分的明細'
      },
      {
        screen: 'optimizer-summary',
        title: '取消用不到的訂閱',
        text: '先花一段時間，記下每項服務多久用一次，最佳化工具就會告訴你該取消哪些、能省多少。',
        alt: '最佳化工具摘要，顯示取消訂閱後每年省下的金額'
      }
    ]
  },
  reminders: {
    title: '扣款\u200B之前，先\u200B提醒你。',
    text: '續訂前、免費試用轉成付費前，都會先提醒你。在主畫面放個小工具，該付的錢一眼就看到。',
    upNextAlt: '「即將付款」小工具，顯示接下來三筆付款和價格',
    thisMonthAlt: '「本月」小工具，顯示本月目前已付了多少'
  },
  devices: {
    title: '每台\u200B裝置，同一份\u200B清單。',
    text: 'iPhone、iPad、Mac 透過你自己的 iCloud 同步。在一台加了訂閱，其他台馬上就有。',
    macAlt: 'Recurred 原生 Mac App，顯示本月概況、即將付款的項目和所有訂閱',
    ipadAlt: 'iPad 上的 Recurred，儀表板和訂閱並排顯示',
    iphoneAlt: 'iPhone 上的 Recurred'
  },
  duo: {
    eyebrow: '專為 iPhone Duo 打造',
    title: '摺起\u200B或展開，\u200B都剛剛好。',
    text: '摺起來時，Recurred 佔滿整個外螢幕；展開後分成兩欄，正好以轉軸為界，本月概況就在接下來要付的款項旁邊。',
    points: ['摺起時佔滿整個外螢幕', '兩欄以摺痕為界', '直向橫向，怎麼拿都行'],
    videoLabel: 'iPhone Duo 上的 Recurred，從外螢幕展開到內螢幕',
    foldedAlt: '摺起的 iPhone Duo 上的 Recurred，佔滿整個外螢幕',
    openAlt: '展開的 iPhone Duo 上的 Recurred，以兩欄顯示本月概況和即將付款的項目'
  },
  privacy: {
    title: '你的\u200B訂閱，只\u200B屬於你。',
    text: '資料存在你的裝置和你自己的 iCloud 裡，絕不會傳到我們這裡。',
    points: [
      '不用註冊帳號',
      '永遠不會要你登入銀行',
      '沒有廣告，也不追蹤',
      '經你同意才會分享使用資料'
    ],
    link: '閱讀隱私權政策'
  },
  languages: {
    title: '用你\u200B習慣的\u200B語言。',
    text: 'Recurred 支援 24 種語言，任何貨幣都能用。'
  },
  faq: {
    title: '常見\u200B問題',
    items: [
      {
        q: 'Recurred 是免費的嗎？',
        a: '是的。免費下載、沒有廣告，管理訂閱也不需要再多一個訂閱。'
      },
      {
        q: 'Recurred 會連結我的銀行嗎？',
        a: '不會。不用登入銀行，也不用註冊帳號。要付哪些錢由你自己輸入，所以 Recurred 碰不到你的任何金融帳戶。'
      },
      {
        q: '我的資料存在哪裡？',
        a: '存在你的裝置上；開啟同步的話，也會存到你自己的 iCloud。你的訂閱資料從不傳給我們。如果在網路上搜尋公司標誌，只會送出你輸入的名稱，這項功能也可以關掉。'
      },
      {
        q: '可以在哪些裝置上使用？',
        a: 'iPhone 需要 iOS 18 以上（摺起或展開的 iPhone Duo 都可以），iPad 需要 iPadOS 18 以上，Mac 需要 macOS 15 以上。在 App Store 下載一次，三種裝置都能用，資料透過 iCloud 同步。'
      },
      {
        q: '免費試用結束前會提醒我嗎？',
        a: '會。把訂閱標示為試用，Recurred 就會在轉成付費前提醒你，和每次續訂前的提醒一樣。'
      },
      {
        q: '自己手動繳的帳單也能記嗎？',
        a: '可以。把房租、電費或繳費單設成手動付款，過了繳費日還沒付，Recurred 會通知你；標示為已付款時，也會記下實際金額。'
      },
      {
        q: 'Recurred 能幫我找出該取消的訂閱嗎？',
        a: '可以。在你選定的一段期間裡，記下每項服務哪幾天有用到，最佳化工具就會依使用頻率排序，並算出把幾乎沒在用的取消掉，一年能省多少。'
      },
      {
        q: '需要 Apple Intelligence 嗎？',
        a: '不需要。只有「用文字描述」新增訂閱和建議圖像會用到它，而且都在裝置上處理。其他功能，包括匯入 CSV，都不需要它。'
      },
      {
        q: '有 Android 版嗎？',
        a: '沒有，也不打算推出。Recurred 專為 iPhone、iPad 和 Mac 打造，在每台裝置上都是原生 App。'
      },
      {
        q: 'Recurred 是誰開發的？',
        a: '一位獨立開發者，也就是我。當初做它是為了管好自己的訂閱，後來慢慢打磨到夠好，才拿出來跟大家分享。'
      }
    ]
  },
  cta: {
    title: '把你的\u200B訂閱，\u200B好好\u200B管起來。',
    text: '管理訂閱，不需要再多一個訂閱。',
    requirements: '在 App Store 免費下載。需要 iOS 18、iPadOS 18、macOS 15 或以上版本。'
  },
  sticky: { tagline: '訂閱管理工具', get: '取得' },
  footer: {
    tagline: 'iPhone、iPad 與 Mac 的訂閱管理工具',
    app: 'Recurred',
    elsewhere: '其他連結',
    follow: '追蹤我們',
    privacyPolicy: '隱私權政策',
    englishOnly: '英文'
  }
} satisfies LandingCopy
