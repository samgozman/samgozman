import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred: Controle de assinaturas para iPhone, iPad e Mac',
    description:
      'Saiba de cada renovação antes da cobrança. Lembretes antes do fim do teste grátis, calendário de pagamentos e o Optimizer. Sem cadastro, sem login do banco.'
  },
  nav: { features: 'Recursos', privacy: 'Privacidade', support: 'Suporte', language: 'Idioma' },
  hero: {
    eyebrow: 'Controle de assinaturas para iPhone, iPad e Mac',
    title: 'Saiba de cada renovação *antes da cobrança.*',
    text: 'Veja as próximas renovações, receba um lembrete antes do fim de um teste grátis e descubra o que cancelar.',
    chips: ['Sem cadastro', 'Sem login do banco', '100% em português'],
    note: 'Grátis e sem anúncios.',
    alt: 'Recurred no iPhone: o que renova a seguir e cada assinatura com preço e data de renovação'
  },
  badgeAlt: 'Baixar na App Store',
  tour: {
    title: 'Cada cobrança às claras.',
    text: 'As próximas renovações, cada pagamento no seu dia, o ano inteiro em um só total e o que dá para cortar.',
    label: 'Um tour rápido pelo Recurred no iPhone',
    play: 'Reproduzir o tour',
    pause: 'Pausar o tour'
  },
  features: {
    title: 'Feito para o jeito que você paga.',
    learnMore: 'Saiba mais',
    all: 'Ver todos os recursos',
    items: [
      {
        screen: 'add-subscription',
        title: 'Adicione em segundos',
        text: 'Escolha entre mais de 1.000 serviços populares ou busque qualquer empresa para usar o logo de verdade.',
        alt: 'Tela de adicionar do Recurred com uma grade de serviços populares para escolher'
      },
      {
        screen: 'import-describe-result',
        title: 'Ou simplesmente descreva',
        text: 'Escreva ou dite a lista com suas palavras. A Apple Intelligence preenche os detalhes direto no seu aparelho.',
        alt: 'Assinaturas que o Recurred preencheu a partir de uma frase que as descreve'
      },
      {
        screen: 'analytics-calendar',
        title: 'Cada cobrança no seu dia',
        text: 'Um calendário do mês mostra exatamente quando o dinheiro sai, e nenhuma cobrança pega você de surpresa.',
        alt: 'Calendário de pagamentos com cada assinatura no dia da cobrança'
      },
      {
        screen: 'overdue',
        title: 'Contas que você paga na mão',
        text: 'Aluguel, luz, uma fatura. O Recurred avisa quando uma vence sem pagamento e registra quanto ela custou de fato.',
        alt: 'Uma conta em atraso esperando ser marcada como paga'
      },
      {
        screen: 'analytics-trends',
        title: 'Qualquer moeda, um total',
        text: 'Pague em reais, dólares e euros. Veja o mês e o ano na sua moeda, com o câmbio sempre atualizado.',
        alt: 'Barras de gastos mensais, o resumo anual e a divisão por moeda'
      },
      {
        screen: 'optimizer-summary',
        title: 'Cancele o que não usa',
        text: 'Registre por um tempo com que frequência você usa cada serviço. O Optimizer mostra o que cortar e quanto você economiza.',
        alt: 'Resumo do Optimizer com a economia anual das assinaturas canceladas'
      }
    ]
  },
  reminders: {
    title: 'O aviso chega antes da cobrança.',
    text: 'Você recebe um lembrete antes de cada renovação e antes de um teste grátis virar cobrança. Os widgets mostram o que vence direto na Tela de Início.',
    upNextAlt: 'Widget “A seguir” mostrando as três próximas cobranças e seus preços',
    thisMonthAlt: 'Widget “Este mês” acompanhando quanto já foi pago'
  },
  devices: {
    title: 'Uma lista em todos os aparelhos.',
    text: 'iPhone, iPad e Mac em sincronia pelo seu próprio iCloud. Adicione uma assinatura em um e ela já aparece nos outros.',
    macAlt:
      'Recurred como app nativo de Mac com o mês, as próximas cobranças e todas as assinaturas',
    ipadAlt: 'Recurred no iPad com o painel e as assinaturas lado a lado',
    iphoneAlt: 'Recurred no iPhone'
  },
  duo: {
    eyebrow: 'Feito para o iPhone Duo',
    title: 'Fechado ou aberto, sempre se encaixa.',
    text: 'Fechado, o Recurred usa a tela externa inteira. Abra o aparelho e as duas colunas se encontram bem na dobradiça, com o seu mês ao lado do que vence a seguir.',
    points: [
      'Largura total na tela externa',
      'Duas colunas divididas na dobra',
      'Qualquer posição, na vertical ou na horizontal'
    ],
    videoLabel: 'Recurred no iPhone Duo, abrindo da tela externa para a interna',
    foldedAlt: 'Recurred em um iPhone Duo fechado, usando a tela externa inteira',
    openAlt: 'Recurred em um iPhone Duo aberto com o mês e as próximas cobranças em duas colunas'
  },
  privacy: {
    title: 'Suas assinaturas continuam suas.',
    text: 'Elas ficam no seu aparelho e no seu próprio iCloud, e nunca são enviadas para nós.',
    points: [
      'Nenhum cadastro necessário',
      'Nunca pede login do banco',
      'Sem anúncios, sem rastreio',
      'Dados de uso só se quiser'
    ],
    link: 'Leia a política de privacidade'
  },
  languages: {
    title: 'Fala o seu idioma.',
    text: 'O Recurred está traduzido para 24 idiomas e funciona com qualquer moeda.'
  },
  faq: {
    title: 'Perguntas e respostas.',
    items: [
      {
        q: 'O Recurred é grátis?',
        a: 'Sim. O download é grátis, sem anúncios, e nenhuma assinatura é necessária para controlar suas assinaturas.'
      },
      {
        q: 'O Recurred se conecta ao meu banco?',
        a: 'Não. Não há login do banco nem conta para criar. Você mesmo adiciona o que paga, então o Recurred nunca acessa suas contas financeiras.'
      },
      {
        q: 'Onde meus dados ficam guardados?',
        a: 'No seu aparelho e no seu próprio iCloud, se você ativar a sincronia. Suas assinaturas nunca são enviadas para nós. Se você buscar online o logo de uma empresa, só o nome digitado é enviado para encontrá-lo, e você pode desativar essa busca.'
      },
      {
        q: 'Em quais aparelhos ele funciona?',
        a: 'iPhone com iOS 18 ou posterior (inclusive o iPhone Duo, fechado ou aberto), iPad com iPadOS 18 ou posterior e Mac com macOS 15 ou posterior. Um só download na App Store vale para os três, em sincronia pelo iCloud.'
      },
      {
        q: 'Ele me avisa antes de um teste grátis acabar?',
        a: 'Sim. Marque uma assinatura como teste e o Recurred avisa antes que ela vire cobrança, do mesmo jeito que faz antes de cada renovação.'
      },
      {
        q: 'Dá para controlar contas que pago manualmente?',
        a: 'Sim. Marque aluguel, luz ou uma fatura como pagamento manual. O Recurred avisa quando o dia passa sem pagamento e registra o valor real quando você marca como paga.'
      },
      {
        q: 'O Recurred me ajuda a cancelar assinaturas que não uso?',
        a: 'Sim. Por um período à sua escolha, você registra com que frequência usa cada serviço. Depois, o Optimizer ordena os serviços por uso e mostra quanto você economizaria por ano cortando os que quase não abre.'
      },
      {
        q: 'Preciso da Apple Intelligence?',
        a: 'Não. Ela só é usada quando você descreve suas assinaturas com suas palavras e para sugerir um ícone, ambos no seu aparelho. Todo o resto, inclusive importar um CSV, funciona sem ela.'
      },
      {
        q: 'Existe versão para Android?',
        a: 'Não, e nem está nos planos. O Recurred é feito para ser totalmente nativo no iPhone, no iPad e no Mac.'
      },
      {
        q: 'Quem faz o Recurred?',
        a: 'Um projeto independente, feito por uma única pessoa. Criei o app para colocar minhas próprias assinaturas sob controle e depois caprichei até ele ficar bom o bastante para compartilhar.'
      }
    ]
  },
  cta: {
    title: 'Coloque suas assinaturas sob controle.',
    text: 'Nenhuma assinatura necessária para controlar suas assinaturas.',
    requirements: 'Grátis na App Store. Requer iOS 18, iPadOS 18 ou macOS 15 (ou posterior).'
  },
  sticky: { tagline: 'Controle de assinaturas', get: 'Obter' },
  footer: {
    tagline: 'Controle de assinaturas para iPhone, iPad e Mac',
    app: 'Recurred',
    elsewhere: 'Veja também',
    follow: 'Siga-nos',
    privacyPolicy: 'Política de Privacidade',
    englishOnly: 'em inglês'
  }
} satisfies LandingCopy
