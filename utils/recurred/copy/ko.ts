import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred: iPhone, iPad, Mac용 구독 관리 앱',
    description:
      '구독료가 빠져나가기 전에 결제일을 미리 확인하세요. 무료 체험 종료 알림, 결제 캘린더, 옵티마이저까지. 회원가입도 계좌 연동도 필요 없습니다.'
  },
  nav: { features: '기능', privacy: '개인정보 보호', support: '지원', language: '언어' },
  hero: {
    eyebrow: 'iPhone, iPad, Mac용 구독 관리 앱',
    title: '구독료가 *빠져나가기 전에* 확인하세요.',
    text: '곧 나갈 결제를 미리 보고, 무료 체험 종료 전에 알림을 받으세요. 해지할 구독도 한눈에.',
    chips: ['회원가입 없음', '계좌 연동 없음', '24개 언어 지원'],
    note: '무료 다운로드, 광고 없음',
    alt: 'iPhone의 Recurred 화면: 곧 갱신될 구독과 전체 구독 목록, 각각의 가격과 갱신일'
  },
  badgeAlt: 'App Store에서 다운로드하기',
  tour: {
    title: '나가는 돈이 전부 보입니다.',
    text: '곧 갱신될 구독, 날짜별 결제, 1년 치 합계, 줄일 수 있는 지출까지.',
    label: 'iPhone에서 Recurred 둘러보기',
    play: '영상 재생',
    pause: '영상 일시 정지'
  },
  features: {
    title: '어떻게 결제하든, 빠짐없이.',
    learnMore: '더 알아보기',
    all: '모든 기능 보기',
    items: [
      {
        screen: 'add-subscription',
        title: '몇 초 만에 추가',
        text: '1,000개가 넘는 인기 서비스에서 고르거나, 어떤 회사든 검색해 실제 로고로 추가하세요.',
        alt: '인기 서비스가 바둑판처럼 나열된 Recurred 구독 추가 화면'
      },
      {
        screen: 'import-describe-result',
        title: '말로 설명하기만 하면 끝',
        text: '쓰는 구독을 평소 말하듯 적거나 받아쓰기로 입력하세요. 세부 정보는 Apple Intelligence가 기기 안에서 채워 넣습니다.',
        alt: '문장 하나로 설명한 내용을 Recurred가 구독 목록으로 채운 화면'
      },
      {
        screen: 'analytics-calendar',
        title: '모든 결제를 날짜별로',
        text: '한 달 캘린더에 돈 나가는 날이 정확히 표시되어, 모르는 사이에 빠져나가는 결제가 없습니다.',
        alt: '각 구독이 결제일에 표시된 결제 캘린더'
      },
      {
        screen: 'overdue',
        title: '직접 내는 청구서까지',
        text: '월세, 전기 요금, 각종 청구서도 함께 관리하세요. 날짜가 지나도록 안 냈으면 알려 드리고, 실제로 낸 금액도 남겨 둡니다.',
        alt: '결제 완료 표시를 기다리는 연체 청구서'
      },
      {
        screen: 'analytics-trends',
        title: '통화가 달라도 합계는 하나로',
        text: '유로, 달러, 파운드로 따로 결제해도 월·연 합계는 최신 환율로 환산해 내 통화로 보여 드립니다.',
        alt: '월별 지출 막대 그래프, 연간 요약, 통화별 내역'
      },
      {
        screen: 'optimizer-summary',
        title: '안 쓰는 구독은 해지하세요',
        text: '서비스마다 얼마나 자주 쓰는지 한동안 기록해 보세요. 옵티마이저가 해지할 구독과 아낄 수 있는 금액을 보여 줍니다.',
        alt: '해지한 구독으로 아끼는 연간 금액이 표시된 옵티마이저 요약'
      }
    ]
  },
  reminders: {
    title: '결제되기 전에 먼저 알려 드립니다.',
    text: '구독이 갱신되기 전, 무료 체험이 유료로 바뀌기 전에 미리 알림이 옵니다. 곧 나갈 결제는 홈 화면 위젯에서 바로 확인하세요.',
    upNextAlt: '곧 나갈 결제 세 건과 금액을 보여 주는 ‘다음 결제’ 위젯',
    thisMonthAlt: '이번 달에 지금까지 나간 금액을 보여 주는 ‘이번 달’ 위젯'
  },
  devices: {
    title: '어느 기기에서나 같은 목록.',
    text: 'iPhone, iPad, Mac이 내 iCloud로 동기화됩니다. 한 기기에서 구독을 추가하면 다른 기기에도 바로 나타납니다.',
    macAlt: '이번 달 현황, 다음 결제, 모든 구독이 표시된 네이티브 Mac 앱 Recurred',
    ipadAlt: '대시보드와 구독 목록이 나란히 표시된 iPad의 Recurred',
    iphoneAlt: 'iPhone의 Recurred'
  },
  duo: {
    eyebrow: 'iPhone Duo에 맞춰 설계',
    title: '접어도 펼쳐도, 딱 맞게.',
    text: '접으면 바깥 화면을 꽉 채우고, 펼치면 힌지를 기준으로 두 열로 나뉘어 이번 달 현황 옆에 다음 결제가 보입니다.',
    points: [
      '접었을 때는 바깥 화면 가득',
      '펼쳤을 때는 힌지에서 나뉘는 두 열',
      '세로든 가로든 모든 상태 지원'
    ],
    videoLabel: 'iPhone Duo를 펼치면 바깥 화면에서 안쪽 화면으로 이어지는 Recurred',
    foldedAlt: '접은 iPhone Duo의 바깥 화면을 꽉 채운 Recurred',
    openAlt: '펼친 iPhone Duo에서 이번 달 현황과 다음 결제를 두 열로 보여 주는 Recurred'
  },
  privacy: {
    title: '내 구독 정보는 내 손안에.',
    text: '구독 정보는 기기와 내 iCloud에 보관되며, 저희에게 전송되는 일은 없습니다.',
    points: [
      '회원가입 필요 없음',
      '계좌 연동은 앞으로도 없음',
      '광고와 추적 없음',
      '사용 데이터는 동의한 경우에만'
    ],
    link: '개인정보 처리방침 보기'
  },
  languages: {
    title: '익숙한 언어 그대로.',
    text: 'Recurred는 24개 언어로 제공되며, 어떤 통화로든 쓸 수 있습니다.'
  },
  faq: {
    title: '자주 묻는 질문',
    items: [
      {
        q: 'Recurred는 무료인가요?',
        a: '네. 무료로 다운로드할 수 있고 광고도 없습니다. 구독을 관리하려고 또 구독할 필요는 없습니다.'
      },
      {
        q: 'Recurred는 은행 계좌와 연동되나요?',
        a: '아니요. 계좌 연동도 회원가입도 없습니다. 결제하는 항목은 직접 추가하므로 Recurred가 금융 계좌에 접근할 일이 없습니다.'
      },
      {
        q: '데이터는 어디에 저장되나요?',
        a: '기기에 저장되고, 동기화를 켜면 내 iCloud에도 저장됩니다. 구독 정보가 저희에게 전송되는 일은 없습니다. 웹에서 회사 로고를 검색할 때는 로고를 찾기 위해 입력한 이름만 전송되며, 이 기능은 끌 수 있습니다.'
      },
      {
        q: '어떤 기기에서 쓸 수 있나요?',
        a: 'iOS 18 이상의 iPhone(접거나 펼친 iPhone Duo 포함), iPadOS 18 이상의 iPad, macOS 15 이상의 Mac에서 사용할 수 있습니다. App Store에서 한 번 받으면 세 기기 모두에서 쓸 수 있고, iCloud로 동기화됩니다.'
      },
      {
        q: '무료 체험이 끝나기 전에 알려 주나요?',
        a: '네. 구독을 무료 체험으로 표시해 두면, 갱신 때와 마찬가지로 유료로 바뀌기 전에 알려 드립니다.'
      },
      {
        q: '직접 내는 공과금이나 청구서도 관리할 수 있나요?',
        a: '네. 월세, 전기 요금, 각종 청구서에 ‘직접 결제함’을 켜 두세요. 날짜가 지나도록 결제하지 않으면 알려 드리고, 결제 완료로 표시할 때 실제 금액을 기록합니다.'
      },
      {
        q: 'Recurred로 안 쓰는 구독을 정리할 수 있나요?',
        a: '네. 정해 둔 기간 동안 서비스마다 얼마나 자주 쓰는지 기록하면, 옵티마이저가 사용 빈도순으로 정렬하고 거의 열지 않는 구독을 해지할 때 1년에 얼마를 아낄 수 있는지 보여 줍니다.'
      },
      {
        q: 'Apple Intelligence가 꼭 있어야 하나요?',
        a: '아니요. Apple Intelligence는 구독을 말로 설명해 추가하는 기능과 아이콘 추천에만 쓰이고, 둘 다 기기 안에서 처리됩니다. CSV 가져오기를 비롯한 나머지 기능은 Apple Intelligence 없이도 모두 작동합니다.'
      },
      {
        q: 'Android 버전도 있나요?',
        a: '아니요, 출시 계획도 없습니다. Recurred는 iPhone, iPad, Mac 각 기기에 꼭 맞는 네이티브 앱으로 만들었습니다.'
      },
      {
        q: 'Recurred는 누가 만들었나요?',
        a: '개발자 한 명이 혼자 만들고 있습니다. 처음엔 제 구독을 정리하려고 만들었는데, 다른 분들도 쓸 만하게 다듬었습니다.'
      }
    ]
  },
  cta: {
    title: '구독, 이제 제대로 관리하세요.',
    text: '구독 관리하려고 또 구독할 필요는 없습니다.',
    requirements: 'App Store에서 무료로 받을 수 있습니다. iOS 18, iPadOS 18 또는 macOS 15 이상이 필요합니다.'
  },
  sticky: { tagline: '구독 관리 앱', get: '받기' },
  footer: {
    tagline: 'iPhone, iPad, Mac용 구독 관리 앱',
    app: 'Recurred',
    elsewhere: '개발자',
    follow: '팔로우',
    privacyPolicy: '개인정보 처리방침',
    englishOnly: '영문'
  }
} satisfies LandingCopy
