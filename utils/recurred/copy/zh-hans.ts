import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred：iPhone、iPad 和 Mac 上的订阅管理工具',
    description:
      '每笔续订，扣款前就知道。免费试用结束前提醒你，还有付款日历和优化器。无需账户，无需登录银行。'
  },
  nav: { features: '功能', privacy: '隐私', support: '支持', language: '语言' },
  hero: {
    eyebrow: '适用于 iPhone、iPad 和 Mac 的订阅管理工具',
    title: '每笔续订，*扣款前\u200B就知道。*',
    text: '看清接下来续订什么，免费试用结束前收到提醒，找出该退订的项目。',
    chips: ['无需账户', '无需登录银行', '全面支持简体中文'],
    note: '免费下载，没有广告。',
    alt: 'iPhone 上的 Recurred：接下来的续订，以及每个订阅的价格和续订日期'
  },
  badgeAlt: '在 App Store 下载',
  tour: {
    title: '每笔扣款，\u200B一目了然。',
    text: '接下来续订什么、每笔付款落在哪一天、全年总共花多少，以及哪些可以省掉。',
    label: 'iPhone 版 Recurred 快速导览',
    play: '播放导览',
    pause: '暂停导览'
  },
  features: {
    title: '贴合\u200B你的\u200B付款方式。',
    learnMore: '了解更多',
    all: '查看全部功能',
    items: [
      {
        screen: 'add-subscription',
        title: '几秒钟就能添加',
        text: '从 1,300 多种热门服务中直接挑选，或搜索任意公司，用上它的真实标志。',
        alt: 'Recurred 的添加界面，列出可供挑选的热门服务'
      },
      {
        screen: 'import-describe-result',
        title: '或者，直接描述',
        text: '用日常的话写下或说出你的订阅清单，Apple Intelligence 会在设备上填好细节。',
        alt: 'Recurred 根据一句描述自动填好的订阅'
      },
      {
        screen: 'analytics-calendar',
        title: '每笔扣款都在日历上',
        text: '月历清楚标出每笔钱在哪一天扣走，不再有突如其来的扣款。',
        alt: '付款日历，每个订阅显示在扣款当天'
      },
      {
        screen: 'overdue',
        title: '手动付款的账单',
        text: '房租、电费、发票都能记。有账单漏付时 Recurred 会告诉你，并记下实际付了多少。',
        alt: '一笔逾期账单，等待标记为已付款'
      },
      {
        screen: 'analytics-trends',
        title: '任何货币，一个总额',
        text: '用新元、美元、人民币付款都行，每月和每年的总额以你的货币显示，汇率随时保持最新。',
        alt: '每月支出柱状图、年度摘要和按货币划分的明细'
      },
      {
        screen: 'optimizer-summary',
        title: '退订用不上的订阅',
        text: '记录一段时间内每项服务的使用频率，优化器会告诉你该退订哪些、能省多少。',
        alt: '优化器摘要，显示退订后每年节省的金额'
      }
    ]
  },
  reminders: {
    title: '扣款之前，\u200B先提醒你。',
    text: '每次续订前、免费试用转为付费前，都会收到提醒。小组件让应付款项一直显示在主屏幕上。',
    upNextAlt: '“即将付款”小组件，显示接下来的三笔扣款及价格',
    thisMonthAlt: '“本月”小组件，显示本月至今已付的金额'
  },
  devices: {
    title: '一份清单，\u200B所有设备\u200B同步。',
    text: 'iPhone、iPad 和 Mac 通过你自己的 iCloud 保持同步。在一台设备上添加订阅，其他设备上就已经有了。',
    macAlt: 'Recurred 原生 Mac App，显示本月概况、即将到来的扣款和所有订阅',
    ipadAlt: 'iPad 上的 Recurred，概览与订阅列表并排显示',
    iphoneAlt: 'iPhone 上的 Recurred'
  },
  duo: {
    eyebrow: '专为 iPhone Duo 打造',
    title: '折叠或展开，\u200B都恰到好处。',
    text: '折叠时，Recurred 用满整个外屏。展开后，两栏正好在铰链处相接，本月概况就在即将付款的项目旁边。',
    points: ['折叠时用满整个屏幕宽度', '两栏在折痕处分开', '竖屏横屏，每种形态都适配'],
    videoLabel: 'iPhone Duo 上的 Recurred，从外屏展开到内屏',
    foldedAlt: '折叠的 iPhone Duo 上的 Recurred，用满整个外屏',
    openAlt: '展开的 iPhone Duo 上的 Recurred，本月概况和即将到来的扣款分两栏显示'
  },
  privacy: {
    title: '你的订阅，\u200B只属于你。',
    text: '订阅数据存储在你的设备和你自己的 iCloud 中，从不发送给我们。',
    points: ['无需创建账户', '永远无需登录银行', '无广告，无跟踪', '仅在你同意时共享使用数据'],
    link: '阅读隐私政策'
  },
  languages: {
    title: '说\u200B你的语言。',
    text: 'Recurred 已翻译成 24 种语言，并支持任何货币。'
  },
  faq: {
    title: '常见\u200B问题。',
    items: [
      {
        q: 'Recurred 免费吗？',
        a: '是的。免费下载，没有广告。管理订阅，不需要再多一个订阅。'
      },
      {
        q: 'Recurred 会连接我的银行吗？',
        a: '不会。无需登录银行，也无需创建账户。付费项目由你自己添加，Recurred 绝不会接触你的金融账户。'
      },
      {
        q: '我的数据存储在哪里？',
        a: '存储在你的设备上；如果开启同步，也会存储在你自己的 iCloud 中。你的订阅从不发送给我们。在网上搜索公司标志时，只有你输入的名称会被发送出去用于查找，这项功能也可以关闭。'
      },
      {
        q: '支持哪些设备？',
        a: '搭载 iOS 18 或更高版本的 iPhone（包括 iPhone Duo，折叠或展开都能用）、搭载 iPadOS 18 或更高版本的 iPad，以及搭载 macOS 15 或更高版本的 Mac。在 App Store 下载一次，三种设备都能使用，并通过 iCloud 保持同步。'
      },
      {
        q: '免费试用结束前会提醒我吗？',
        a: '会。把订阅标记为试用，Recurred 会在它转为付费前提醒你，就像每次续订前一样。'
      },
      {
        q: '可以记录手动付款的账单吗？',
        a: '可以。把房租、电费或发票标记为手动付款。过了付款日仍未付款时，Recurred 会告诉你；标记为已付款时，还会记下实际金额。'
      },
      {
        q: 'Recurred 能帮我退订用不上的订阅吗？',
        a: '能。在你选定的一段时间内，记录每项服务的使用频率。之后优化器会按使用情况排序，并显示退订那些几乎不打开的服务每年能节省多少。'
      },
      {
        q: '需要 Apple Intelligence 吗？',
        a: '不需要。只有用文字描述订阅和推荐图标会用到它，而且都在设备上完成。其他所有功能，包括导入 CSV，没有它也能使用。'
      },
      {
        q: '有 Android 版吗？',
        a: '没有，也没有推出计划。Recurred 专为 iPhone、iPad 和 Mac 打造，完全原生。'
      },
      {
        q: 'Recurred 是谁开发的？',
        a: '一位独立开发者。我开发它是为了管好自己的订阅，后来把它打磨到足以分享给大家。'
      }
    ]
  },
  cta: {
    title: '让\u200B每个订阅\u200B都尽在掌握。',
    text: '管理订阅，不需要再多一个订阅。',
    requirements: '在 App Store 免费下载。需要 iOS 18、iPadOS 18 或 macOS 15 及更高版本。'
  },
  sticky: { tagline: '订阅管理工具', get: '获取' },
  footer: {
    tagline: '适用于 iPhone、iPad 和 Mac 的订阅管理工具',
    app: 'Recurred',
    elsewhere: '其他链接',
    follow: '关注我们',
    privacyPolicy: '隐私政策',
    englishOnly: '英文'
  }
} satisfies LandingCopy
