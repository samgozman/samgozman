import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred：iPhone、iPad 與 Mac 的訂閱管理工具',
    description:
      '每筆續訂扣款前就知道。免費試用結束前提醒你，還有付款行事曆和最佳化工具。不需要帳號，不必登入銀行。'
  },
  nav: { features: '功能', privacy: '隱私', support: '支援', language: '語言' },
  hero: {
    eyebrow: 'iPhone、iPad 與 Mac 的訂閱管理工具',
    title: '每一筆\u200B續訂，*扣款前\u200B就知道。*',
    text: '看清接下來要續訂什麼，在免費試用結束前收到提醒，找出該取消的訂閱。',
    chips: ['不需要帳號', '不必登入銀行', '完整繁體中文介面'],
    note: '免費下載，沒有廣告。',
    alt: 'iPhone 上的 Recurred：接下來要續訂的項目，以及每個訂閱的價格和續訂日期'
  },
  badgeAlt: '在 App Store 下載',
  tour: {
    title: '每筆\u200B付款，一目了然。',
    text: '接下來要續訂什麼、每筆付款在哪一天、全年總共花多少，以及哪些可以取消。',
    label: 'iPhone 上的 Recurred 簡短導覽',
    play: '播放導覽',
    pause: '暫停導覽'
  },
  features: {
    title: '為你的\u200B付款習慣\u200B而設計。',
    learnMore: '了解更多',
    all: '查看所有功能',
    items: [
      {
        screen: 'add-subscription',
        title: '幾秒鐘就能新增',
        text: '從超過 1,300 種熱門服務中挑選，或搜尋任何公司，直接使用它的真實標誌。',
        alt: 'Recurred 的新增畫面，列出可供挑選的熱門服務'
      },
      {
        screen: 'import-describe-result',
        title: '或者，直接描述就好',
        text: '用自己的話寫下或聽寫你的清單，Apple Intelligence 會在你的裝置上填好細節。',
        alt: 'Recurred 根據一句描述自動填好的訂閱'
      },
      {
        screen: 'analytics-calendar',
        title: '每筆付款都在行事曆上',
        text: '整個月的行事曆清楚標出每筆錢在哪天扣款，不再有意料之外的支出。',
        alt: '付款行事曆，每個訂閱都標在付款當天'
      },
      {
        screen: 'overdue',
        title: '手動付款的帳單',
        text: '房租、電費、請款單都行。帳單逾期未付時，Recurred 會告訴你，並記下實際付了多少。',
        alt: '一筆逾期帳單，等待標示為已付款'
      },
      {
        screen: 'analytics-trends',
        title: '任何貨幣，一個總額',
        text: '用新台幣、美元和日圓付款，都能以你的貨幣查看當月與全年總額，匯率隨時保持最新。',
        alt: '每月支出長條圖、年度摘要，以及依貨幣區分的明細'
      },
      {
        screen: 'optimizer-summary',
        title: '取消用不到的訂閱',
        text: '在一段期間內記錄每項服務的使用頻率，最佳化工具會告訴你該取消哪些、能省下多少。',
        alt: '最佳化工具摘要，顯示取消訂閱後每年省下的金額'
      }
    ]
  },
  reminders: {
    title: '扣款\u200B之前，先\u200B提醒你。',
    text: '每次續訂前、免費試用轉為付費前，都會收到提醒。主畫面小工具則隨時顯示待付款的項目。',
    upNextAlt: '「即將付款」小工具，顯示接下來三筆付款和價格',
    thisMonthAlt: '「本月」小工具，顯示本月目前已付了多少'
  },
  devices: {
    title: '每台\u200B裝置，同一份\u200B清單。',
    text: 'iPhone、iPad 和 Mac 透過你自己的 iCloud 保持同步。在一台裝置上新增訂閱，其他裝置上就已經有了。',
    macAlt: 'Recurred 原生 Mac App，顯示本月概況、即將付款的項目和所有訂閱',
    ipadAlt: 'iPad 上的 Recurred，儀表板和訂閱並排顯示',
    iphoneAlt: 'iPhone 上的 Recurred'
  },
  duo: {
    eyebrow: '專為 iPhone Duo 打造',
    title: '摺起\u200B或展開，\u200B都剛剛好。',
    text: '摺起時，Recurred 用滿整個外螢幕。展開後，兩欄剛好在轉軸處相接，本月概況就在接下來要付的項目旁邊。',
    points: ['摺起時用滿整個螢幕寬度', '兩欄在摺痕處分開', '直向或橫向，每種姿態都適用'],
    videoLabel: 'iPhone Duo 上的 Recurred，從外螢幕展開到內螢幕',
    foldedAlt: '摺起的 iPhone Duo 上的 Recurred，用滿整個外螢幕',
    openAlt: '展開的 iPhone Duo 上的 Recurred，以兩欄顯示本月概況和即將付款的項目'
  },
  privacy: {
    title: '你的\u200B訂閱，只\u200B屬於你。',
    text: '你的訂閱存放在你的裝置和你自己的 iCloud 中，絕不會傳送給我們。',
    points: [
      '不需要建立帳號',
      '永遠不必登入銀行',
      '沒有廣告，也沒有追蹤',
      '使用資料經你同意才會分享'
    ],
    link: '閱讀隱私權政策'
  },
  languages: {
    title: '用你\u200B熟悉的\u200B語言。',
    text: 'Recurred 已翻譯成 24 種語言，並支援任何貨幣。'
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
        a: '不會。不必登入銀行，也不需要建立帳號。付費項目由你自己加入，所以 Recurred 永遠不會接觸你的金融帳戶。'
      },
      {
        q: '我的資料存放在哪裡？',
        a: '存放在你的裝置上；如果開啟同步，也會存放在你自己的 iCloud 中。你的訂閱絕不會傳送給我們。如果你在網路上搜尋公司標誌，只有你輸入的名稱會送出用來搜尋，而且你可以關閉這項功能。'
      },
      {
        q: '可以在哪些裝置上使用？',
        a: '搭載 iOS 18 或以上版本的 iPhone（包括摺起或展開的 iPhone Duo）、搭載 iPadOS 18 或以上版本的 iPad，以及搭載 macOS 15 或以上版本的 Mac。在 App Store 下載一次，三種裝置都能使用，並透過 iCloud 保持同步。'
      },
      {
        q: '免費試用結束前會提醒我嗎？',
        a: '會。把訂閱標示為試用，Recurred 就會在試用轉為付費前提醒你，就像每次續訂前一樣。'
      },
      {
        q: '可以管理手動付款的帳單嗎？',
        a: '可以。把房租、電費或請款單標示為手動付款。過了付款日還沒付時，Recurred 會告訴你；標示為已付款時，也會記下實際金額。'
      },
      {
        q: 'Recurred 能幫我取消用不到的訂閱嗎？',
        a: '可以。在你選擇的一段期間內記錄每項服務的使用頻率，最佳化工具就會依使用情況排序，並告訴你取消幾乎沒在用的訂閱，一年能省下多少。'
      },
      {
        q: '需要 Apple Intelligence 嗎？',
        a: '不需要。它只用於「用文字描述訂閱」和建議圖像這兩項功能，而且都在你的裝置上完成。其他所有功能，包括匯入 CSV，都不需要它。'
      },
      {
        q: '有 Android 版嗎？',
        a: '沒有，目前也沒有推出的計畫。Recurred 專為 iPhone、iPad 和 Mac 打造，完全原生。'
      },
      {
        q: 'Recurred 是誰開發的？',
        a: '一位獨立開發者。我開發它是為了管好自己的訂閱，後來把它做得夠好，才拿出來和大家分享。'
      }
    ]
  },
  cta: {
    title: '你的\u200B訂閱，從此\u200B盡在掌握。',
    text: '管理訂閱，不需要再多一個訂閱。',
    requirements: '在 App Store 免費下載。需要 iOS 18、iPadOS 18 或 macOS 15 或以上版本。'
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
