import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred：iPhone、iPad 和 Mac 订阅管理 App',
    description:
      '每次续费，扣款前就知道。免费试用结束前提醒你，还有付款日历和优化器。无需注册，不关联银行账户。'
  },
  nav: { features: '功能', privacy: '隐私', support: '支持', language: '语言' },
  hero: {
    eyebrow: 'iPhone、iPad 和 Mac 订阅管理 App',
    title: '每次续费，*扣款前\u200B就知道。*',
    text: '下一笔扣款一眼看清，免费试用到期前提醒你，该退哪些订阅也心中有数。',
    chips: ['无需注册', '不关联银行账户', '简体中文界面'],
    note: '免费下载，无广告',
    alt: 'iPhone 上的 Recurred，显示即将续订的项目，以及每个订阅的价格和续订日期'
  },
  badgeAlt: '在 App Store 下载',
  tour: {
    title: '每笔扣款，\u200B一目了然。',
    text: '接下来哪项要续订、每笔钱哪天扣、一年总共花多少，还有哪些能省。',
    label: 'iPhone 版 Recurred 快速导览',
    play: '播放导览',
    pause: '暂停导览'
  },
  features: {
    title: '你怎么付，\u200B它就怎么记。',
    learnMore: '了解更多',
    all: '查看全部功能',
    items: [
      {
        screen: 'add-subscription',
        title: '几秒就能添加',
        text: '1000 多个热门服务直接选；不在列表里的，搜一下公司名，就能配上它的真实标志。',
        alt: 'Recurred 的添加界面，列出可供挑选的热门服务'
      },
      {
        screen: 'import-describe-result',
        title: '或者，用一句话描述',
        text: '像聊天一样说说你订了哪些，打字、语音都行，Apple Intelligence 会在设备上把细节填好。',
        alt: 'Recurred 根据一句话描述填好的订阅'
      },
      {
        screen: 'analytics-calendar',
        title: '哪天扣钱，日历上都有',
        text: '一张月历标出每笔钱扣走的日子，再也不会被突然扣款。',
        alt: '付款日历，每个订阅显示在扣款当天'
      },
      {
        screen: 'overdue',
        title: '要自己去交的账单',
        text: '房租、电费、各种缴费单都能记。哪笔过了缴费日还没交，Recurred 会告诉你，还会记下实际付了多少。',
        alt: '一笔逾期账单，等待标记为已付款'
      },
      {
        screen: 'analytics-trends',
        title: '各种货币，一个总额',
        text: '用欧元、美元、英镑付款都没问题，每月和全年的总额按你的货币显示，汇率也会自动更新。',
        alt: '每月支出柱状图、年度摘要和按货币划分的明细'
      },
      {
        screen: 'optimizer-summary',
        title: '用不上的，就退掉',
        text: '花一段时间记下每项服务用了几天，优化器会告诉你该退哪些、能省多少。',
        alt: '优化器摘要，显示退订后每年节省的金额'
      }
    ]
  },
  reminders: {
    title: '扣款之前，\u200B先提醒你。',
    text: '每次续订前、免费试用转付费前，都会提醒你。再加个小组件，该付的钱在主屏幕上就能看到。',
    upNextAlt: '“即将付款”小组件，显示接下来的三笔扣款及价格',
    thisMonthAlt: '“本月”小组件，显示本月至今已付的金额'
  },
  devices: {
    title: '每台设备，\u200B同一份清单。',
    text: 'iPhone、iPad、Mac 通过你自己的 iCloud 同步。这边刚添加的订阅，那边已经有了。',
    macAlt: 'Recurred 原生 Mac App，显示本月概况、即将到来的扣款和所有订阅',
    ipadAlt: 'iPad 上的 Recurred，概览与订阅列表并排显示',
    iphoneAlt: 'iPhone 上的 Recurred'
  },
  duo: {
    eyebrow: '专为 iPhone Duo 打造',
    title: '折叠还是展开，\u200B都刚刚好。',
    text: '折叠时，Recurred 占满整个外屏；展开后，两栏正好在铰链处相接，一边是本月概况，一边是接下来的扣款。',
    points: ['折叠时占满整个外屏', '展开后两栏以折痕为界', '横屏竖屏，各种形态都适配'],
    videoLabel: 'iPhone Duo 上的 Recurred，从外屏展开到内屏',
    foldedAlt: '折叠的 iPhone Duo 上的 Recurred，占满整个外屏',
    openAlt: '展开的 iPhone Duo 上的 Recurred，本月概况和即将到来的扣款分两栏显示'
  },
  privacy: {
    title: '你的订阅，\u200B只属于你。',
    text: '它们存在你的设备和你自己的 iCloud 里，从来不会传给我们。',
    points: ['无需注册账号', '永远不关联银行账户', '无广告，无跟踪', '使用数据仅在你同意后共享'],
    link: '查看隐私政策'
  },
  languages: {
    title: '用你习惯的\u200B语言。',
    text: 'Recurred 支持 24 种语言，任何货币都能用。'
  },
  faq: {
    title: '常见\u200B问题。',
    items: [
      {
        q: 'Recurred 免费吗？',
        a: '是的，免费下载，没有广告。管理订阅，不需要再多一个订阅。'
      },
      {
        q: 'Recurred 需要关联银行账户吗？',
        a: '不需要。不用关联银行，也不用注册账号。付了哪些钱由你自己添加，Recurred 碰不到你的任何金融账户。'
      },
      {
        q: '我的数据存在哪里？',
        a: '存在你的设备上；开启同步的话，也会存在你自己的 iCloud 里。你的订阅从来不会传给我们。在网上搜公司标志时，只会把你输入的名称发出去查找，这个功能也可以关掉。'
      },
      {
        q: '支持哪些设备？',
        a: 'iPhone（iOS 18 或更高版本，iPhone Duo 折叠、展开都能用）、iPad（iPadOS 18 或更高版本）和 Mac（macOS 15 或更高版本）。在 App Store 下载一次，三种设备都能用，数据通过 iCloud 同步。'
      },
      {
        q: '免费试用结束前会提醒我吗？',
        a: '会。把订阅标记为试用，转成付费之前 Recurred 会提醒你，和每次续订前一样。'
      },
      {
        q: '手动缴费的账单也能记吗？',
        a: '可以。把房租、电费或缴费单设为手动付款。过了缴费日还没付，Recurred 会告诉你；标记为已付款时，还会记下实际金额。'
      },
      {
        q: 'Recurred 能帮我退掉用不上的订阅吗？',
        a: '能。在你选定的一段时间里，记下每项服务的使用频率。之后优化器会按使用情况排序，并算出退掉那些几乎不打开的服务，每年能省多少。'
      },
      {
        q: '必须有 Apple Intelligence 才能用吗？',
        a: '不需要。只有用文字描述订阅和推荐图标会用到它，而且都在设备上完成。其他功能，包括导入 CSV，没有它也照常能用。'
      },
      {
        q: '有 Android 版吗？',
        a: '没有，也不打算做。Recurred 专为 iPhone、iPad 和 Mac 打造，完全原生。'
      },
      {
        q: 'Recurred 是谁开发的？',
        a: '一位独立开发者。我做它原本是为了管好自己的订阅，后来打磨得足够好，才拿出来分享。'
      }
    ]
  },
  cta: {
    title: '把订阅\u200B都管起来。',
    text: '管理订阅，不需要再多一个订阅。',
    requirements: '在 App Store 免费下载。需要 iOS 18、iPadOS 18 或 macOS 15 及更高版本。'
  },
  sticky: { tagline: '订阅管理工具', get: '获取' },
  footer: {
    tagline: 'iPhone、iPad 和 Mac 订阅管理 App',
    app: 'Recurred',
    elsewhere: '其他链接',
    follow: '关注',
    privacyPolicy: '隐私政策',
    englishOnly: '英文'
  }
} satisfies LandingCopy
