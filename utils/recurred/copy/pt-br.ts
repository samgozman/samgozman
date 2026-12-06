import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred: Controle de assinaturas para iPhone, iPad e Mac',
    description:
      'Saiba o que vai renovar antes da cobrança. Aviso antes do fim do teste grátis, calendário de pagamentos e o Optimizer. Sem cadastro e sem acesso ao banco.'
  },
  nav: { features: 'Recursos', privacy: 'Privacidade', support: 'Suporte', language: 'Idioma' },
  hero: {
    eyebrow: 'Controle de assinaturas para iPhone, iPad e Mac',
    title: 'Saiba o que vai renovar *antes da cobrança.*',
    text: 'Veja as próximas renovações, receba um aviso antes do fim do teste grátis e descubra o que cortar.',
    chips: ['Sem cadastro', 'Sem acesso ao banco', 'Em português'],
    note: 'Download grátis. Sem anúncios.',
    alt: 'Recurred no iPhone: as próximas renovações e todas as assinaturas com preço e data de renovação'
  },
  badgeAlt: 'Baixar na App Store',
  tour: {
    title: 'Todas as cobranças às claras.',
    text: 'As próximas renovações, cada pagamento no dia certo, o gasto do ano inteiro e o que dá para cortar.',
    label: 'Um tour rápido pelo Recurred no iPhone',
    play: 'Assistir ao tour',
    pause: 'Pausar o tour'
  },
  features: {
    title: 'Do jeito que você paga.',
    learnMore: 'Saiba mais',
    all: 'Ver todos os recursos',
    items: [
      {
        screen: 'add-subscription',
        title: 'Adicione em segundos',
        text: 'Escolha entre mais de 1.000 serviços populares ou busque qualquer empresa para usar o logo oficial.',
        alt: 'Tela de adicionar do Recurred com uma grade de serviços populares para escolher'
      },
      {
        screen: 'import-describe-result',
        title: 'Ou é só descrever',
        text: 'Escreva ou dite sua lista do seu jeito. A Apple Intelligence preenche os detalhes, direto no aparelho.',
        alt: 'Assinaturas que o Recurred preencheu a partir de uma frase que as descreve'
      },
      {
        screen: 'analytics-calendar',
        title: 'Cada cobrança no dia certo',
        text: 'O calendário do mês mostra exatamente quando o dinheiro sai. Nenhuma cobrança pega você de surpresa.',
        alt: 'Calendário de pagamentos com cada assinatura no dia da cobrança'
      },
      {
        screen: 'overdue',
        title: 'Contas fora do débito automático',
        text: 'Aluguel, luz, um boleto. O Recurred avisa quando uma conta vence sem ser paga e registra quanto você pagou de verdade.',
        alt: 'Uma conta em atraso esperando ser marcada como paga'
      },
      {
        screen: 'analytics-trends',
        title: 'Qualquer moeda, um só total',
        text: 'Assinaturas em dólar, euro ou libra: o mês e o ano aparecem na sua moeda, com o câmbio em dia.',
        alt: 'Barras de gastos mensais, o resumo anual e os gastos por moeda'
      },
      {
        screen: 'optimizer-summary',
        title: 'Cancele o que não usa',
        text: 'Marque, por um tempo, os dias em que usa cada serviço. O Optimizer mostra o que dá para cortar e quanto você economiza.',
        alt: 'Resumo do Optimizer com a economia anual das assinaturas canceladas'
      }
    ]
  },
  reminders: {
    title: 'O aviso chega antes da cobrança.',
    text: 'Você recebe um lembrete antes de cada renovação e antes de um teste grátis virar cobrança. E os widgets mostram na Tela de Início o que está para vencer.',
    upNextAlt: 'Widget “A seguir” mostrando as três próximas cobranças e seus preços',
    thisMonthAlt: 'Widget “Este mês” mostrando quanto já foi pago'
  },
  devices: {
    title: 'A mesma lista em todos os aparelhos.',
    text: 'iPhone, iPad e Mac sincronizados pelo seu próprio iCloud. O que você adiciona em um já aparece nos outros.',
    macAlt:
      'Recurred como app nativo de Mac com o mês, as próximas cobranças e todas as assinaturas',
    ipadAlt: 'Recurred no iPad com o painel e as assinaturas lado a lado',
    iphoneAlt: 'Recurred no iPhone'
  },
  duo: {
    eyebrow: 'Feito para o iPhone Duo',
    title: 'Fechado ou aberto, tudo no lugar.',
    text: 'Fechado, o Recurred ocupa a tela externa inteira. Abra o aparelho e as duas colunas se encontram bem na dobradiça, com o mês de um lado e as próximas cobranças do outro.',
    points: [
      'Largura total na tela externa',
      'Duas colunas divididas na dobra',
      'Qualquer posição, na vertical ou na horizontal'
    ],
    videoLabel: 'Recurred no iPhone Duo, abrindo da tela externa para a interna',
    foldedAlt: 'Recurred em um iPhone Duo fechado, ocupando a tela externa inteira',
    openAlt: 'Recurred em um iPhone Duo aberto com o mês e as próximas cobranças em duas colunas'
  },
  privacy: {
    title: 'Suas assinaturas são só suas.',
    text: 'Elas ficam no seu aparelho e no seu próprio iCloud, e nunca chegam até nós.',
    points: [
      'Sem cadastro',
      'Nunca pede acesso ao banco',
      'Sem anúncios e sem rastreamento',
      'Dados de uso só se você permitir'
    ],
    link: 'Leia a política de privacidade'
  },
  languages: {
    title: 'Fala a sua língua.',
    text: 'O Recurred está em 24 idiomas e funciona com qualquer moeda.'
  },
  faq: {
    title: 'Dúvidas frequentes.',
    items: [
      {
        q: 'O Recurred é grátis?',
        a: 'Sim. O download é grátis, não tem anúncios e você não precisa assinar nada para controlar suas assinaturas.'
      },
      {
        q: 'O Recurred acessa minha conta do banco?',
        a: 'Não. Você não faz login no banco nem cria cadastro. É você quem adiciona o que paga, então o Recurred nunca mexe nas suas contas bancárias.'
      },
      {
        q: 'Onde ficam os meus dados?',
        a: 'No seu aparelho e, se você ativar a sincronia, no seu próprio iCloud. Suas assinaturas nunca são enviadas para nós. Se você buscar na internet o logo de uma empresa, só o nome digitado sai do aparelho para encontrá-lo, e dá para desativar essa busca.'
      },
      {
        q: 'Em quais aparelhos o Recurred funciona?',
        a: 'iPhone com iOS 18 ou posterior (inclusive o iPhone Duo, fechado ou aberto), iPad com iPadOS 18 ou posterior e Mac com macOS 15 ou posterior. Um só download na App Store vale para os três, sincronizados pelo iCloud.'
      },
      {
        q: 'O Recurred avisa antes do teste grátis acabar?',
        a: 'Sim. Marque a assinatura como teste e o Recurred avisa antes que ela vire cobrança, do mesmo jeito que faz antes de cada renovação.'
      },
      {
        q: 'Dá para controlar contas que não estão no débito automático?',
        a: 'Sim. Marque aluguel, luz ou um boleto como pagamento manual. O Recurred avisa quando o vencimento passa sem pagamento e registra o valor real quando você marca a conta como paga.'
      },
      {
        q: 'O Recurred me ajuda a cancelar assinaturas que não uso?',
        a: 'Sim. Você escolhe um período e, durante ele, marca com que frequência usa cada serviço. Depois, o Optimizer ordena tudo pelo uso e mostra quanto você economizaria por ano cortando o que quase não abre.'
      },
      {
        q: 'Preciso da Apple Intelligence?',
        a: 'Não. Ela só é usada para ler as assinaturas que você descreve do seu jeito e para sugerir um ícone, sempre no aparelho. Todo o resto, inclusive importar um CSV, funciona sem ela.'
      },
      {
        q: 'Tem versão para Android?',
        a: 'Não, e nem está nos planos. O Recurred é feito para ser totalmente nativo no iPhone, no iPad e no Mac.'
      },
      {
        q: 'Quem está por trás do Recurred?',
        a: 'Um único desenvolvedor independente. Criei o app para pôr ordem nas minhas próprias assinaturas e fui melhorando até ele ficar bom o bastante para dividir com mais gente.'
      }
    ]
  },
  cta: {
    title: 'Ponha ordem nas suas assinaturas.',
    text: 'Você não precisa assinar nada para controlar suas assinaturas.',
    requirements: 'Grátis na App Store. Requer iOS 18, iPadOS 18 ou macOS 15 (ou posterior).'
  },
  sticky: { tagline: 'Controle de assinaturas', get: 'Obter' },
  footer: {
    tagline: 'Controle de assinaturas para iPhone, iPad e Mac',
    app: 'Recurred',
    elsewhere: 'Veja também',
    follow: 'Siga',
    privacyPolicy: 'Política de Privacidade',
    englishOnly: 'em inglês'
  }
} satisfies LandingCopy
