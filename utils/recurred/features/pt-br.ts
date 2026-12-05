import type { FeaturesCopy } from './types'

export default {
  hub: {
    metaTitle: 'Recursos do Recurred: controle de assinaturas e contas',
    metaDescription:
      'Calendário de pagamentos, aviso de teste grátis, contas atrasadas, várias moedas, widgets e Optimizer. iPhone, iPad, Mac e iPhone Duo. Sem login do banco.',
    h1: 'Tudo o que o Recurred faz, um recurso de cada vez',
    intro:
      'O Recurred reúne suas assinaturas e contas em uma lista privada, avisa antes de o dinheiro sair e mostra o que vale a pena cancelar. Escolha um recurso para ver como funciona.',
    faq: [
      {
        q: 'O Recurred é grátis?',
        a: 'Sim. O download do Recurred é grátis, sem anúncios, e nenhuma assinatura é necessária para controlar suas assinaturas.'
      },
      {
        q: 'O Recurred pede o login do meu banco?',
        a: 'Não. Você mesmo adiciona o que paga, em uma frase, a partir de uma lista de serviços populares ou de um arquivo CSV. Não há conexão com o banco nem cadastro.'
      },
      {
        q: 'Em quais aparelhos ele funciona?',
        a: 'iPhone com iOS 18 ou posterior, iPhone Duo fechado ou aberto, iPad com iPadOS 18 ou posterior e Mac com macOS 15 ou posterior. Um só download vale para todos, em sincronia pelo seu iCloud.'
      },
      {
        q: 'Em quais idiomas o Recurred está disponível?',
        a: 'O Recurred está traduzido para 24 idiomas e funciona com 160 moedas.'
      }
    ]
  },
  ui: {
    features: 'Recursos',
    howItWorks: 'Como funciona',
    limitsTitle: 'O que o Recurred não faz',
    faqTitle: 'Perguntas e respostas.',
    related: 'Recursos relacionados',
    allFeatures: 'Ver todos os recursos',
    learnMore: 'Saiba mais',
    ctaTitle: 'Experimente com as suas assinaturas.'
  },
  pages: {
    'free-trial-reminders': {
      metaTitle: 'App de lembrete de teste grátis para iPhone | Recurred',
      metaDescription:
        'Receba um aviso antes de o teste grátis virar plano pago e veja a primeira cobrança no calendário. Sem cadastro, sem login do banco. Grátis na App Store.',
      name: 'Lembrete de teste grátis',
      h1: 'Lembrete de teste grátis antes da primeira cobrança',
      intro:
        'Adicione um teste grátis com a data em que ele acaba, e o Recurred avisa antes que vire plano pago. Você decide a tempo se fica com ele, e a primeira cobrança já aparece no calendário de qualquer forma.',
      card: 'Um lembrete antes de um teste virar cobrança, com a antecedência que você precisar.',
      alts: [
        'Adicionando uma assinatura no Recurred, com serviços populares para escolher',
        'Calendário de pagamentos mostrando em que dia cada assinatura é cobrada',
        'Widget “A seguir” listando as próximas cobranças com seus preços'
      ],
      steps: [
        {
          title: 'Adicione o teste',
          text: 'Escolha o serviço, ou digite o nome, e informe o dia em que o teste acaba e quanto vai custar depois.'
        },
        {
          title: 'Escolha quando ser avisado',
          text: 'Ative o lembrete: no próprio dia ou 1, 2, 3, 7, 14, 30 ou 90 dias antes.'
        },
        {
          title: 'Decida a tempo',
          text: 'Cancele no serviço antes da cobrança, ou fique com ele e deixe o Recurred acompanhá-lo como plano pago a partir daí.'
        }
      ],
      sections: [
        {
          title: 'Por que um app de lembretes é melhor que um alarme na agenda',
          body: [
            'Um alerta no Calendário ou no app Lembretes só existe se você lembrar de criá-lo, e ele não sabe nada sobre o preço. Testes iniciados em um site, na academia ou em outra loja nem aparecem nos Ajustes do iPhone.',
            'No Recurred, o teste fica ao lado de tudo o que você paga, com a data de término, o preço que vem depois e um lembrete no horário que você escolher.'
          ],
          bullets: [
            'Mostra cada teste como “Teste acaba amanhã” ou “em 3 dias” para ele se destacar',
            'Mostra no calendário de pagamentos a primeira cobrança depois do teste',
            'Funciona com testes da App Store e de qualquer outro serviço'
          ]
        },
        {
          title: 'A primeira cobrança, já no calendário',
          body: [
            'Um teste que vira plano pago começa a cobrar no dia em que acaba. Essa cobrança aparece no calendário de pagamentos e no total do mês, então você a vê chegar com antecedência.'
          ]
        },
        {
          title: 'Na Tela de Início também',
          body: [
            'O widget “A seguir” mostra, sem abrir o app, as cobranças que estão para cair, inclusive a primeira depois de um teste.'
          ]
        }
      ],
      limits:
        'O Recurred não encontra seus testes nem os cancela por você. Ele não tem acesso às suas contas, então você adiciona cada teste e cancela no próprio serviço.',
      faq: [
        {
          q: 'Com quanta antecedência devo cancelar um teste grátis?',
          a: 'A maioria das assinaturas da App Store renova se você não cancelar pelo menos 24 horas antes do fim do teste, e outros serviços têm regras próprias. Um lembrete 1 a 3 dias antes da data de término dá margem nos dois casos.'
        },
        {
          q: 'Onde vejo quando terminam meus testes da App Store?',
          a: 'No iPhone, abra Ajustes, toque no seu nome e depois em Assinaturas. O Recurred é onde você os reúne com os testes de sites e de outras lojas.'
        },
        {
          q: 'O Recurred me avisa automaticamente?',
          a: 'Sim, depois que você ativa o lembrete de uma assinatura. Você escolhe quantos dias antes e, nos Ajustes, um só horário para todos os lembretes.'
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
        'Cada renovação e conta em um calendário, com o total do mês na sua moeda. Veja os próximos meses, use widgets e sincronize pelo iCloud. Sem login do banco.',
      name: 'Calendário de pagamentos',
      h1: 'Um calendário de pagamentos para cada assinatura e conta',
      intro:
        'O Recurred coloca cada cobrança no dia em que ela cai, com o total do mês, o que ainda vem e o que está em atraso, convertido para a sua moeda. Deslize para a frente e veja quais meses vão pesar.',
      card: 'Cada cobrança no seu dia, com o total do mês e os meses seguintes.',
      alts: [
        'Calendário de pagamentos com o ícone de cada assinatura no dia da cobrança',
        'Widget “Este mês” mostrando quanto do mês já foi pago',
        'Recurred no Mac com o mês e todas as assinaturas em uma só janela'
      ],
      steps: [
        {
          title: 'Adicione o que você paga',
          text: 'Assinaturas, aluguel, contas de consumo, seguro: cada um com preço, ciclo de cobrança e próxima data.'
        },
        {
          title: 'Abra o calendário',
          text: 'Cada dia mostra os ícones do que é cobrado nele, e o topo mostra o total do mês, o que ainda vem e o que está em atraso.'
        },
        {
          title: 'Olhe adiante',
          text: 'Deslize até qualquer mês nos próximos dois anos para ver quando planos anuais e contas se acumulam.'
        }
      ],
      sections: [
        {
          title: 'Veja os meses caros chegando',
          body: [
            'É fácil esquecer os planos anuais até três deles caírem na mesma semana. No calendário, eles ficam nos dias certos, com meses de antecedência, ao lado de cada cobrança mensal.'
          ],
          bullets: [
            'Ciclos de cobrança mensais, anuais, semanais e personalizados',
            'Contas que você paga na mão, com as em atraso destacadas',
            'Valores na moeda de cada assinatura, totais na sua'
          ]
        },
        {
          title: 'O mês num relance, sem abrir o app',
          body: [
            'O widget “Este mês” acompanha quanto já saiu neste mês e quanto o próximo mês deve custar.'
          ]
        },
        {
          title: 'O mesmo calendário em todos os aparelhos',
          body: [
            'No iPad e no Mac, o calendário tem espaço para ficar ao lado da sua lista e dos totais. Tudo fica em sincronia pelo seu próprio iCloud.'
          ]
        }
      ],
      limits:
        'O Recurred não lê seus extratos do banco ou do cartão. O calendário mostra o que você adiciona, então ele é tão completo quanto a sua lista.',
      faq: [
        {
          q: 'Dá para ver todas as renovações das assinaturas em um só calendário?',
          a: 'Sim. Cada assinatura e conta aparece no dia da cobrança, e o topo do mês soma o total, o que ainda vem e o que está em atraso.'
        },
        {
          q: 'O calendário inclui contas como o aluguel?',
          a: 'Sim. Marque uma conta como pagamento manual e ela aparece no calendário como qualquer assinatura, e aparece em atraso quando o dia passa sem pagamento.'
        },
        {
          q: 'Até onde dá para ver no calendário?',
          a: 'Até dois anos para trás ou para a frente, um mês de cada vez.'
        },
        {
          q: 'Ele sincroniza entre iPhone e Mac?',
          a: 'Sim, pelo seu próprio iCloud privado. Não é preciso criar cadastro.'
        }
      ]
    },
    'bill-reminders': {
      metaTitle: 'App para lembrar de pagar contas no iPhone | Recurred',
      metaDescription:
        'Controle aluguel, luz e outras contas junto com as assinaturas. Receba lembretes, veja o que está em atraso e registre o valor pago. Sem login do banco.',
      name: 'Lembrete de contas',
      h1: 'Lembrete de contas que sabe quando você não pagou',
      intro:
        'Nem toda conta cai no débito automático. Marque aluguel, luz ou uma fatura como pagamento manual, e o Recurred avisa antes do vencimento, mostra quando o dia passa sem pagamento e registra quanto você realmente pagou.',
      card: 'Aluguel e contas de consumo ao lado das assinaturas, com as contas em atraso destacadas.',
      alts: [
        'Contas em atraso no Recurred esperando ser marcadas como pagas',
        'Tela inicial do Recurred com as próximas cobranças e todas as assinaturas',
        'Widget “A seguir” listando as próximas cobranças com seus preços'
      ],
      steps: [
        {
          title: 'Adicione a conta',
          text: 'Escolha Aluguel, Luz, Água ou outra conta, ou digite a sua, com o valor habitual e o dia do vencimento.'
        },
        {
          title: 'Marque como pagamento manual',
          text: 'A partir daí, o Recurred espera que você confirme cada pagamento em vez de supor que ele foi feito.'
        },
        {
          title: 'Confirme quanto pagou',
          text: 'Ao marcar como paga, informe o valor real se ele mudou. O Recurred guarda esse valor no histórico de preços da conta.'
        }
      ],
      sections: [
        {
          title: 'Em atraso é um fato, não um palpite',
          body: [
            'Uma conta esquecida não some em silêncio. Cada cobrança sem pagamento fica na lista de atrasadas até você marcá-la como paga, e o Recurred manda um lembrete no dia seguinte ao vencimento.'
          ]
        },
        {
          title: 'Contas que mudam todo mês',
          body: [
            'Luz e água quase nunca custam o mesmo duas vezes. Registre o valor real quando pagar, e seus totais e seu histórico acompanham o que você gastou de fato, não uma estimativa.'
          ],
          bullets: [
            'Uma só lista para assinaturas e contas',
            'Um lembrete antes do vencimento de cada conta, com a antecedência que quiser',
            'Cada valor convertido em um só total na sua moeda'
          ]
        },
        {
          title: 'O que vence, na sua Tela de Início',
          body: [
            'O widget “A seguir” mostra as próximas cobranças e seus valores, contas incluídas, sem abrir o app.'
          ]
        }
      ],
      limits:
        'O Recurred não paga contas nem se conecta ao seu banco ou às contas das concessionárias. Ele avisa e guarda o registro; você paga a conta onde sempre pagou.',
      faq: [
        {
          q: 'Dá para controlar contas que mudam todo mês, como a de luz?',
          a: 'Sim. Ao marcar a conta como paga, informe quanto ela custou de fato. O Recurred salva esse valor naquele mês e mantém seus totais certos.'
        },
        {
          q: 'O que acontece se eu esquecer de pagar uma conta?',
          a: 'Ela fica na lista de atrasadas até você marcá-la como paga, e o Recurred avisa você no dia seguinte ao vencimento.'
        },
        {
          q: 'Preciso conectar meu banco para controlar as contas?',
          a: 'Não. O Recurred nunca se conecta ao seu banco. Você adiciona cada conta uma vez e confirma os pagamentos você mesmo.'
        },
        {
          q: 'Ele pode me lembrar do aluguel?',
          a: 'Sim. Adicione Aluguel com o dia do vencimento, ative o lembrete e escolha com quantos dias de antecedência quer recebê-lo.'
        }
      ]
    },
    'no-bank-login': {
      metaTitle: 'Controle de assinaturas sem login do banco | Recurred',
      metaDescription:
        'Controle suas assinaturas sem conectar o banco e sem cadastro. Seus dados ficam no aparelho e no seu iCloud. Adicione com uma frase, um toque ou um CSV.',
      name: 'Sem login do banco',
      h1: 'Um app de controle de assinaturas que nunca pede seu banco',
      intro:
        'O Recurred não se conecta ao banco e não tem cadastro. Suas assinaturas ficam no seu aparelho e no seu próprio iCloud, e nunca são enviadas para nós. Mesmo assim, adicioná-las leva minutos, não uma noite inteira.',
      card: 'Sem conexão com o banco, sem cadastro, e sua lista nunca sai dos seus aparelhos e do seu iCloud.',
      alts: [
        'Assinaturas que o Recurred preencheu a partir de uma frase que as descreve',
        'Adicionando uma assinatura no Recurred, com serviços populares para escolher',
        'Recurred no iPad com o painel e as assinaturas lado a lado'
      ],
      steps: [
        {
          title: 'Descreva o que você paga',
          text: 'Escreva ou dite com suas palavras, como “Netflix 44,90 por mês, academia 120 todo dia 1”. A Apple Intelligence preenche os detalhes no seu aparelho.'
        },
        {
          title: 'Ou escolha e importe',
          text: 'Escolha entre 1.329 serviços já incluídos, busque qualquer empresa para usar o logo de verdade ou importe um arquivo CSV.'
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
            'Os apps conectados ao banco encontram assinaturas lendo suas transações, o que significa dar a terceiros acesso às suas contas. O Recurred segue o caminho oposto: você informa uma vez o que paga, e nada financeiro sai das suas mãos.',
            'A troca é honesta: o Recurred não consegue descobrir uma assinatura que você esqueceu. Uma olhada rápida em Ajustes, no seu nome e depois em Assinaturas no iPhone, e no extrato do mês passado, resolve a maioria dos casos.'
          ]
        },
        {
          title: 'Onde ficam seus dados',
          body: [
            'Tudo o que você adiciona fica guardado no seu aparelho. Com a Sincronia do iCloud ativada, os dados passam pelo seu próprio iCloud privado entre iPhone, iPad e Mac. Não existe conta do Recurred nem servidor do Recurred guardando a sua lista.'
          ],
          bullets: [
            'Sem anúncios e sem rastreio',
            'Dados de uso anônimos só se você quiser',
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
          q: 'Existe app de controle de assinaturas que não precisa de acesso ao banco?',
          a: 'Sim. O Recurred funciona só com o que você mesmo adiciona, sem conexão com o banco e sem cadastro.'
        },
        {
          q: 'O Recurred encontra minhas assinaturas sozinho?',
          a: 'Não. Sem acesso ao banco, ele não consegue. Descrever as assinaturas em uma frase, escolher na lista já incluída ou importar um CSV deixa tudo rápido.'
        },
        {
          q: 'Onde ficam meus dados, e preciso de cadastro para sincronizar?',
          a: 'No seu aparelho e no seu próprio iCloud privado, se você ativar a sincronia. Não é preciso cadastro, e suas assinaturas nunca são enviadas para nós.'
        },
        {
          q: 'Posso importar minhas assinaturas de uma planilha?',
          a: 'Sim. Importe um CSV com colunas de nome, preço, moeda, ciclo de cobrança, data de início e categoria. O Recurred também oferece um prompt pronto para transformar qualquer lista nesse arquivo com uma ferramenta de IA.'
        }
      ]
    },
    optimizer: {
      metaTitle: 'Quais assinaturas cancelar: o Optimizer do Recurred',
      metaDescription:
        'Registre por uma semana ou alguns meses com que frequência usa cada assinatura. O Optimizer mostra o que cancelar e quanto você economiza por ano.',
      name: 'O Optimizer',
      h1: 'Descubra quais assinaturas cancelar e quanto você economiza',
      intro:
        'Todo mundo diz para cancelar o que você não usa, mas ninguém diz como saber. Com o Optimizer, você registra o uso real por um período, e ele ordena suas assinaturas por uso e mostra a economia anual de cortar o resto.',
      card: 'Registre o uso real por um tempo e veja o que cortar e quanto economiza por ano.',
      alts: [
        'Resumo do Optimizer com a economia anual das assinaturas canceladas',
        'Barras de gastos mensais e o resumo anual no Recurred'
      ],
      steps: [
        {
          title: 'Escolha as assinaturas e um período',
          text: 'Escolha o que analisar e acompanhe por 1 ou 2 semanas, 1, 3 ou 6 meses ou um ano.'
        },
        {
          title: 'Registre os dias em que usa',
          text: 'Toque em Hoje ou nos dias do calendário. Se quiser, há um lembrete diário ou semanal para registrar.'
        },
        {
          title: 'Veja o resultado',
          text: 'Cada serviço é classificado pela frequência com que você o usou. Os pouco ou nunca usados são os que vale a pena cortar.'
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
            'Um mês depois, a maioria das pessoas acha que usa um serviço mais do que usa de fato. Registrar os dias conforme acontecem dá a você um histórico para decidir, e o Optimizer faz a classificação.'
          ],
          bullets: [
            'Uso alto, médio ou baixo, num relance',
            'Assinaturas que você nunca abriu aparecem primeiro',
            'A economia mostrada por ano, na sua moeda'
          ]
        },
        {
          title: 'Veja a diferença no seu total anual',
          body: [
            'Quando você encerra uma assinatura, as barras mensais e os totais anuais na Análise caem junto, então a economia fica visível, não só prometida.'
          ]
        }
      ],
      limits:
        'O Recurred não monitora o uso dos seus apps e não cancela nada por você. Você registra o uso e cancela em cada serviço.',
      faq: [
        {
          q: 'Como saber quais assinaturas eu não estou usando?',
          a: 'Acompanhe-as por um período no Optimizer e registre cada dia em que usá-las. No fim, ele mostra quais você quase não usou.'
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
          a: 'Não. O Recurred nunca observa o que você faz em outros apps. Você toca nos dias em que usou cada serviço.'
        }
      ]
    },
    'multi-currency': {
      metaTitle: 'Controle de assinaturas em várias moedas | Recurred',
      metaDescription:
        'Cada assinatura na própria moeda, um só total na sua. 160 moedas, câmbio sempre atualizado, 24 idiomas. Sem login do banco, funciona em qualquer país.',
      name: 'Qualquer moeda',
      h1: 'Controle assinaturas em qualquer moeda e veja um só total',
      intro:
        'Paga um serviço em dólar, outro em euro e o aluguel em reais? O Recurred mantém cada assinatura na moeda em que você paga e soma tudo na sua.',
      card: 'Cada assinatura na própria moeda, todos os totais na sua.',
      alts: [
        'Gastos mensais, o resumo anual e a divisão por moeda',
        'Tela inicial do Recurred com as próximas cobranças e as assinaturas'
      ],
      steps: [
        {
          title: 'Defina sua moeda base',
          text: 'O Recurred começa com a moeda do seu aparelho. Mude quando quiser nos Ajustes.'
        },
        {
          title: 'Adicione cada assinatura na moeda em que você paga',
          text: 'Escolha a moeda entre 160, para o preço bater exatamente com o seu extrato.'
        },
        {
          title: 'Veja um só total',
          text: 'Os totais do mês e do ano, o calendário e a economia do Optimizer aparecem todos na sua moeda base.'
        }
      ],
      sections: [
        {
          title: 'Câmbio sempre atualizado, mesmo offline',
          body: [
            'O Recurred busca novas taxas de câmbio em um serviço mantido por quem desenvolve o app sempre que as atuais completam um dia. Sem conexão, ele continua usando as últimas taxas que tinha e avisa se ficarem desatualizadas.'
          ],
          bullets: [
            'Uma divisão do que você paga em cada moeda',
            'Funciona do mesmo jeito em qualquer país, sem precisar de banco',
            'O próprio Recurred fala 24 idiomas'
          ]
        },
        {
          title: 'Feito para quem vive entre países',
          body: [
            'Quem mora fora, estuda no exterior ou paga serviços em dois países tem um número honesto em vez de fazer a conversão de cabeça toda vez.'
          ]
        }
      ],
      limits:
        'O Recurred converte valores apenas para exibição e totais. Ele não movimenta dinheiro nem mostra as tarifas que seu banco cobra em pagamentos no exterior.',
      faq: [
        {
          q: 'O total é convertido para a minha moeda?',
          a: 'Sim. Cada total, gráfico e economia aparece na sua moeda base, enquanto cada assinatura mantém a própria moeda.'
        },
        {
          q: 'De onde vêm as taxas de câmbio?',
          a: 'De um serviço de câmbio mantido por quem desenvolve o Recurred. Elas são atualizadas assim que completam um dia, e só as taxas são baixadas: nada sobre você é enviado.'
        },
        {
          q: 'Quantas moedas são compatíveis?',
          a: 'Cento e sessenta, do dólar americano e do euro à grívnia ucraniana e à rupia indiana.'
        },
        {
          q: 'Funciona fora dos Estados Unidos?',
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
        'Os widgets do Recurred mostram o que está para ser cobrado e como o mês está indo, sem abrir o app. “A seguir” vem nos tamanhos pequeno e médio, e “Este mês” no médio.',
      card: 'Suas próximas cobranças e os gastos do mês, direto na Tela de Início.',
      alts: [
        'Widget “A seguir” listando as três próximas cobranças com seus preços',
        'Widget “Este mês” acompanhando quanto já foi pago',
        'Tela inicial do Recurred com as próximas cobranças e as assinaturas'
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
          title: 'Posicione',
          text: 'Toque em Adicionar Widget e arraste para onde quiser. Ele se atualiza sozinho.'
        }
      ],
      sections: [
        {
          title: '“A seguir”: o que é cobrado primeiro',
          body: [
            'O widget pequeno reúne tudo o que vence no próximo dia de cobrança, com o valor. O médio lista os três próximos pagamentos com nomes e preços.'
          ]
        },
        {
          title: '“Este mês”: como o mês está indo',
          body: [
            '“Este mês” mostra quanto dos gastos do mês já saiu e quanto o próximo mês deve custar.'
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
          a: '“A seguir” mostra as cobranças que estão para cair com seus valores. “Este mês” mostra quanto já foi pago no mês e uma previsão para o próximo.'
        },
        {
          q: 'Quais tamanhos estão disponíveis?',
          a: '“A seguir” vem nos tamanhos pequeno e médio, e “Este mês” no médio.'
        },
        {
          q: 'Existem widgets para a Tela Bloqueada?',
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
      h1: 'Um app de controle de assinaturas feito para o iPhone Duo',
      intro:
        'A maioria dos apps só se estica no iPhone Duo. O Recurred tem um layout para cada posição: a tela externa inteira quando ele está fechado, e duas colunas que se encontram bem na dobradiça quando você o abre.',
      card: 'Um layout próprio fechado e aberto, com colunas divididas na dobra.',
      alts: [
        'Recurred em um iPhone Duo aberto com o mês e as próximas cobranças em duas colunas',
        'Recurred em um iPhone Duo fechado, usando a tela externa inteira',
        'Calendário de pagamentos mostrando em que dia cada assinatura é cobrada'
      ],
      steps: [
        {
          title: 'Use fechado',
          text: 'A tela externa recebe o app completo, organizado ao lado da coluna do sistema, com a barra de ferramentas na lateral.'
        },
        {
          title: 'Abra para ver mais',
          text: 'Início, Análise e os detalhes de uma assinatura se dividem em duas colunas que se encontram exatamente na dobra.'
        },
        {
          title: 'Gire como quiser',
          text: 'Na vertical ou na horizontal, da esquerda para a direita ou da direita para a esquerda, cada posição mantém o próprio layout.'
        }
      ],
      sections: [
        {
          title: 'Duas colunas, divididas na dobradiça',
          body: [
            'Aberto, o Recurred coloca o seu mês ao lado do que vence a seguir, e a sua lista ao lado dos detalhes. Nada fica sobre a dobra, então nenhuma das metades fica difícil de ler.'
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
          a: 'Sim. Ele tem layouts dedicados para a tela externa com o aparelho fechado e para a tela interna com ele aberto, inclusive duas colunas divididas na dobra.'
        },
        {
          q: 'O que muda quando eu abro o aparelho?',
          a: 'Início, Análise e os detalhes das assinaturas se espalham em duas colunas, uma de cada lado da dobradiça, para você ver mais coisas ao mesmo tempo.'
        },
        {
          q: 'Meus dados sincronizam entre o iPhone Duo e meus outros aparelhos?',
          a: 'Sim, pelo seu próprio iCloud privado, sem precisar criar cadastro.'
        },
        {
          q: 'Ele é grátis no iPhone Duo?',
          a: 'Sim. É o mesmo download grátis que em qualquer outro iPhone, iPad ou Mac.'
        }
      ]
    },
    'mac-ipad': {
      metaTitle: 'Controle de assinaturas para Mac, iPad e iPhone | Recurred',
      metaDescription:
        'Um app nativo de Mac, além de iPad, iPhone e iPhone Duo, em sincronia pelo seu próprio iCloud. Um só download grátis, sem cadastro e sem conectar o banco.',
      name: 'Mac e iPad',
      h1: 'Um só controle de assinaturas para Mac, iPad e iPhone',
      intro:
        'O Recurred é um app nativo em cada aparelho, não um app de celular esticado para caber. Adicione uma assinatura no iPhone e ela já está no Mac e no iPad, pelo seu próprio iCloud.',
      card: 'Um app nativo no Mac, iPad, iPhone e iPhone Duo, em sincronia pelo iCloud.',
      alts: [
        'Recurred como app nativo de Mac com o mês, as próximas cobranças e todas as assinaturas',
        'Recurred no iPad com o painel e as assinaturas lado a lado',
        'Recurred em um iPhone Duo aberto com duas colunas'
      ],
      steps: [
        {
          title: 'Baixe uma vez',
          text: 'Um só app na App Store vale para iPhone, iPad e Mac, sem custo.'
        },
        {
          title: 'Ative a Sincronia do iCloud',
          text: 'Em cada aparelho, com a mesma Conta Apple. Não é preciso conta no Recurred.'
        },
        {
          title: 'Use o que estiver mais perto',
          text: 'As alterações em um aparelho aparecem nos outros.'
        }
      ],
      sections: [
        {
          title: 'Um app de Mac de verdade',
          body: [
            'No macOS 15 ou posterior, o Recurred roda como app nativo de Mac, em uma janela que você pode redimensionar, com seus totais, o calendário e a lista espalhados pela tela. Os widgets para a mesa vêm junto.'
          ]
        },
        {
          title: 'Espaço para ver mais no iPad',
          body: [
            'No iPad, o painel, as próximas cobranças e as assinaturas ficam lado a lado, e os detalhes de uma assinatura abrem ao lado da lista.'
          ],
          bullets: [
            'iPadOS 18 ou posterior',
            'Funciona em janelas do Split View e do Organizador Visual',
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
          q: 'Existe um app de Mac de verdade?',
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
          q: 'Existe versão para Android ou Windows?',
          a: 'Não. O Recurred é feito só para aparelhos Apple, para ser totalmente nativo em cada um.'
        }
      ]
    }
  }
} satisfies FeaturesCopy
