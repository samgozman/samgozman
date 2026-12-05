import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred: iPhone, iPad 및 Mac용 구독 관리 앱',
    description:
      '모든 갱신을 결제되기 전에 확인하세요. 무료 체험 종료 전 알림, 결제 캘린더, 옵티마이저까지. 계정도, 은행 로그인도 필요 없습니다.'
  },
  nav: { features: '기능', privacy: '개인정보 보호', support: '지원', language: '언어' },
  hero: {
    eyebrow: 'iPhone, iPad 및 Mac용 구독 관리 앱',
    title: '모든 갱신을 *결제되기 전에* 확인하세요.',
    text: '다음 갱신을 미리 보고, 무료 체험이 끝나기 전에 알림을 받고, 해지할 구독을 찾아보세요.',
    chips: ['계정 없음', '은행 로그인 없음', '한국어 완벽 지원'],
    note: '무료 다운로드. 광고 없음.',
    alt: 'iPhone의 Recurred: 다음에 갱신될 항목과 가격, 갱신일이 표시된 모든 구독'
  },
  badgeAlt: 'App Store에서 다운로드하기',
  tour: {
    title: '모든 결제를 한눈에.',
    text: '다음 갱신, 날짜별 결제, 1년 치 합계, 그리고 줄일 수 있는 지출까지.',
    label: 'iPhone의 Recurred 간단히 둘러보기',
    play: '둘러보기 재생',
    pause: '둘러보기 일시정지'
  },
  features: {
    title: '내 결제 방식에 꼭 맞게.',
    learnMore: '자세히 알아보기',
    all: '모든 기능 보기',
    items: [
      {
        screen: 'add-subscription',
        title: '몇 초 만에 추가',
        text: '1,000개가 넘는 인기 서비스 중에서 고르거나, 원하는 회사를 검색해 실제 로고를 사용하세요.',
        alt: '선택할 수 있는 인기 서비스가 격자로 표시된 Recurred 추가 화면'
      },
      {
        screen: 'import-describe-result',
        title: '말로 설명하기만 하면 끝',
        text: '평소 말하듯 목록을 입력하거나 받아쓰기로 말해 보세요. 세부 정보는 Apple Intelligence가 기기에서 채워 줍니다.',
        alt: '문장으로 설명한 내용을 바탕으로 Recurred가 채운 구독 목록'
      },
      {
        screen: 'analytics-calendar',
        title: '모든 결제를 날짜별로',
        text: '월간 캘린더가 돈이 나가는 날을 정확히 보여 주니, 예고 없이 빠져나가는 결제가 없습니다.',
        alt: '각 구독이 결제일에 표시된 결제 캘린더'
      },
      {
        screen: 'overdue',
        title: '직접 내는 청구서까지',
        text: '월세, 전기 요금, 청구서. 결제하지 않은 항목이 있으면 Recurred가 알려 주고, 실제로 낸 금액을 기록합니다.',
        alt: '결제 완료로 표시되기를 기다리는 연체 청구서'
      },
      {
        screen: 'analytics-trends',
        title: '어떤 통화든 하나의 합계로',
        text: '원화, 달러, 엔화로 결제해도 월간·연간 합계를 내 통화로 확인하세요. 환율은 늘 최신으로 유지됩니다.',
        alt: '월별 지출 막대, 연간 요약, 통화별 내역'
      },
      {
        screen: 'optimizer-summary',
        title: '쓰지 않는 구독은 해지하세요',
        text: '한동안 각 서비스를 얼마나 자주 쓰는지 기록하세요. 옵티마이저가 해지할 구독과 절약할 금액을 보여 줍니다.',
        alt: '해지한 구독으로 절약하는 연간 금액이 표시된 옵티마이저 요약'
      }
    ]
  },
  reminders: {
    title: '결제되기 전에 먼저 알려 드립니다.',
    text: '갱신될 때마다 미리, 무료 체험이 유료로 전환되기 전에도 알림을 보내 드립니다. 위젯으로 결제 예정 항목을 홈 화면에서 바로 확인하세요.',
    upNextAlt: '다음 결제 세 건과 가격을 보여 주는 다음 결제 위젯',
    thisMonthAlt: '지금까지 결제한 금액을 보여 주는 이번 달 위젯'
  },
  devices: {
    title: '어느 기기에서나 같은 목록.',
    text: 'iPhone, iPad, Mac이 내 iCloud로 동기화됩니다. 한 기기에서 구독을 추가하면 다른 기기에도 바로 나타납니다.',
    macAlt: '이번 달, 다가오는 결제, 모든 구독이 표시된 네이티브 Mac 앱 Recurred',
    ipadAlt: '대시보드와 구독 목록이 나란히 표시된 iPad의 Recurred',
    iphoneAlt: 'iPhone의 Recurred'
  },
  duo: {
    eyebrow: 'iPhone Duo에 맞춰 설계',
    title: '접어도 펼쳐도, 딱 맞게.',
    text: '접으면 Recurred가 바깥 화면 전체를 씁니다. 펼치면 두 열이 정확히 힌지에서 만나, 이번 달 옆에 다음 결제가 놓입니다.',
    points: [
      '접은 화면에서는 전체 너비로',
      '접는 선에서 나뉘는 두 열',
      '세로든 가로든 모든 상태에서'
    ],
    videoLabel: '바깥 화면에서 안쪽 화면으로 펼쳐지는 iPhone Duo의 Recurred',
    foldedAlt: '접은 iPhone Duo에서 바깥 화면 전체를 쓰는 Recurred',
    openAlt: '펼친 iPhone Duo에서 이번 달과 다가오는 결제를 두 열로 보여 주는 Recurred'
  },
  privacy: {
    title: '내 구독 정보는 내 손안에.',
    text: '구독 정보는 기기와 내 iCloud에 저장되며, 저희에게 절대 전송되지 않습니다.',
    points: [
      '계정을 만들 필요 없음',
      '언제나 은행 로그인 없이',
      '광고와 추적 없음',
      '사용 데이터는 동의한 경우에만'
    ],
    link: '개인정보 처리방침 읽기'
  },
  languages: {
    title: '익숙한 언어 그대로.',
    text: 'Recurred는 24개 언어로 번역되어 있으며 모든 통화를 지원합니다.'
  },
  faq: {
    title: '자주 묻는 질문.',
    items: [
      {
        q: 'Recurred는 무료인가요?',
        a: '네. 광고 없이 무료로 다운로드할 수 있으며, 구독을 관리하는 데 또 다른 구독이 필요하지 않습니다.'
      },
      {
        q: 'Recurred가 은행 계좌와 연결되나요?',
        a: '아니요. 은행 로그인도, 만들어야 할 계정도 없습니다. 결제하는 항목을 직접 추가하므로 Recurred는 금융 계좌에 전혀 접근하지 않습니다.'
      },
      {
        q: '데이터는 어디에 저장되나요?',
        a: '기기에 저장되며, 동기화를 켜면 내 iCloud에도 저장됩니다. 구독 정보는 저희에게 전송되지 않습니다. 웹에서 회사 로고를 검색하면 로고를 찾기 위해 입력한 이름만 전송되며, 이 기능은 끌 수 있습니다.'
      },
      {
        q: '어떤 기기에서 사용할 수 있나요?',
        a: 'iOS 18 이상의 iPhone(접거나 펼친 iPhone Duo 포함), iPadOS 18 이상의 iPad, macOS 15 이상의 Mac에서 사용할 수 있습니다. App Store에서 한 번 다운로드하면 세 기기 모두에서 쓸 수 있고, iCloud로 동기화됩니다.'
      },
      {
        q: '무료 체험이 끝나기 전에 알려 주나요?',
        a: '네. 구독을 체험으로 표시하면 유료로 전환되기 전에 알려 드립니다. 모든 갱신 전에 알려 드리는 것과 같은 방식입니다.'
      },
      {
        q: '직접 결제하는 청구서도 관리할 수 있나요?',
        a: '네. 월세, 전기 요금, 청구서를 직접 결제 항목으로 지정하세요. 결제일이 지나도록 결제하지 않으면 알려 드리고, 결제 완료로 표시하면 실제 금액을 기록합니다.'
      },
      {
        q: 'Recurred로 쓰지 않는 구독을 정리할 수 있나요?',
        a: '네. 원하는 기간 동안 각 서비스를 얼마나 자주 쓰는지 기록하세요. 그러면 옵티마이저가 사용 빈도순으로 정렬하고, 거의 열지 않는 구독을 해지하면 1년에 얼마를 절약할 수 있는지 보여 줍니다.'
      },
      {
        q: 'Apple Intelligence가 필요한가요?',
        a: '아니요. Apple Intelligence는 평소 쓰는 말로 구독을 설명하는 기능과 아이콘 제안에만 쓰이며, 둘 다 기기에서 처리됩니다. CSV 가져오기를 포함한 나머지 기능은 모두 Apple Intelligence 없이 작동합니다.'
      },
      {
        q: 'Android 버전도 있나요?',
        a: '아니요, 계획도 없습니다. Recurred는 iPhone, iPad, Mac에서 완전한 네이티브 앱으로 동작하도록 만들어졌습니다.'
      },
      {
        q: 'Recurred는 누가 만들었나요?',
        a: '1인 독립 개발자가 만들었습니다. 제 구독을 관리하려고 만들기 시작했고, 다른 분들과 나눌 수 있을 만큼 다듬었습니다.'
      }
    ]
  },
  cta: {
    title: '이제 구독을 제대로 관리하세요.',
    text: '구독을 관리하는 데 또 다른 구독은 필요 없습니다.',
    requirements: 'App Store에서 무료. iOS 18, iPadOS 18 또는 macOS 15 이상이 필요합니다.'
  },
  sticky: { tagline: '구독 관리 앱', get: '받기' },
  footer: {
    tagline: 'iPhone, iPad 및 Mac용 구독 관리 앱',
    app: 'Recurred',
    elsewhere: '개발자',
    follow: '팔로우하기',
    privacyPolicy: '개인정보 처리방침',
    englishOnly: '영문'
  }
} satisfies LandingCopy
