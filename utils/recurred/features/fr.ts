import type { FeaturesCopy } from './types'

export default {
  hub: {
    metaTitle: 'Fonctionnalités Recurred : suivi d’abonnements et factures',
    metaDescription:
      'Calendrier des prélèvements, rappels d’essai, factures en retard, toutes devises, widgets et Optimizer. iPhone, iPad, Mac, iPhone Duo. Sans accès bancaire.',
    h1: 'Tout ce que fait Recurred, une fonctionnalité à la fois',
    intro:
      'Recurred réunit vos abonnements et vos factures dans une liste privée, vous prévient avant que l’argent ne parte et montre ce qui mérite d’être résilié. Choisissez une fonctionnalité pour voir comment elle fonctionne.',
    faq: [
      {
        q: 'Recurred est-il gratuit ?',
        a: 'Oui. Le téléchargement est gratuit, sans publicité, et aucun abonnement n’est requis pour suivre vos abonnements.'
      },
      {
        q: 'Recurred a-t-il besoin d’accéder à ma banque ?',
        a: 'Non. Vous ajoutez vous-même ce que vous payez, en une phrase, depuis une liste de services populaires ou à partir d’un fichier CSV. Aucune connexion bancaire, aucun compte à créer.'
      },
      {
        q: 'Sur quels appareils fonctionne Recurred ?',
        a: 'iPhone sous iOS 18 ou version ultérieure, iPhone Duo plié ou déplié, iPad sous iPadOS 18 ou version ultérieure, et Mac sous macOS 15 ou version ultérieure. Un seul téléchargement pour tous ces appareils, synchronisés par votre iCloud.'
      },
      {
        q: 'Dans quelles langues Recurred est-il disponible ?',
        a: 'Recurred est traduit en 24 langues et fonctionne avec 160 devises.'
      }
    ]
  },
  ui: {
    features: 'Fonctionnalités',
    howItWorks: 'Comment ça marche',
    limitsTitle: 'Ce que Recurred ne fait pas',
    faqTitle: 'Vos questions, nos réponses.',
    related: 'Fonctionnalités associées',
    allFeatures: 'Voir toutes les fonctionnalités',
    learnMore: 'En savoir plus',
    ctaTitle: 'Essayez-le avec vos propres abonnements.'
  },
  pages: {
    'free-trial-reminders': {
      metaTitle: 'Rappel de fin d’essai gratuit sur iPhone | Recurred',
      metaDescription:
        'Recevez un rappel avant qu’un essai gratuit ne devienne payant et voyez le premier prélèvement dans votre calendrier. Sans compte ni accès bancaire.',
      name: 'Rappels de fin d’essai',
      h1: 'Un rappel avant la fin de l’essai gratuit, pas après le prélèvement',
      intro:
        'Ajoutez un essai gratuit avec sa date de fin, et Recurred vous prévient avant qu’il ne devienne payant. Vous décidez à temps de le garder ou non, et le premier paiement vous attend dans le calendrier dans tous les cas.',
      card: 'Un rappel avant qu’un essai ne devienne payant, aussi tôt que nécessaire.',
      alts: [
        'Ajout d’un abonnement dans Recurred, avec des services populaires au choix',
        'Calendrier des paiements indiquant le jour de prélèvement de chaque abonnement',
        'Widget À venir listant les prochains paiements avec leur prix'
      ],
      steps: [
        {
          title: 'Ajoutez l’essai',
          text: 'Choisissez le service ou saisissez son nom, puis indiquez la date de fin de l’essai et le prix qui suivra.'
        },
        {
          title: 'Choisissez quand être prévenu',
          text: 'Activez son rappel : le jour même, ou 1, 2, 3, 7, 14, 30 ou 90 jours avant.'
        },
        {
          title: 'Décidez à temps',
          text: 'Résiliez auprès du service avant le prélèvement, ou gardez-le et Recurred le suit ensuite comme un abonnement payant.'
        }
      ],
      sections: [
        {
          title: 'Pourquoi une app de rappel vaut mieux qu’une alerte de calendrier',
          body: [
            'Une alerte dans Calendrier ou Rappels n’existe que si vous pensez à la créer, et elle ignore tout du prix. Les essais commencés sur un site web, dans une salle de sport ou dans une autre boutique n’apparaissent jamais dans les réglages de votre iPhone.',
            'Dans Recurred, l’essai côtoie tout ce que vous payez, avec sa date de fin, le prix qui suivra et un rappel à l’heure de votre choix.'
          ],
          bullets: [
            'Chaque essai affiché « L’essai se termine demain » ou « dans 3 jours » pour qu’il saute aux yeux',
            'Le premier paiement après l’essai visible dans le calendrier des paiements',
            'Fonctionne pour les essais de l’App Store comme pour tout autre service'
          ]
        },
        {
          title: 'Le premier prélèvement, déjà dans votre calendrier',
          body: [
            'Un essai qui devient payant commence à être facturé le jour de sa fin. Ce paiement apparaît dans le calendrier des paiements et dans le total du mois, pour que vous le voyiez venir avant qu’il n’arrive.'
          ]
        },
        {
          title: 'Aussi sur votre écran d’accueil',
          body: [
            'Le widget À venir affiche les paiements imminents sans ouvrir l’app, y compris le premier paiement après un essai.'
          ]
        }
      ],
      limits:
        'Recurred ne trouve pas vos essais à votre place et ne les résilie pas. L’app n’a aucun accès à vos comptes : vous ajoutez chaque essai vous-même et le résiliez auprès du service.',
      faq: [
        {
          q: 'Combien de temps avant la fin faut-il résilier un essai gratuit ?',
          a: 'La plupart des abonnements de l’App Store se renouvellent sauf résiliation au moins 24 heures avant la fin de l’essai, et les autres services fixent leurs propres règles. Un rappel 1 à 3 jours avant la date de fin vous laisse de la marge dans tous les cas.'
        },
        {
          q: 'Où voir la date de fin de mes essais de l’App Store ?',
          a: 'Sur iPhone, ouvrez Réglages, touchez votre nom, puis Abonnements. Recurred vous permet de les garder au même endroit que les essais souscrits sur des sites web ou dans d’autres boutiques.'
        },
        {
          q: 'Recurred me prévient-il automatiquement ?',
          a: 'Oui, une fois le rappel d’un abonnement activé. Vous choisissez combien de jours avant, et une seule heure pour tous les rappels dans les réglages de l’app.'
        },
        {
          q: 'Que se passe-t-il dans Recurred à la fin de l’essai ?',
          a: 'Un essai ajouté avec un abonnement devient cet abonnement payant et continue de se renouveler dans votre liste jusqu’à ce que vous y mettiez fin. Un essai seul se termine, tout simplement.'
        }
      ]
    },
    'payment-calendar': {
      metaTitle: 'Calendrier des prélèvements pour iPhone et Mac | Recurred',
      metaDescription:
        'Chaque renouvellement et facture dans un calendrier, avec le total du mois dans votre devise. Mois à venir, widgets, sync iCloud. Sans accès bancaire.',
      name: 'Calendrier des paiements',
      h1: 'Un calendrier des prélèvements pour tous vos abonnements et factures',
      intro:
        'Recurred place chaque paiement au jour où il tombe, avec le total du mois, ce qui reste à venir et ce qui est en retard, converti dans votre devise. Faites défiler pour voir quels mois coûteront cher.',
      card: 'Chaque paiement à sa date, avec le total du mois et les mois à venir.',
      alts: [
        'Calendrier des paiements avec l’icône de chaque abonnement au jour de son prélèvement',
        'Widget Ce mois-ci indiquant la part du mois déjà payée',
        'Recurred sur Mac avec le mois et tous les abonnements dans une seule fenêtre'
      ],
      steps: [
        {
          title: 'Ajoutez ce que vous payez',
          text: 'Abonnements, loyer, énergie, assurance : chacun avec son prix, son cycle de facturation et sa prochaine date.'
        },
        {
          title: 'Ouvrez le calendrier',
          text: 'Chaque jour affiche les icônes de ce qui est prélevé, et l’en-tête indique le total du mois, les montants à venir et ceux en retard.'
        },
        {
          title: 'Voyez plus loin',
          text: 'Faites défiler jusqu’à deux ans à l’avance pour repérer quand les abonnements annuels et les factures s’accumulent.'
        }
      ],
      sections: [
        {
          title: 'Voyez venir les mois les plus chers',
          body: [
            'Les abonnements annuels s’oublient facilement, jusqu’à ce que trois d’entre eux tombent la même semaine. Dans le calendrier, ils sont à leur vraie date, des mois à l’avance, à côté de chaque paiement mensuel.'
          ],
          bullets: [
            'Cycles mensuels, annuels, hebdomadaires et personnalisés',
            'Les factures que vous réglez vous-même, avec les retards signalés',
            'Chaque montant dans la devise de l’abonnement, les totaux dans la vôtre'
          ]
        },
        {
          title: 'Le mois en un coup d’œil, sans ouvrir l’app',
          body: [
            'Le widget Ce mois-ci suit ce qui est déjà sorti ce mois-ci et ce que le mois prochain devrait coûter.'
          ]
        },
        {
          title: 'Le même calendrier sur tous vos appareils',
          body: [
            'Sur iPad et Mac, le calendrier a la place de s’afficher à côté de votre liste et de vos totaux. Tout reste synchronisé par votre propre iCloud.'
          ]
        }
      ],
      limits:
        'Recurred ne lit pas vos relevés bancaires ni ceux de votre carte. Le calendrier affiche ce que vous ajoutez : il n’est donc complet que si votre liste l’est.',
      faq: [
        {
          q: 'Peut-on voir tous les renouvellements d’abonnements dans un seul calendrier ?',
          a: 'Oui. Chaque abonnement et chaque facture apparaît au jour de son prélèvement, et l’en-tête du mois additionne le total, ce qui reste à venir et ce qui est en retard.'
        },
        {
          q: 'Le calendrier inclut-il des factures comme le loyer ?',
          a: 'Oui. Indiquez que vous réglez une facture vous-même et elle apparaît dans le calendrier comme n’importe quel abonnement, signalée en retard si sa date passe sans paiement.'
        },
        {
          q: 'Jusqu’où peut-on voir à l’avance ?',
          a: 'Jusqu’à deux ans dans un sens comme dans l’autre, un mois à la fois.'
        },
        {
          q: 'La synchronisation fonctionne-t-elle entre iPhone et Mac ?',
          a: 'Oui, par votre propre iCloud privé. Aucun compte à créer.'
        }
      ]
    },
    'bill-reminders': {
      metaTitle: 'Rappel de factures et impayés sur iPhone | Recurred',
      metaDescription:
        'Suivez loyer, énergie et autres factures à côté de vos abonnements. Rappels, factures en retard et montant réellement payé. Sans connexion bancaire.',
      name: 'Rappels de factures',
      h1: 'Des rappels de factures qui savent quand vous n’avez pas payé',
      intro:
        'Certaines factures ne sont pas prélevées automatiquement. Indiquez que vous réglez vous-même le loyer, l’électricité ou une facture, et Recurred vous prévient avant l’échéance, vous signale quand la date passe sans paiement et note ce que vous avez réellement payé.',
      card: 'Loyer et énergie à côté de vos abonnements, avec les factures en retard signalées.',
      alts: [
        'Factures en retard dans Recurred, en attente d’être marquées comme payées',
        'Écran d’accueil de Recurred avec les prochains paiements et tous les abonnements',
        'Widget À venir listant les prochains paiements avec leur prix'
      ],
      steps: [
        {
          title: 'Ajoutez la facture',
          text: 'Choisissez Loyer, Électricité, Eau ou une autre facture, ou saisissez la vôtre, avec son montant habituel et sa date d’échéance.'
        },
        {
          title: 'Indiquez que vous la payez vous-même',
          text: 'Recurred attend alors que vous confirmiez chaque paiement au lieu de supposer qu’il a eu lieu.'
        },
        {
          title: 'Confirmez ce que vous avez payé',
          text: 'Quand vous la marquez comme payée, saisissez le montant réel s’il a changé. Recurred le garde dans l’historique des prix de la facture.'
        }
      ],
      sections: [
        {
          title: 'Un retard est un fait, pas une supposition',
          body: [
            'Une facture oubliée ne disparaît pas en silence. Chaque échéance non réglée reste dans la liste des retards jusqu’à ce que vous le marquiez comme payé, et Recurred vous relance le lendemain de l’échéance.'
          ]
        },
        {
          title: 'Des factures qui changent chaque mois',
          body: [
            'L’électricité et l’eau coûtent rarement deux fois la même chose. Notez le montant réel au moment de payer, et vos totaux comme votre historique suivent ce que vous avez vraiment dépensé, pas une estimation.'
          ],
          bullets: [
            'Une seule liste pour les abonnements et les factures',
            'Un rappel avant chaque échéance, aussi tôt que vous le voulez',
            'Tous les montants convertis en un seul total dans votre devise'
          ]
        },
        {
          title: 'Ce qui est dû, sur votre écran d’accueil',
          body: [
            'Le widget À venir affiche les prochains paiements et leur montant, factures comprises, sans ouvrir l’app.'
          ]
        }
      ],
      limits:
        'Recurred ne paie pas vos factures et ne se connecte ni à votre banque ni à vos espaces client chez vos fournisseurs. L’app vous prévient et en garde la trace ; vous payez la facture là où vous le faites d’habitude.',
      faq: [
        {
          q: 'Peut-on suivre des factures qui changent chaque mois, comme l’électricité ?',
          a: 'Oui. Quand vous marquez la facture comme payée, saisissez ce qu’elle a réellement coûté. Recurred enregistre ce montant pour ce mois et garde vos totaux exacts.'
        },
        {
          q: 'Que se passe-t-il si j’oublie une facture ?',
          a: 'Elle reste dans la liste des retards jusqu’à ce que vous la marquiez comme payée, et Recurred vous relance le lendemain de l’échéance.'
        },
        {
          q: 'Faut-il connecter ma banque pour suivre mes factures ?',
          a: 'Non. Recurred ne se connecte jamais à votre banque. Vous ajoutez chaque facture une fois et confirmez vous-même les paiements.'
        },
        {
          q: 'Recurred peut-il me rappeler de payer le loyer ?',
          a: 'Oui. Ajoutez Loyer avec son jour d’échéance, activez le rappel et choisissez combien de jours avant vous voulez être prévenu.'
        }
      ]
    },
    'no-bank-login': {
      metaTitle: 'Suivi d’abonnements sans connexion bancaire | Recurred',
      metaDescription:
        'Suivez vos abonnements sans lien bancaire ni compte. Vos données restent sur votre appareil et dans votre iCloud. Ajout par phrase, d’un geste ou par CSV.',
      name: 'Sans accès bancaire',
      h1: 'Une app de suivi d’abonnements qui ne demande jamais d’accès bancaire',
      intro:
        'Recurred n’a ni connexion bancaire ni compte. Vos abonnements restent sur votre appareil et dans votre propre iCloud, et ne nous sont jamais envoyés. Et les ajouter ne prend que quelques minutes, pas une soirée.',
      card: 'Ni accès bancaire ni compte, et votre liste ne quitte jamais vos appareils et votre iCloud.',
      alts: [
        'Abonnements remplis par Recurred à partir d’une phrase qui les décrit',
        'Ajout d’un abonnement dans Recurred, avec des services populaires au choix',
        'Recurred sur iPad avec le tableau de bord et les abonnements côte à côte'
      ],
      steps: [
        {
          title: 'Décrivez ce que vous payez',
          text: 'Écrivez-le ou dictez-le avec vos mots, par exemple « Netflix 15,49 par mois, salle de sport 40 le 1er ». Apple Intelligence complète les détails sur votre appareil.'
        },
        {
          title: 'Ou choisissez et importez',
          text: 'Choisissez parmi 1 329 services intégrés, cherchez n’importe quelle entreprise pour afficher son vrai logo, ou importez un fichier CSV.'
        },
        {
          title: 'Synchronisez en toute confidentialité',
          text: 'Activez la synchronisation iCloud et votre liste apparaît sur vos autres appareils, par votre propre iCloud privé.'
        }
      ],
      sections: [
        {
          title: 'Ce qu’un accès bancaire vous coûterait',
          body: [
            'Les apps connectées à votre banque repèrent vos abonnements en lisant vos transactions, ce qui revient à donner à un tiers l’accès à vos comptes. Recurred fait l’inverse : vous lui dites ce que vous payez, une fois, et aucune donnée financière ne vous échappe.',
            'La contrepartie, soyons honnêtes : Recurred ne peut pas découvrir un abonnement que vous avez oublié. Un coup d’œil dans Réglages, puis votre nom, puis Abonnements sur votre iPhone, et sur le relevé du mois dernier, suffit à retrouver la plupart d’entre eux.'
          ]
        },
        {
          title: 'Où vivent vos données',
          body: [
            'Tout ce que vous ajoutez est stocké sur votre appareil. Avec la synchronisation iCloud activée, vos données passent par votre propre iCloud privé entre votre iPhone, votre iPad et votre Mac. Il n’existe ni compte Recurred ni serveur Recurred qui conserve votre liste.'
          ],
          bullets: [
            'Ni publicité ni suivi',
            'Données d’usage anonymes, seulement si vous l’acceptez',
            'Chercher un logo sur le Web n’envoie que le nom saisi, et vous pouvez désactiver cette option'
          ]
        },
        {
          title: 'Écrans plus grands, même confidentialité',
          body: [
            'Sur iPad et Mac, vous voyez davantage de votre liste et de vos totaux à la fois, avec le même stockage local et la même synchronisation iCloud.'
          ]
        }
      ],
      limits:
        'Sans accès bancaire, Recurred ne peut pas détecter vos abonnements automatiquement ni remarquer un prélèvement que vous n’avez pas ajouté. C’est vous qui gardez la main sur la liste.',
      faq: [
        {
          q: 'Existe-t-il une app de suivi d’abonnements sans accès bancaire ?',
          a: 'Oui. Recurred fonctionne entièrement à partir de ce que vous ajoutez vous-même, sans connexion bancaire et sans compte.'
        },
        {
          q: 'Recurred trouve-t-il mes abonnements automatiquement ?',
          a: 'Non. Sans accès bancaire, c’est impossible. Les décrire en une phrase, les choisir dans la liste intégrée ou importer un CSV permet de les ajouter rapidement.'
        },
        {
          q: 'Où sont stockées mes données, et faut-il un compte pour synchroniser ?',
          a: 'Sur votre appareil, et dans votre propre iCloud privé si vous activez la synchronisation. Aucun compte n’est nécessaire, et vos abonnements ne nous sont jamais envoyés.'
        },
        {
          q: 'Peut-on importer ses abonnements depuis un tableur ?',
          a: 'Oui. Importez un CSV avec des colonnes pour le nom, le prix, la devise, le cycle de facturation, la date de début et la catégorie. Recurred peut aussi vous fournir un prompt tout prêt pour transformer n’importe quelle liste en ce fichier avec un outil d’IA.'
        }
      ]
    },
    optimizer: {
      metaTitle: 'Quels abonnements résilier ? L’Optimizer de Recurred',
      metaDescription:
        'Notez l’usage de chaque abonnement une semaine ou quelques mois. L’Optimizer montre quoi résilier et combien vous économiseriez par an. Sans lien bancaire.',
      name: 'L’Optimizer',
      h1: 'Sachez quels abonnements résilier, et combien vous économisez',
      intro:
        'Tout le monde conseille de résilier ce qui ne sert pas, mais personne ne dit comment le savoir. L’Optimizer vous fait noter votre usage réel sur une période donnée, classe ensuite vos abonnements selon cet usage et montre l’économie annuelle si vous coupez le reste.',
      card: 'Notez votre usage réel quelque temps, puis voyez quoi couper et l’économie sur un an.',
      alts: [
        'Résumé de l’Optimizer avec l’économie annuelle réalisée sur les abonnements résiliés',
        'Barres des dépenses mensuelles et bilan annuel dans Recurred'
      ],
      steps: [
        {
          title: 'Choisissez les abonnements et une période',
          text: 'Sélectionnez ce que vous voulez passer en revue et suivez-le pendant 1 ou 2 semaines, 1, 3 ou 6 mois, ou 1 an.'
        },
        {
          title: 'Notez les jours où vous les utilisez',
          text: 'Touchez Aujourd’hui, ou touchez des jours dans le calendrier. Un rappel quotidien ou hebdomadaire pour noter votre usage est disponible si vous le souhaitez.'
        },
        {
          title: 'Découvrez le verdict',
          text: 'Chaque service est classé selon la fréquence à laquelle vous l’avez utilisé. Ceux à peine utilisés ou jamais utilisés sont ceux à couper.'
        },
        {
          title: 'Coupez et gardez le rapport',
          text: 'Indiquez ce que vous résiliez pour voir l’économie annuelle, et conservez le rapport pour vous y référer plus tard.'
        }
      ],
      sections: [
        {
          title: 'Fondé sur ce que vous faites, pas sur vos souvenirs',
          body: [
            'Un mois plus tard, la plupart des gens pensent utiliser un service plus qu’ils ne le font. Noter les jours au fil de l’eau vous donne une trace concrète pour décider, et l’Optimizer se charge du tri.'
          ],
          bullets: [
            'Très utilisé, assez utilisé ou peu utilisé, en un coup d’œil',
            'Les abonnements jamais ouverts signalés en premier',
            'L’économie affichée sur un an, dans votre devise'
          ]
        },
        {
          title: 'La différence, visible dans votre total annuel',
          body: [
            'Dès que vous mettez fin à un abonnement, vos barres mensuelles et vos totaux annuels dans Statistiques baissent d’autant : l’économie se voit, elle n’est pas seulement promise.'
          ]
        }
      ],
      limits:
        'Recurred ne surveille pas votre utilisation des apps et ne résilie rien à votre place. Vous notez votre usage vous-même et résiliez auprès de chaque service.',
      faq: [
        {
          q: 'Comment savoir quels abonnements je n’utilise pas ?',
          a: 'Suivez-les sur une période donnée dans l’Optimizer et notez chaque jour où vous les utilisez. À la fin, il vous montre ceux que vous avez à peine utilisés.'
        },
        {
          q: 'Recurred peut-il résilier mes abonnements à ma place ?',
          a: 'Non. L’app montre quoi résilier et ce que vous économiseriez ; vous résiliez auprès du service lui-même, puis vous indiquez dans Recurred que l’abonnement est terminé.'
        },
        {
          q: 'Combien de temps suivre avant de décider ?',
          a: 'Un mois suffit pour la plupart des abonnements de streaming et d’apps. Pour une salle de sport ou un abonnement annuel, trois mois donnent une image plus juste.'
        },
        {
          q: 'L’Optimizer suit-il automatiquement l’utilisation de mon téléphone ?',
          a: 'Non. Recurred ne regarde jamais ce que vous faites dans d’autres apps. Vous touchez vous-même les jours où vous avez utilisé chaque service.'
        }
      ]
    },
    'multi-currency': {
      metaTitle: 'Suivi d’abonnements multidevise sur iPhone | Recurred',
      metaDescription:
        'Chaque abonnement dans sa devise, un seul total dans la vôtre. 160 devises, taux tenus à jour, 24 langues. Sans connexion bancaire, dans tous les pays.',
      name: 'Toutes les devises',
      h1: 'Suivez vos abonnements dans toutes les devises, en un seul total',
      intro:
        'Un service payé en dollars, un autre en livres et votre loyer en euros ? Recurred garde chaque abonnement dans la devise où vous le payez et additionne le tout dans la vôtre.',
      card: 'Chaque abonnement dans sa devise, tous les totaux dans la vôtre.',
      alts: [
        'Dépenses mensuelles, bilan annuel et répartition par devise',
        'Écran d’accueil de Recurred avec les prochains paiements et les abonnements'
      ],
      steps: [
        {
          title: 'Définissez votre devise de base',
          text: 'Recurred démarre avec la devise de votre appareil. Vous pouvez la changer à tout moment dans les réglages de l’app.'
        },
        {
          title: 'Ajoutez chaque abonnement tel que vous le payez',
          text: 'Choisissez sa devise parmi 160, pour que le prix corresponde exactement à votre relevé.'
        },
        {
          title: 'Lisez un seul total',
          text: 'Les totaux du mois et de l’année, le calendrier et les économies de l’Optimizer s’affichent tous dans votre devise de base.'
        }
      ],
      sections: [
        {
          title: 'Des taux à jour, même hors ligne',
          body: [
            'Recurred actualise les taux de change via son propre service dès qu’ils datent de plus d’un jour. Sans connexion, l’app continue d’utiliser les derniers taux reçus et vous prévient s’ils deviennent trop anciens.'
          ],
          bullets: [
            'Le détail de ce que vous payez dans chaque devise',
            'Fonctionne de la même façon dans tous les pays, sans accès bancaire',
            'Recurred parle lui-même 24 langues'
          ]
        },
        {
          title: 'Pensé pour ceux qui vivent entre deux pays',
          body: [
            'Expatriés, étudiants à l’étranger et tous ceux qui paient des services dans deux pays obtiennent un chiffre juste, sans conversion de tête à chaque fois.'
          ]
        }
      ],
      limits:
        'Recurred convertit uniquement pour l’affichage et les totaux. L’app ne déplace pas d’argent et n’affiche pas les frais que votre banque ajoute aux paiements à l’étranger.',
      faq: [
        {
          q: 'Le total est-il converti dans ma devise ?',
          a: 'Oui. Chaque total, graphique et économie s’affiche dans votre devise de base, tandis que chaque abonnement garde la sienne.'
        },
        {
          q: 'D’où viennent les taux de change ?',
          a: 'D’un service de taux propre à Recurred. Ils sont actualisés dès qu’ils datent de plus d’un jour, et seuls les taux sont récupérés : rien vous concernant n’est envoyé.'
        },
        {
          q: 'Combien de devises sont prises en charge ?',
          a: 'Cent soixante, du dollar américain et de l’euro à la hryvnia ukrainienne et à la roupie indienne.'
        },
        {
          q: 'Fonctionne-t-il dans tous les pays ?',
          a: 'Oui. Comme il ne nécessite aucune connexion bancaire, il fonctionne de la même façon dans tous les pays, en 24 langues.'
        }
      ]
    },
    widgets: {
      metaTitle: 'Widgets d’abonnements pour iPhone : À venir et Ce mois-ci',
      metaDescription:
        'Prochains paiements et dépenses du mois sur l’écran d’accueil. Ce qu’affichent les widgets À venir et Ce mois-ci, leurs tailles, comment les ajouter.',
      name: 'Widgets',
      h1: 'Des widgets d’abonnements pour votre écran d’accueil',
      intro:
        'Les widgets de Recurred montrent ce qui va être prélevé et où en est le mois, sans ouvrir l’app. À venir existe en petit et moyen format, Ce mois-ci en moyen format.',
      card: 'Vos prochains paiements et les dépenses du mois, directement sur l’écran d’accueil.',
      alts: [
        'Widget À venir affichant les trois prochains paiements avec leur prix',
        'Widget Ce mois-ci indiquant le montant déjà payé',
        'Écran d’accueil de Recurred avec les prochains paiements et les abonnements'
      ],
      steps: [
        {
          title: 'Maintenez le doigt sur l’écran d’accueil',
          text: 'Attendez que les apps se mettent à trembler, puis touchez Modifier et Ajouter un widget.'
        },
        {
          title: 'Recherchez Recurred',
          text: 'Choisissez À venir ou Ce mois-ci et balayez jusqu’à la taille voulue.'
        },
        {
          title: 'Placez-le',
          text: 'Touchez Ajouter un widget et faites-le glisser où vous voulez. Il se met à jour tout seul.'
        }
      ],
      sections: [
        {
          title: 'À venir : ce qui sera prélevé en premier',
          body: [
            'Le petit widget regroupe tout ce qui est dû au prochain jour de prélèvement, avec le montant. Le widget moyen liste les trois prochains paiements avec leur nom et leur prix.'
          ]
        },
        {
          title: 'Ce mois-ci : où en est le mois',
          body: [
            'Ce mois-ci montre la part des dépenses du mois déjà débitée et ce que le mois prochain devrait coûter.'
          ],
          bullets: [
            'Écrans d’accueil clairs, sombres et teintés',
            'Montants dans votre devise de base',
            'Aussi sur iPad et sur le bureau du Mac'
          ]
        }
      ],
      limits:
        'Il n’existe pas encore de widgets pour l’écran verrouillé, et les widgets servent à consulter, pas à modifier : les changements se font dans l’app.',
      faq: [
        {
          q: 'Qu’affichent les widgets de Recurred ?',
          a: 'À venir affiche les paiements imminents avec leur montant. Ce mois-ci indique ce qui a été payé ce mois-ci et une prévision pour le mois prochain.'
        },
        {
          q: 'Quelles tailles sont disponibles ?',
          a: 'À venir existe en petit et moyen format, Ce mois-ci en moyen format.'
        },
        {
          q: 'Y a-t-il des widgets pour l’écran verrouillé ?',
          a: 'Pas encore. Les deux widgets sont faits pour l’écran d’accueil sur iPhone et iPad, et pour le bureau sur Mac.'
        },
        {
          q: 'Les widgets sont-ils gratuits ?',
          a: 'Oui, ils sont inclus dans le téléchargement gratuit.'
        }
      ]
    },
    'iphone-duo': {
      metaTitle: 'Suivi d’abonnements pour iPhone Duo | Recurred',
      metaDescription:
        'Recurred a ses propres dispositions pour iPhone Duo, plié et déplié : tout l’écran extérieur, et deux colonnes séparées au pli. Gratuit sur l’App Store.',
      name: 'iPhone Duo',
      h1: 'Une app de suivi d’abonnements pensée pour iPhone Duo',
      intro:
        'La plupart des apps se contentent de s’étirer sur iPhone Duo. Recurred a une disposition pour chaque position : tout l’écran extérieur une fois plié, et deux colonnes qui se rejoignent pile à la charnière quand vous le dépliez.',
      card: 'Une disposition dédiée, plié comme déplié, avec des colonnes séparées au pli.',
      alts: [
        'Recurred sur un iPhone Duo déplié avec le mois et les prochains paiements sur deux colonnes',
        'Recurred sur un iPhone Duo plié, sur tout l’écran extérieur',
        'Calendrier des paiements indiquant le jour de prélèvement de chaque abonnement'
      ],
      steps: [
        {
          title: 'Utilisez-le plié',
          text: 'L’écran extérieur affiche l’app complète, disposée à côté de la colonne du système, avec la barre d’outils sur le côté.'
        },
        {
          title: 'Dépliez pour en voir plus',
          text: 'Accueil, Statistiques et le détail d’un abonnement se répartissent sur deux colonnes qui se rejoignent exactement au pli.'
        },
        {
          title: 'Tournez-le dans tous les sens',
          text: 'Portrait ou paysage, de gauche à droite ou de droite à gauche, chaque position garde sa propre disposition.'
        }
      ],
      sections: [
        {
          title: 'Deux colonnes, séparées à la charnière',
          body: [
            'Déplié, Recurred place votre mois à côté de ce qui arrive bientôt, et votre liste à côté de ses détails. Rien ne chevauche le pli : aucune des deux moitiés n’est pénible à lire.'
          ]
        },
        {
          title: 'Plié, sans place perdue',
          body: [
            'L’écran extérieur est étroit et haut, avec la colonne du système sur un côté. Recurred s’organise autour, pour que boutons et montants restent à l’écart de l’horloge et de la caméra.'
          ]
        },
        {
          title: 'La même liste sur tous vos appareils',
          body: [
            'Tout ce que vous ajoutez sur iPhone Duo se retrouve aussi sur votre iPad et votre Mac, par votre propre iCloud.'
          ]
        }
      ],
      limits:
        'Les dispositions pour iPhone Duo nécessitent la version d’iOS livrée avec iPhone Duo. Sur les autres iPhone, Recurred utilise sa disposition iPhone habituelle.',
      faq: [
        {
          q: 'Recurred est-il optimisé pour iPhone Duo ?',
          a: 'Oui. L’app a des dispositions dédiées à l’écran extérieur plié et à l’écran intérieur déplié, avec notamment deux colonnes séparées au pli.'
        },
        {
          q: 'Qu’est-ce qui change quand je le déplie ?',
          a: 'Accueil, Statistiques et le détail des abonnements s’étalent sur deux colonnes, une de chaque côté de la charnière, pour en voir plus à la fois.'
        },
        {
          q: 'Mes données se synchronisent-elles entre iPhone Duo et mes autres appareils ?',
          a: 'Oui, par votre propre iCloud privé, sans compte à créer.'
        },
        {
          q: 'Est-il gratuit sur iPhone Duo ?',
          a: 'Oui. C’est le même téléchargement gratuit que sur tous les autres iPhone, iPad et Mac.'
        }
      ]
    },
    'mac-ipad': {
      metaTitle: 'Suivi d’abonnements sur Mac, iPad et iPhone | Recurred',
      metaDescription:
        'Une vraie app Mac, plus iPad, iPhone et iPhone Duo, synchronisés par votre iCloud. Un seul téléchargement gratuit, sans compte ni banque à connecter.',
      name: 'Mac et iPad',
      h1: 'Une seule app de suivi d’abonnements pour Mac, iPad et iPhone',
      intro:
        'Recurred est une app native sur chaque appareil, pas une app iPhone étirée pour remplir l’écran. Ajoutez un abonnement sur votre iPhone et il est déjà sur votre Mac et votre iPad, par votre propre iCloud.',
      card: 'Une app native sur Mac, iPad, iPhone et iPhone Duo, synchronisée par iCloud.',
      alts: [
        'Recurred en app Mac native avec le mois, les prochains paiements et tous les abonnements',
        'Recurred sur iPad avec le tableau de bord et les abonnements côte à côte',
        'Recurred sur un iPhone Duo déplié, sur deux colonnes'
      ],
      steps: [
        {
          title: 'Téléchargez une seule fois',
          text: 'Une seule fiche App Store pour iPhone, iPad et Mac, gratuitement.'
        },
        {
          title: 'Activez la synchronisation iCloud',
          text: 'Sur chaque appareil, connecté au même compte Apple. Aucun compte Recurred nécessaire.'
        },
        {
          title: 'Utilisez celui qui est à portée de main',
          text: 'Les modifications faites sur un appareil apparaissent sur les autres.'
        }
      ],
      sections: [
        {
          title: 'Une vraie app Mac',
          body: [
            'Sous macOS 15 ou version ultérieure, Recurred fonctionne comme une app Mac native dans une fenêtre redimensionnable, avec vos totaux, votre calendrier et votre liste répartis sur l’écran. Les widgets de bureau sont inclus.'
          ]
        },
        {
          title: 'Plus de place sur iPad',
          body: [
            'Sur iPad, le tableau de bord, les prochains paiements et les abonnements sont côte à côte, et le détail d’un abonnement s’ouvre à côté de la liste.'
          ],
          bullets: [
            'iPadOS 18 ou version ultérieure',
            'Fonctionne en Split View et dans les fenêtres de Stage Manager',
            'Même liste et mêmes réglages grâce à iCloud'
          ]
        },
        {
          title: 'Et sur iPhone Duo',
          body: [
            'Plié ou déplié, iPhone Duo a ses propres dispositions, avec deux colonnes séparées au pli.'
          ]
        }
      ],
      limits:
        'La synchronisation nécessite iCloud sur chaque appareil, avec le même compte Apple. Il n’existe pas de version Android, Windows ou web.',
      faq: [
        {
          q: 'Existe-t-il une vraie app Mac ?',
          a: 'Oui. Recurred est une app Mac native pour macOS 15 ou version ultérieure, pas une app iPad qui tourne sur Mac.'
        },
        {
          q: 'La synchronisation iCloud fonctionne-t-elle entre iPhone, iPad et Mac ?',
          a: 'Oui. Activez la synchronisation sur chaque appareil avec le même compte Apple, et votre liste reste à jour par votre iCloud privé.'
        },
        {
          q: 'Faut-il l’acheter à nouveau pour chaque appareil ?',
          a: 'Non. C’est un seul téléchargement gratuit sur l’App Store pour iPhone, iPad et Mac.'
        },
        {
          q: 'Existe-t-il une version Android ou Windows ?',
          a: 'Non. Recurred est conçu uniquement pour les appareils Apple, afin d’être entièrement natif sur chacun.'
        }
      ]
    }
  }
} satisfies FeaturesCopy
