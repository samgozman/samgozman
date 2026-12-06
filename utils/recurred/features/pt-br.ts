import type { FeaturesCopy } from './types'

export default {
  hub: {
    metaTitle: 'Controle de assinaturas e contas no iPhone | Recurred',
    metaDescription:
      'Calendário de pagamentos, lembrete de teste grátis, contas em atraso, várias moedas, widgets e Optimizer. iPhone, iPad, Mac e iPhone Duo. Sem acesso ao banco.',
    h1: 'Tudo o que o Recurred faz, recurso por recurso',
    intro:
      'O Recurred reúne suas assinaturas e contas numa lista só sua, avisa antes de o dinheiro sair e mostra o que vale a pena cancelar. Escolha um recurso para ver como ele funciona.',
    faq: [
      {
        q: 'O Recurred é grátis?',
        a: 'Sim. O download é grátis, o app não tem anúncios e você não precisa assinar nada para controlar suas assinaturas.'
      },
      {
        q: 'O Recurred pede a senha do banco?',
        a: 'Não. Você mesmo adiciona o que paga: com uma frase, escolhendo numa lista de serviços populares ou a partir de um arquivo CSV. Não há conexão com o banco nem cadastro.'
      },
      {
        q: 'Em quais aparelhos o Recurred funciona?',
        a: 'iPhone com iOS 18 ou posterior, iPhone Duo fechado ou aberto, iPad com iPadOS 18 ou posterior e Mac com macOS 15 ou posterior. Um só download vale para todos, sincronizados pelo seu iCloud.'
      },
      {
        q: 'Em quais idiomas o Recurred está disponível?',
        a: 'O Recurred está em 24 idiomas e funciona com 160 moedas.'
      }
    ]
  },
  ui: {
    features: 'Recursos',
    howItWorks: 'Como funciona',
    limitsTitle: 'O que o Recurred não faz',
    faqTitle: 'Dúvidas frequentes.',
    related: 'Recursos relacionados',
    allFeatures: 'Ver todos os recursos',
    learnMore: 'Saiba mais',
    ctaTitle: 'Experimente com as suas assinaturas.'
  },
  pages: {
    'free-trial-reminders': {
      metaTitle: 'App para lembrar de cancelar teste grátis | Recurred',
      metaDescription:
        'Receba um aviso antes que o teste grátis vire plano pago e veja a primeira cobrança no calendário. Sem cadastro e sem acesso ao banco. Grátis na App Store.',
      name: 'Lembrete de teste grátis',
      h1: 'Lembrete de teste grátis antes da primeira cobrança',
      intro:
        'Adicione o teste grátis com a data de término e o Recurred avisa antes de ele virar plano pago. Dá tempo de decidir se vale a pena continuar, e a primeira cobrança já fica no calendário de qualquer jeito.',
      card: 'Um aviso antes que o teste vire cobrança, com a antecedência que você quiser.',
      alts: [
        'Tela de adicionar assinatura do Recurred, com serviços populares para escolher',
        'Calendário de pagamentos mostrando em que dia cada assinatura é cobrada',
        'Widget “A seguir” com as próximas cobranças e seus preços'
      ],
      steps: [
        {
          title: 'Adicione o teste',
          text: 'Escolha o serviço ou digite o nome, e informe quando o teste acaba e quanto vai custar depois.'
        },
        {
          title: 'Escolha quando receber o aviso',
          text: 'Ative o lembrete: no próprio dia ou 1, 2, 3, 7, 14, 30 ou 90 dias antes.'
        },
        {
          title: 'Decida a tempo',
          text: 'Cancele no próprio serviço antes da cobrança ou fique com a assinatura, que o Recurred passa a tratar como plano pago.'
        }
      ],
      sections: [
        {
          title: 'Por que um alarme na agenda não basta',
          body: [
            'Um alerta no Calendário ou no app Lembretes só existe se você lembrar de criar, e ele não sabe nada do preço. Testes que você começou num site, na academia ou em outra loja nem aparecem nos Ajustes do iPhone.',
            'No Recurred, o teste fica junto com tudo o que você paga, com a data de término, o preço depois do teste e um lembrete no horário que você escolher.'
          ],
          bullets: [
            'Cada teste aparece como “Teste acaba amanhã” ou “em 3 dias”, bem à vista',
            'A primeira cobrança depois do teste aparece no calendário de pagamentos',
            'Funciona com testes da App Store e de qualquer outro serviço'
          ]
        },
        {
          title: 'A primeira cobrança, já no calendário',
          body: [
            'Quando o teste vira plano pago, a cobrança começa no dia em que ele acaba. Essa primeira cobrança já aparece no calendário de pagamentos e no total do mês, bem antes de chegar.'
          ]
        },
        {
          title: 'Na Tela de Início também',
          body: [
            'Sem abrir o app, o widget “A seguir” mostra as cobranças que estão para cair, inclusive a primeira depois do teste.'
          ]
        }
      ],
      limits:
        'O Recurred não encontra seus testes sozinho nem cancela nada por você. Ele não tem acesso ao seu banco nem aos serviços que você assina, então você mesmo adiciona cada teste e cancela onde assinou.',
      faq: [
        {
          q: 'Quanto tempo antes devo cancelar o teste grátis?',
          a: 'A maioria das assinaturas da App Store renova se você não cancelar pelo menos 24 horas antes do fim do teste, e outros serviços têm regras próprias. Um lembrete de 1 a 3 dias antes do fim dá folga nos dois casos.'
        },
        {
          q: 'Como ver quando acaba o teste grátis da App Store?',
          a: 'No iPhone, abra Ajustes, toque no seu nome e depois em Assinaturas. No Recurred, você junta esses testes com os de sites e de outras lojas.'
        },
        {
          q: 'O Recurred avisa automaticamente?',
          a: 'Sim, depois que você ativa o lembrete da assinatura. Você escolhe quantos dias antes e, nos Ajustes, um só horário para todos os lembretes.'
        },
        {
          q: 'O que acontece no Recurred quando o teste acaba?',
          a: 'Um teste adicionado como parte de um plano vira esse plano pago e continua renovando na sua lista até você encerrá-lo. Um teste avulso simplesmente acaba.'
        }
      ]
    },
    'payment-calendar': {
      metaTitle: 'Calendário de pagamentos para iPhone e Mac | Recurred',
      metaDescription:
        'Renovações e contas num só calendário, com o total do mês na sua moeda. Veja os próximos meses, use widgets e sincronize pelo iCloud. Sem acesso ao banco.',
      name: 'Calendário de pagamentos',
      h1: 'Um calendário com todas as suas assinaturas e contas',
      intro:
        'O Recurred coloca cada cobrança no dia em que ela cai, com o total do mês, o que ainda vai cair e o que está em atraso, tudo convertido para a sua moeda. Deslize para os próximos meses e veja quais vão pesar no bolso.',
      card: 'Cada cobrança no dia certo, com o total do mês e os meses seguintes.',
      alts: [
        'Calendário de pagamentos com o ícone de cada assinatura no dia da cobrança',
        'Widget “Este mês” mostrando quanto do mês já foi pago',
        'Recurred no Mac com o mês e todas as assinaturas numa só janela'
      ],
      steps: [
        {
          title: 'Adicione o que você paga',
          text: 'Assinaturas, aluguel, contas da casa, seguro: cada item com preço, ciclo de cobrança e próxima data.'
        },
        {
          title: 'Abra o calendário',
          text: 'Cada dia mostra os ícones do que cai nele, e no topo aparecem o total do mês, o que ainda vai cair e o que está em atraso.'
        },
        {
          title: 'Veja os próximos meses',
          text: 'Deslize até dois anos para a frente e veja quando planos anuais e contas se acumulam.'
        }
      ],
      sections: [
        {
          title: 'Saiba antes quais meses saem mais caros',
          body: [
            'É fácil esquecer os planos anuais até três deles caírem na mesma semana. No calendário, eles ficam nos dias certos, com meses de antecedência, ao lado de cada cobrança mensal.'
          ],
          bullets: [
            'Ciclos de cobrança mensais, anuais, semanais e personalizados',
            'Contas de pagamento manual, com as atrasadas em destaque',
            'Valores na moeda de cada assinatura, totais na sua'
          ]
        },
        {
          title: 'O mês de relance, sem abrir o app',
          body: [
            'O widget “Este mês” mostra quanto já saiu neste mês e quanto o próximo deve custar.'
          ]
        },
        {
          title: 'O mesmo calendário em todos os aparelhos',
          body: [
            'No iPad e no Mac, o calendário tem espaço para ficar ao lado da sua lista e dos totais. Tudo fica sincronizado pelo seu próprio iCloud.'
          ]
        }
      ],
      limits:
        'O Recurred não lê seus extratos do banco ou do cartão. O calendário mostra só o que você adiciona, então ele só fica completo se a sua lista estiver.',
      faq: [
        {
          q: 'Dá para ver todas as renovações das assinaturas num só calendário?',
          a: 'Sim. Cada assinatura e conta aparece no dia da cobrança, e o topo do mês mostra o total, o que ainda vai cair e o que está em atraso.'
        },
        {
          q: 'O calendário mostra contas como o aluguel?',
          a: 'Sim. Marque a conta como pagamento manual: ela aparece no calendário como qualquer assinatura e fica marcada em atraso se o dia passar sem pagamento.'
        },
        {
          q: 'Até onde dá para ver no calendário?',
          a: 'Até dois anos para trás ou para a frente, um mês de cada vez.'
        },
        {
          q: 'Sincroniza entre iPhone e Mac?',
          a: 'Sim, pelo seu próprio iCloud privado, sem precisar criar cadastro.'
        }
      ]
    },
    'bill-reminders': {
      metaTitle: 'App para lembrar de pagar contas no iPhone | Recurred',
      metaDescription:
        'Controle aluguel, luz e outras contas junto com as assinaturas. Receba lembretes, veja o que está em atraso e registre o valor real. Sem acesso ao banco.',
      name: 'Lembrete de contas',
      h1: 'Lembrete de contas que sabe quando você não pagou',
      intro:
        'Nem toda conta cai no débito automático. Marque aluguel, luz ou um boleto como pagamento manual e o Recurred avisa antes do vencimento, mostra quando o dia passa sem pagamento e registra quanto você pagou de verdade.',
      card: 'Aluguel e contas da casa junto com as assinaturas, com as atrasadas em destaque.',
      alts: [
        'Contas em atraso no Recurred esperando ser marcadas como pagas',
        'Tela principal do Recurred com as próximas cobranças e todas as assinaturas',
        'Widget “A seguir” com as próximas cobranças e seus preços'
      ],
      steps: [
        {
          title: 'Adicione a conta',
          text: 'Escolha Aluguel, Luz, Água ou outra conta, ou digite a sua, com o valor de sempre e o dia do vencimento.'
        },
        {
          title: 'Marque como pagamento manual',
          text: 'Assim, o Recurred espera você confirmar cada pagamento, em vez de dar a conta como paga.'
        },
        {
          title: 'Confirme quanto pagou',
          text: 'Ao marcar como paga, informe o valor real se ele mudou. O Recurred guarda esse valor no histórico de preços da conta.'
        }
      ],
      sections: [
        {
          title: 'Conta em atraso fica à vista',
          body: [
            'Uma conta esquecida não some do mapa. Cada cobrança não paga fica na lista de cobranças em atraso até você marcar como paga, e o Recurred manda um lembrete no dia seguinte ao vencimento.'
          ]
        },
        {
          title: 'Contas que mudam todo mês',
          body: [
            'A conta de luz e a de água quase nunca vêm iguais. Registre o valor real quando pagar, e seus totais e o histórico passam a mostrar o que você gastou de verdade, não uma estimativa.'
          ],
          bullets: [
            'Uma só lista para assinaturas e contas',
            'Um lembrete antes do vencimento de cada conta, com a antecedência que quiser',
            'Tudo somado num só total, na sua moeda'
          ]
        },
        {
          title: 'O que está para vencer, na Tela de Início',
          body: [
            'O widget “A seguir” mostra as próximas cobranças e seus valores, contas incluídas, sem você abrir o app.'
          ]
        }
      ],
      limits:
        'O Recurred não paga contas nem se conecta ao seu banco ou às empresas de luz e água. Ele avisa e guarda o histórico; você continua pagando onde sempre pagou.',
      faq: [
        {
          q: 'Dá para controlar contas que mudam todo mês, como a de luz?',
          a: 'Sim. Ao marcar a conta como paga, informe quanto ela custou de fato. O Recurred guarda esse valor no mês certo e seus totais continuam corretos.'
        },
        {
          q: 'O que acontece se eu esquecer de pagar uma conta?',
          a: 'Ela fica na lista de cobranças em atraso até você marcar como paga, e o Recurred avisa você no dia seguinte ao vencimento.'
        },
        {
          q: 'Preciso conectar meu banco para controlar as contas?',
          a: 'Não. O Recurred nunca se conecta ao seu banco. Você mesmo adiciona cada conta, uma vez, e confirma os pagamentos.'
        },
        {
          q: 'Dá para receber lembrete do aluguel?',
          a: 'Sim. Adicione Aluguel com o dia do vencimento, ative o lembrete e escolha com quantos dias de antecedência quer ser avisado.'
        }
      ]
    },
    'no-bank-login': {
      metaTitle: 'Controle de assinaturas sem conectar o banco | Recurred',
      metaDescription:
        'Controle suas assinaturas sem conectar o banco e sem cadastro. Seus dados ficam no aparelho e no seu iCloud. Adicione com uma frase, um toque ou um CSV.',
      name: 'Sem acesso ao banco',
      h1: 'Controle suas assinaturas sem dar a senha do banco',
      intro:
        'O Recurred não se conecta ao banco e não tem cadastro. Suas assinaturas ficam no seu aparelho e no seu próprio iCloud, e nunca são enviadas para nós. E mesmo assim você adiciona tudo em minutos, não numa noite inteira.',
      card: 'Sem banco conectado e sem cadastro: sua lista não sai dos seus aparelhos e do seu iCloud.',
      alts: [
        'Assinaturas que o Recurred preencheu a partir de uma frase que as descreve',
        'Tela de adicionar assinatura do Recurred, com serviços populares para escolher',
        'Recurred no iPad com o painel e as assinaturas lado a lado'
      ],
      steps: [
        {
          title: 'Descreva o que você paga',
          text: 'Escreva ou dite do seu jeito, como “Netflix 15,49 por mês, academia 40 todo dia 1”. A Apple Intelligence preenche os detalhes no seu aparelho.'
        },
        {
          title: 'Ou escolha e importe',
          text: 'Escolha entre mais de 1.000 serviços que já vêm no app, busque qualquer empresa para usar o logo oficial ou importe um arquivo CSV.'
        },
        {
          title: 'Sincronize com privacidade',
          text: 'Ative a Sincronia do iCloud e sua lista aparece nos seus outros aparelhos, pelo seu próprio iCloud privado.'
        }
      ],
      sections: [
        {
          title: 'O preço de conectar o banco',
          body: [
            'Apps que se conectam ao banco encontram assinaturas lendo suas transações, ou seja, você dá a uma empresa de fora acesso às suas contas bancárias. O Recurred faz o contrário: você conta uma vez o que paga, e nenhum dado financeiro sai das suas mãos.',
            'Tem um porém: o Recurred não tem como descobrir uma assinatura que você esqueceu. Uma olhada rápida em Ajustes > seu nome > Assinaturas no iPhone e no extrato do mês passado resolve a maioria dos casos.'
          ]
        },
        {
          title: 'Onde ficam seus dados',
          body: [
            'Tudo o que você adiciona fica guardado no seu aparelho. Com a Sincronia do iCloud ativada, iPhone, iPad e Mac trocam os dados pelo seu próprio iCloud privado. Não existe conta no Recurred nem servidor do Recurred guardando a sua lista.'
          ],
          bullets: [
            'Sem anúncios e sem rastreamento',
            'Dados de uso anônimos só se você permitir',
            'Buscar um logo na internet envia só o nome que você digita, e dá para desativar essa busca'
          ]
        },
        {
          title: 'Telas maiores, a mesma privacidade',
          body: [
            'No iPad e no Mac você vê mais da sua lista e dos totais de uma vez, com o mesmo armazenamento local e a mesma sincronia pelo iCloud.'
          ]
        }
      ],
      limits:
        'Sem acesso ao banco, o Recurred não detecta assinaturas sozinho nem percebe uma cobrança que você não adicionou. Quem cuida da lista é você.',
      faq: [
        {
          q: 'Existe app para controlar assinaturas sem conectar o banco?',
          a: 'Sim. O Recurred funciona só com o que você mesmo adiciona, sem conexão com o banco e sem cadastro.'
        },
        {
          q: 'O Recurred encontra minhas assinaturas sozinho?',
          a: 'Não, sem acesso ao banco não tem como. Mas dá para adicionar tudo rápido: descrevendo as assinaturas numa frase, escolhendo na lista do app ou importando um CSV.'
        },
        {
          q: 'Onde ficam meus dados? Preciso de cadastro para sincronizar?',
          a: 'No seu aparelho e, se você ativar a sincronia, no seu próprio iCloud privado. Não precisa de cadastro, e suas assinaturas nunca são enviadas para nós.'
        },
        {
          q: 'Posso importar minhas assinaturas de uma planilha?',
          a: 'Sim. Importe um CSV com colunas de nome, preço, moeda, ciclo de cobrança, data de início e categoria. O Recurred também dá um prompt pronto para você transformar qualquer lista nesse arquivo usando uma ferramenta de IA.'
        }
      ]
    },
    optimizer: {
      metaTitle: 'Descubra quais assinaturas cancelar: Optimizer do Recurred',
      metaDescription:
        'Registre o uso de cada assinatura por uma semana ou alguns meses. O Optimizer mostra o que cancelar e quanto você economiza por ano. Sem acesso ao banco.',
      name: 'O Optimizer',
      h1: 'Descubra quais assinaturas cancelar e quanto você economiza',
      intro:
        'Todo mundo manda cancelar o que você não usa, mas ninguém explica como saber. No Optimizer, você marca o uso real por um período. Depois, ele ordena suas assinaturas pelo uso e mostra quanto você economiza por ano cortando o resto.',
      card: 'Marque o uso real por um tempo e veja o que cortar e quanto economiza por ano.',
      alts: [
        'Resumo do Optimizer com a economia anual das assinaturas canceladas',
        'Barras de gastos mensais e o resumo anual no Recurred'
      ],
      steps: [
        {
          title: 'Escolha as assinaturas e um período',
          text: 'Defina o que analisar e por quanto tempo: 1 ou 2 semanas, 1, 3 ou 6 meses ou um ano.'
        },
        {
          title: 'Marque os dias em que usou',
          text: 'Toque em Hoje ou nos dias do calendário. Se quiser, o app lembra você de marcar todo dia ou toda semana.'
        },
        {
          title: 'Veja o resultado',
          text: 'Cada serviço é classificado por quanto você usou. Os que você quase nunca ou nunca usou são os candidatos a corte.'
        },
        {
          title: 'Corte e guarde o relatório',
          text: 'Marque o que vai cancelar para ver a economia anual e guarde o relatório para consultar depois.'
        }
      ],
      sections: [
        {
          title: 'Com base no que você fez, não no que você lembra',
          body: [
            'Passado um mês, a maioria das pessoas acha que usa um serviço mais do que realmente usa. Marcando os dias na hora, você tem um registro real para decidir, e o Optimizer faz a classificação.'
          ],
          bullets: [
            'Uso alto, médio ou baixo, de relance',
            'Assinaturas que você nunca abriu aparecem primeiro',
            'A economia por ano, na sua moeda'
          ]
        },
        {
          title: 'A diferença aparece no total do ano',
          body: [
            'Quando você encerra uma assinatura, as barras mensais e os totais anuais na Análise caem junto, então a economia aparece de verdade, não fica só na promessa.'
          ]
        }
      ],
      limits:
        'O Recurred não monitora o uso dos seus apps e não cancela nada por você. Você mesmo marca o uso e cancela em cada serviço.',
      faq: [
        {
          q: 'Como saber quais assinaturas eu não estou usando?',
          a: 'Coloque as assinaturas no Optimizer por um período e marque cada dia em que usar. No fim, ele mostra quais você quase não usou.'
        },
        {
          q: 'O Recurred pode cancelar assinaturas por mim?',
          a: 'Não. Ele mostra o que cancelar e quanto você economizaria; você cancela no próprio serviço e depois marca a assinatura como encerrada no Recurred.'
        },
        {
          q: 'Por quanto tempo devo acompanhar antes de decidir?',
          a: 'Um mês serve para a maioria das assinaturas de streaming e de apps. Para academia ou um plano anual, três meses dão uma ideia mais justa.'
        },
        {
          q: 'O Optimizer monitora o uso do celular automaticamente?',
          a: 'Não. O Recurred nunca vê o que você faz em outros apps. É você quem marca os dias em que usou cada serviço.'
        }
      ]
    },
    'multi-currency': {
      metaTitle: 'Controle de assinaturas em várias moedas | Recurred',
      metaDescription:
        'Cada assinatura na própria moeda, um só total na sua. 160 moedas, câmbio em dia, 24 idiomas. Sem acesso ao banco, funciona em qualquer país.',
      name: 'Qualquer moeda',
      h1: 'Controle assinaturas em qualquer moeda e veja um só total',
      intro:
        'Paga um serviço em dólar, outro em euro e o aluguel em reais? O Recurred mantém cada assinatura na moeda em que você paga e soma tudo na sua.',
      card: 'Cada assinatura na própria moeda, todos os totais na sua.',
      alts: [
        'Gastos mensais, o resumo anual e os gastos por moeda',
        'Tela principal do Recurred com as próximas cobranças e as assinaturas'
      ],
      steps: [
        {
          title: 'Defina sua moeda base',
          text: 'O Recurred começa com a moeda do seu aparelho. Mude quando quiser nos Ajustes.'
        },
        {
          title: 'Use a moeda em que você paga',
          text: 'São 160 moedas para escolher, e o preço bate exatamente com o seu extrato.'
        },
        {
          title: 'Veja um só total',
          text: 'Os totais do mês e do ano, o calendário e a economia do Optimizer aparecem todos na sua moeda base.'
        }
      ],
      sections: [
        {
          title: 'Câmbio em dia, mesmo offline',
          body: [
            'Quando as cotações passam de um dia, o Recurred busca novas num serviço mantido pelo próprio desenvolvedor do app. Sem internet, ele continua usando as últimas taxas que tinha e avisa se elas ficarem desatualizadas.'
          ],
          bullets: [
            'Quanto você paga em cada moeda',
            'Funciona do mesmo jeito em qualquer país, sem precisar de banco',
            'O app está em 24 idiomas'
          ]
        },
        {
          title: 'Para quem vive entre dois países',
          body: [
            'Quem mora fora, estuda no exterior ou paga serviços em dois países vê um total de verdade, sem precisar converter de cabeça toda vez.'
          ]
        }
      ],
      limits:
        'A conversão do Recurred serve só para mostrar valores e totais. Ele não movimenta dinheiro nem mostra as tarifas que seu banco cobra em pagamentos no exterior.',
      faq: [
        {
          q: 'O total é convertido para a minha moeda?',
          a: 'Sim. Cada total, gráfico e economia aparece na sua moeda base, enquanto cada assinatura mantém a própria moeda.'
        },
        {
          q: 'De onde vêm as taxas de câmbio?',
          a: 'De um serviço de câmbio mantido pelo desenvolvedor do Recurred. As cotações são atualizadas quando passam de um dia, e o app só as busca, sem enviar nada sobre você.'
        },
        {
          q: 'Quantas moedas o Recurred aceita?',
          a: 'São 160, do dólar americano e do euro à grívnia ucraniana e à rupia indiana.'
        },
        {
          q: 'Funciona no Brasil?',
          a: 'Sim. Ele não precisa de conexão com o banco, então funciona do mesmo jeito em qualquer país, em 24 idiomas.'
        }
      ]
    },
    widgets: {
      metaTitle: 'Widgets de assinaturas no iPhone: A seguir e Este mês',
      metaDescription:
        'Veja as próximas cobranças e os gastos do mês na Tela de Início. O que mostram os widgets “A seguir” e “Este mês”, seus tamanhos e como adicioná-los.',
      name: 'Widgets',
      h1: 'Widgets de assinaturas para a sua Tela de Início',
      intro:
        'Os widgets do Recurred mostram o que está para ser cobrado e como anda o mês, sem você abrir o app. “A seguir” vem nos tamanhos pequeno e médio, e “Este mês” no médio.',
      card: 'Suas próximas cobranças e os gastos do mês, direto na Tela de Início.',
      alts: [
        'Widget “A seguir” com as três próximas cobranças e seus preços',
        'Widget “Este mês” mostrando quanto já foi pago',
        'Tela principal do Recurred com as próximas cobranças e as assinaturas'
      ],
      steps: [
        {
          title: 'Mantenha pressionada a Tela de Início',
          text: 'Espere os apps começarem a tremer, depois toque em Editar e em Adicionar Widget.'
        },
        {
          title: 'Busque o Recurred',
          text: 'Escolha “A seguir” ou “Este mês” e deslize até o tamanho que quiser.'
        },
        {
          title: 'Coloque no lugar',
          text: 'Toque em Adicionar Widget e arraste para onde quiser. Ele se atualiza sozinho.'
        }
      ],
      sections: [
        {
          title: '“A seguir”: o que vence primeiro',
          body: [
            'O widget pequeno reúne tudo o que vence no próximo dia de cobrança, com o valor. O médio lista os três próximos pagamentos com nomes e preços.'
          ]
        },
        {
          title: '“Este mês”: como anda o mês',
          body: [
            '“Este mês” mostra quanto dos gastos do mês já saiu e quanto o próximo deve custar.'
          ],
          bullets: [
            'Tela de Início clara, escura ou tingida',
            'Valores na sua moeda base',
            'Também no iPad e na mesa do Mac'
          ]
        }
      ],
      limits:
        'Ainda não há widgets para a Tela Bloqueada, e os widgets servem para consultar, não para editar: as alterações são feitas no app.',
      faq: [
        {
          q: 'O que os widgets do Recurred mostram?',
          a: '“A seguir” mostra as cobranças que estão para cair, com os valores. “Este mês” mostra quanto já foi pago no mês e uma previsão para o próximo.'
        },
        {
          q: 'Quais tamanhos estão disponíveis?',
          a: '“A seguir” vem nos tamanhos pequeno e médio, e “Este mês” no médio.'
        },
        {
          q: 'Tem widget para a Tela Bloqueada?',
          a: 'Ainda não. Os dois widgets são para a Tela de Início, no iPhone e no iPad, e para a mesa no Mac.'
        },
        {
          q: 'Os widgets são grátis?',
          a: 'Sim, eles vêm com o download grátis.'
        }
      ]
    },
    'iphone-duo': {
      metaTitle: 'Controle de assinaturas para iPhone Duo | Recurred',
      metaDescription:
        'O Recurred é feito para o iPhone Duo, com layouts próprios fechado e aberto: a tela externa inteira e duas colunas divididas na dobra. Grátis na App Store.',
      name: 'iPhone Duo',
      h1: 'Controle de assinaturas feito para o iPhone Duo',
      intro:
        'No iPhone Duo, a maioria dos apps só aparece esticada. O Recurred tem um layout para cada posição: a tela externa inteira com o aparelho fechado, e duas colunas que se encontram bem na dobradiça quando você abre.',
      card: 'Um layout próprio fechado e aberto, com colunas divididas na dobra.',
      alts: [
        'Recurred em um iPhone Duo aberto com o mês e as próximas cobranças em duas colunas',
        'Recurred em um iPhone Duo fechado, ocupando a tela externa inteira',
        'Calendário de pagamentos mostrando em que dia cada assinatura é cobrada'
      ],
      steps: [
        {
          title: 'Use fechado',
          text: 'A tela externa mostra o app completo ao lado da coluna do sistema, com a barra de ferramentas na lateral.'
        },
        {
          title: 'Abra para ver mais',
          text: 'Início, Análise e os detalhes de uma assinatura se dividem em duas colunas que se encontram exatamente na dobra.'
        },
        {
          title: 'Gire como quiser',
          text: 'Na vertical ou na horizontal, da esquerda para a direita ou da direita para a esquerda, cada posição tem o próprio layout.'
        }
      ],
      sections: [
        {
          title: 'Duas colunas, divididas na dobradiça',
          body: [
            'Aberto, o Recurred põe o mês ao lado das próximas cobranças, e a lista ao lado dos detalhes. Nada fica em cima da dobra, então as duas metades são fáceis de ler.'
          ]
        },
        {
          title: 'Fechado, sem espaço desperdiçado',
          body: [
            'A tela externa é estreita e alta, com a coluna do sistema em um dos lados. O Recurred se organiza em volta dela, para que botões e valores fiquem longe do relógio e da câmera.'
          ]
        },
        {
          title: 'A mesma lista em todos os seus aparelhos',
          body: [
            'Tudo o que você adiciona no iPhone Duo também está no seu iPad e no seu Mac, pelo seu próprio iCloud.'
          ]
        }
      ],
      limits:
        'Os layouts do iPhone Duo exigem a versão do iOS que vem com o iPhone Duo. Nos outros iPhones, o Recurred usa o layout normal de iPhone.',
      faq: [
        {
          q: 'O Recurred é otimizado para o iPhone Duo?',
          a: 'Sim. Ele tem layouts próprios para a tela externa (aparelho fechado) e para a tela interna (aparelho aberto), inclusive com duas colunas divididas na dobra.'
        },
        {
          q: 'O que muda quando eu abro o aparelho?',
          a: 'Início, Análise e os detalhes das assinaturas se espalham em duas colunas, uma de cada lado da dobradiça, e você vê mais coisas ao mesmo tempo.'
        },
        {
          q: 'Meus dados sincronizam entre o iPhone Duo e meus outros aparelhos?',
          a: 'Sim, pelo seu próprio iCloud privado, sem precisar criar cadastro.'
        },
        {
          q: 'É grátis no iPhone Duo?',
          a: 'Sim. É o mesmo download grátis de qualquer outro iPhone, iPad ou Mac.'
        }
      ]
    },
    'mac-ipad': {
      metaTitle: 'Controle de assinaturas para Mac, iPad e iPhone | Recurred',
      metaDescription:
        'Um app nativo de Mac, além de iPad, iPhone e iPhone Duo, sincronizados pelo seu próprio iCloud. Um só download grátis, sem cadastro e sem conectar o banco.',
      name: 'Mac e iPad',
      h1: 'O mesmo controle de assinaturas no Mac, iPad e iPhone',
      intro:
        'O Recurred é um app nativo em cada aparelho, não um app de celular esticado para caber na tela. Adicione uma assinatura no iPhone e ela já está no Mac e no iPad, pelo seu próprio iCloud.',
      card: 'Um app nativo no Mac, iPad, iPhone e iPhone Duo, sincronizado pelo iCloud.',
      alts: [
        'Recurred como app nativo de Mac com o mês, as próximas cobranças e todas as assinaturas',
        'Recurred no iPad com o painel e as assinaturas lado a lado',
        'Recurred em um iPhone Duo aberto com duas colunas'
      ],
      steps: [
        {
          title: 'Baixe uma vez',
          text: 'Um único download grátis na App Store vale para iPhone, iPad e Mac.'
        },
        {
          title: 'Ative a Sincronia do iCloud',
          text: 'Em cada aparelho, com a mesma Conta Apple. Não precisa de conta no Recurred.'
        },
        {
          title: 'Use o que estiver à mão',
          text: 'O que você muda em um aparelho aparece nos outros.'
        }
      ],
      sections: [
        {
          title: 'Um app de Mac de verdade',
          body: [
            'No macOS 15 ou posterior, o Recurred roda como app nativo de Mac, numa janela que você pode redimensionar, com seus totais, o calendário e a lista espalhados pela tela. Os widgets para a mesa vêm junto.'
          ]
        },
        {
          title: 'Espaço para ver mais no iPad',
          body: [
            'No iPad, o painel, as próximas cobranças e as assinaturas ficam lado a lado, e os detalhes de uma assinatura abrem ao lado da lista.'
          ],
          bullets: [
            'iPadOS 18 ou posterior',
            'A mesma lista e os mesmos ajustes pelo iCloud'
          ]
        },
        {
          title: 'E no iPhone Duo',
          body: [
            'Fechado ou aberto, o iPhone Duo ganha layouts próprios, com duas colunas divididas na dobra.'
          ]
        }
      ],
      limits:
        'A sincronia exige o iCloud em cada aparelho com a mesma Conta Apple. Não há versão para Android, Windows ou web.',
      faq: [
        {
          q: 'Tem app de Mac de verdade?',
          a: 'Sim. O Recurred é um app nativo de Mac para macOS 15 ou posterior, não um app de iPad rodando no Mac.'
        },
        {
          q: 'A sincronia pelo iCloud funciona entre iPhone, iPad e Mac?',
          a: 'Sim. Ative a sincronia em cada aparelho com a mesma Conta Apple, e sua lista fica em dia pelo seu iCloud privado.'
        },
        {
          q: 'Preciso comprar de novo para cada aparelho?',
          a: 'Não. É um só download grátis na App Store para iPhone, iPad e Mac.'
        },
        {
          q: 'Tem versão para Android ou Windows?',
          a: 'Não. O Recurred é feito só para aparelhos Apple, para ser totalmente nativo em cada um.'
        }
      ]
    }
  }
} satisfies FeaturesCopy
