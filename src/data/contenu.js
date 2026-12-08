// Tout le texte du site, en un seul endroit, pour le relire et le corriger facilement.
// Règles de contenu public : jamais « breveté » seul (la demande est déposée, le brevet n'est pas délivré) :
// écrire « demande de brevet déposée » ou « brevet en cours »,
// pas de « vérifiée par un tiers » tant qu'aucun vérificateur indépendant n'est engagé (l'ADEME publie
// la Base Empreinte, elle ne vérifie pas les réductions des entreprises), jamais « certifiée », aucun chiffre de marché inventé,
// aucun détail de l'algorithme ni des revendications.

// Adresse qui reçoit les demandes du formulaire (choisie par adam le 08/12/2026).
export const CONTACT_EMAIL = 'contact@izval.com'

export const NAV = [
  { id: 'exclusivite', label: 'Le procédé' },
  { id: 'simulateur', label: 'Tarifs et économies' },
  { id: 'secteurs', label: 'Secteurs' },
  { id: 'faq', label: 'Questions fréquentes' },
]

export const HERO = {
  badge: 'Demande de brevet déposée • Dès 29 € HT par mois',
  titre: ['Prouvez votre réduction carbone', 'chaque mois. Sans rien saisir.', 'Dès 29 € par mois.'],
  sousTitre:
    'IZVAL se branche sur votre caisse, vos factures et vos compteurs, mesure votre empreinte réelle et récompense vos clients quand elle baisse.',
  entrees: ['Industrie', 'Transport', 'Numérique', 'Bâtiment'],
  sorties: ['Mesurée à la source', 'Comparée à sa référence', 'Calculée selon l’ADEME'],
  preuves: [
    { titre: 'Brevet en cours', texte: "Demande de brevet déposée à l'INPI en octobre 2026" },
    { titre: 'Zéro saisie', texte: 'La donnée arrive seule, depuis les outils déjà en place' },
    { titre: 'Méthode ADEME', texte: 'Calcul avec la Base Empreinte de l’ADEME, preuve chaque mois' },
  ],
}

export const EXCLUSIVITE = {
  eyebrow: "L'Exclusivité",
  titre: 'Un procédé exclusif, sous demande de brevet, qui passe de l’estimation à la preuve.',
  texte:
    "La plupart des outils carbone calculent à partir de moyennes et de déclarations. IZVAL part de la donnée réelle de chaque activité et ne compte que la réduction démontrée. Ce procédé fait l'objet d'une demande de brevet déposée à l'INPI en octobre 2026.",
  etapes: [
    {
      n: '01',
      titre: 'Captée à la source',
      texte:
        'Compteurs d’énergie, caisses enregistreuses, factures électroniques, télématique, balances connectées : la donnée est lue directement dans les systèmes existants, sans ressaisie.',
    },
    {
      n: '02',
      titre: 'Comparée à sa propre référence',
      texte:
        'Chaque site est comparé à sa propre histoire, scellée avant la première mesure, et non à une moyenne nationale. Seul l’écart réel compte.',
    },
    {
      n: '03',
      titre: 'Calculée selon la méthode ADEME',
      texte:
        'Les émissions sont calculées avec les facteurs de la Base Empreinte de l’ADEME, la base publique de référence en France : un calcul transparent et reproductible. Les incertitudes sont décomptées, jamais ajoutées.',
    },
    {
      n: '04',
      titre: 'Transformée en valeur',
      texte:
        'La réduction prouvée devient une valeur concrète : un pilotage fiable pour l’entreprise, une récompense pour ses clients, une preuve pour ses partenaires.',
    },
  ],
  confidentiel:
    "Le détail du procédé reste confidentiel jusqu'à la publication de la demande. Le dossier brevet est présenté sur rendez-vous, sous accord de confidentialité.",
}

export const MANIFESTE = {
  eyebrow: "L'Ère Décarbonée",
  titre: 'Pourquoi la mesure carbone passe de l’estimation à la preuve',
  intro:
    "Pendant des décennies, le carbone s'est estimé : une moyenne par secteur, un tableur une fois par an, un chiffre que personne ne pouvait vérifier. Cette époque se termine.",
  temps: [
    { label: 'Hier', titre: 'Estimer', texte: 'Des facteurs moyens appliqués à des volumes approximatifs. Un bilan annuel, déjà ancien le jour de sa publication.' },
    { label: "Aujourd'hui", titre: 'Déclarer', texte: 'La directive européenne CSRD, les donneurs d’ordre et les financeurs demandent des données traçables, site par site.' },
    { label: 'Demain', titre: 'Prouver', texte: 'Seule compte la réduction mesurée, vérifiée et datée. Celui qui la prouve en premier en tire la valeur.' },
  ],
  citation:
    'La question n’est plus « combien émettez-vous en moyenne ? », mais « que pouvez-vous prouver, ce mois-ci, sur ce site ? ».',
  conclusion:
    "IZVAL est conçu pour ce moment : une infrastructure qui rend la preuve automatique, pour que la décarbonation devienne un gain partagé entre l'entreprise, ses clients et son territoire.",
}

export const SECTEURS = [
  {
    id: 'industrie',
    nom: 'Industrie & Production',
    icone: 'Factory',
    accroche: 'Chaque ligne, chaque site, chaque mois.',
    probleme:
      'Les émissions sont reconstituées après coup à partir de factures consolidées et de facteurs moyens. Impossible de savoir quelle ligne, quel atelier ou quel réglage a réellement fait baisser l’empreinte.',
    capte: [
      'Énergie par site et par ligne, depuis les compteurs',
      'Achats de matières, depuis les factures électroniques',
      'Rebuts et déchets, depuis les pesées',
      'Volumes produits, depuis les systèmes de production',
    ],
    gain: 'Une empreinte par unité produite, suivie chaque mois, et des réductions démontrées atelier par atelier.',
  },
  {
    id: 'transport',
    nom: 'Transport, Logistique & Mobilité',
    icone: 'Truck',
    accroche: 'Du dernier kilomètre au fret longue distance.',
    probleme:
      'Le carburant se lit sur des relevés épars, les kilomètres à vide restent invisibles et la recharge électrique échappe souvent au suivi. Le transport de marchandises et les déplacements professionnels sont estimés, rarement mesurés.',
    capte: [
      'Carburant et recharge, depuis les cartes et les bornes',
      'Kilomètres et charge transportée, depuis la télématique',
      'Taux de remplissage et trajets à vide',
      'Énergie des entrepôts et des plateformes',
    ],
    gain: 'Une empreinte par tonne-kilomètre ou par livraison, et la preuve chiffrée de chaque optimisation de flotte ou de tournée.',
  },
  {
    id: 'numerique',
    nom: 'Numérique & IA',
    icone: 'Cpu',
    accroche: 'Rendre visible ce que le cloud cache.',
    probleme:
      'Les usages de calcul et d’intelligence artificielle progressent vite, mais leur consommation reste noyée dans des factures cloud globales. Personne ne sait ce que coûte en carbone un service ou un modèle.',
    capte: [
      'Énergie des serveurs et des salles informatiques',
      'Consommation cloud, depuis les relevés des fournisseurs',
      'Temps de calcul par service ou par modèle',
      'Parc d’équipements et durée de vie',
    ],
    gain: 'Une empreinte par service numérique, et la preuve des gains obtenus en optimisant le code, l’hébergement ou les modèles.',
  },
  {
    id: 'batiment',
    nom: 'Bâtiment & Immobilier',
    icone: 'Building2',
    accroche: 'Le patrimoine, mesuré en continu.',
    probleme:
      'Un diagnostic ponctuel tous les dix ans, des compteurs rarement relevés, des travaux dont on ne mesure jamais l’effet réel. La performance d’un bâtiment reste une promesse.',
    capte: [
      'Électricité, gaz et chaleur, depuis les compteurs communicants (avec accord)',
      'Eau, depuis les relevés',
      'Occupation et usages des surfaces',
      'Travaux réalisés, depuis les factures',
    ],
    gain: 'Une empreinte par mètre carré occupé, et l’effet réel de chaque rénovation démontré mois après mois.',
  },
  {
    id: 'agro',
    nom: 'Agriculture & Agroalimentaire',
    icone: 'Wheat',
    accroche: 'De la parcelle à la transformation.',
    probleme:
      'Les intrants, l’énergie des machines et les pertes sont suivis dans des outils séparés. Les efforts des exploitations et des transformateurs restent difficiles à démontrer à leurs clients.',
    capte: [
      'Intrants, depuis les factures d’achat',
      'Carburant et énergie des machines et des bâtiments',
      'Pertes et coproduits, depuis les pesées',
      'Volumes livrés et transformés',
    ],
    gain: 'Une empreinte par tonne produite, et des réductions prouvées que l’on peut présenter à ses acheteurs.',
  },
  {
    id: 'restauration',
    nom: 'Restauration & Hôtellerie',
    icone: 'UtensilsCrossed',
    premier: true,
    accroche: 'Premier terrain : les cafés, hôtels et restaurants parisiens.',
    probleme:
      'Les établissements n’ont ni le temps ni les outils pour mesurer leur empreinte. Leurs efforts quotidiens, du tri des biodéchets à la sobriété énergétique, ne sont ni vus ni récompensés.',
    capte: [
      'Couverts et nuitées, depuis la caisse et le logiciel de réservation',
      'Achats, depuis les factures électroniques',
      'Énergie et eau, depuis les compteurs',
      'Biodéchets, depuis une balance connectée en temps réel',
    ],
    gain: 'Une empreinte par client servi, une réduction prouvée chaque mois, et des clients récompensés qui reviennent dans tout le réseau IZVAL.',
  },
  {
    id: 'luxe',
    nom: 'Luxe & Retail',
    icone: 'Gem',
    accroche: 'L’exigence de la preuve, jusqu’en boutique.',
    probleme:
      'Les clients exigent des engagements tangibles. Les boutiques, entrepôts et vitrines consomment, mais leurs progrès se racontent sans se démontrer.',
    capte: [
      'Énergie des boutiques, vitrines et réserves, depuis les compteurs',
      'Ventes, depuis les caisses',
      'Emballages et flux logistiques, depuis les factures',
      'Retours et invendus, depuis les systèmes de stock',
    ],
    gain: 'Une empreinte par vente, des engagements démontrés boutique par boutique, et des clients récompensés de leur fidélité.',
  },
  {
    id: 'commerce',
    nom: 'Commerce & Services',
    icone: 'Store',
    accroche: 'Le commerce de proximité et les services du quotidien.',
    probleme:
      'Commerces de quartier, agences, cabinets, salles de sport : des milliers de petits sites dont l’empreinte n’est jamais mesurée, faute de temps et d’outils adaptés.',
    capte: [
      'Tickets et prestations, depuis la caisse',
      'Achats, depuis les factures électroniques',
      'Énergie et eau, depuis les compteurs',
      'Déchets, depuis les pesées ou les bons de collecte',
    ],
    gain: 'Une mesure clé en main, sans saisie, et une réduction prouvée qui devient un argument auprès des clients du quartier.',
  },
]

export const SECURITE = {
  eyebrow: 'Confiance',
  titre: 'Une preuve n’a de valeur que si elle est inattaquable.',
  points: [
    { icone: 'Lock', titre: 'Données chiffrées', texte: 'Chiffrées en transit et au repos, accessibles au strict nécessaire.' },
    { icone: 'Fingerprint', titre: 'Référence scellée', texte: 'La référence de chaque site est horodatée avant la première mesure : impossible de la retoucher après coup.' },
    { icone: 'UserCheck', titre: 'Consentement explicite', texte: 'Les données de compteurs et de paiement ne sont lues qu’avec l’accord de leur titulaire, conformément au RGPD.' },
    { icone: 'ScanSearch', titre: 'Méthode publique', texte: 'Facteurs d’émission de la Base Empreinte de l’ADEME : chaque chiffre est traçable jusqu’à sa source et recalculable.' },
  ],
}

export const PROFILS = [
  {
    id: 'groupes',
    nom: 'Grands Groupes & Industriels',
    court: 'Grand Groupe',
    icone: 'Landmark',
    titre: 'Une donnée carbone traçable, de chaque site au rapport de durabilité.',
    points: [
      { titre: 'Collecte automatisée pour la CSRD', texte: 'Conçu pour alimenter le reporting de durabilité avec une donnée traçable jusqu’à sa source, sans campagne de collecte manuelle.' },
      { titre: 'Pilotage multi-sites', texte: 'Chaque site comparé à sa propre référence : vous voyez où la réduction est réelle, et où elle ne l’est pas encore.' },
      { titre: 'Avantage concurrentiel', texte: 'Une réduction mesurée, traçable jusqu’à sa source et calculée selon la méthode ADEME, à présenter à vos clients, vos donneurs d’ordre et vos financeurs.' },
    ],
    cta: 'Demander une démonstration privée',
  },
  {
    id: 'pme',
    nom: 'PME & Acteurs Locaux',
    court: 'PME',
    icone: 'Store',
    titre: 'Clé en main. Aucune saisie. Une valeur qui reste sur le territoire.',
    points: [
      { titre: 'Simplicité clé en main', texte: 'Raccordement à vos outils existants (caisse, factures, compteurs) et tableau de bord prêt à l’emploi.' },
      { titre: 'Zéro saisie', texte: 'La donnée arrive seule. Vous gardez votre temps pour votre métier.' },
      { titre: 'Valeur locale', texte: 'Vos clients sont récompensés dans tout le réseau IZVAL, à commencer par les établissements de votre ville : ce que vous réduisez vous ramène du monde.' },
    ],
    cta: 'Rejoindre le réseau IZVAL',
  },
  {
    id: 'tech',
    nom: 'Partenaires Tech & Intégrateurs',
    court: 'Partenaire Tech',
    icone: 'Plug',
    titre: 'La brique de preuve carbone, sous demande de brevet, à intégrer dans vos solutions.',
    points: [
      { titre: 'API d’intégration', texte: 'Une interface pensée pour se brancher sur les caisses, ERP, plateformes énergie et outils métiers que vos clients utilisent déjà.' },
      { titre: 'Une brique sous licence', texte: 'Ajoutez la preuve de réduction à votre offre sans réinventer la méthode, dans le cadre d’une licence.' },
      { titre: 'Sécurité dès la conception', texte: 'Données chiffrées, accès au strict nécessaire, consentement explicite pour les données de compteurs.' },
    ],
    cta: 'Devenir partenaire intégrateur',
  },
  {
    id: 'investisseurs',
    nom: 'Investisseurs & Fonds CleanTech',
    court: 'Investisseur',
    icone: 'TrendingUp',
    titre: 'Un actif de propriété intellectuelle au cœur d’une transition portée par la réglementation.',
    points: [
      { titre: 'Un besoin qui s’impose', texte: 'Les obligations de reporting et les attentes des clients poussent toutes les entreprises vers une donnée carbone vérifiable.' },
      { titre: 'Une avance protégée', texte: 'Une demande de brevet, déposée à l’INPI en octobre 2026, porte sur le procédé au cœur du modèle.' },
      { titre: 'Un modèle extensible', texte: 'Une même infrastructure, déployée d’abord à Paris dans la restauration, conçue pour s’étendre secteur par secteur.' },
    ],
    cta: 'Recevoir la présentation sous NDA',
  },
]

export const COMPARATIF = {
  eyebrow: 'Le Nouveau Standard',
  titre: 'Bilan carbone classique ou mesure IZVAL : ce qui change',
  lignes: [
    { critere: 'Origine de la donnée', ancien: 'Moyennes sectorielles et estimations', nouveau: 'Captée à la source, dans les systèmes existants' },
    { critere: 'Fréquence', ancien: 'Un bilan par an', nouveau: 'Une mesure chaque mois' },
    { critere: 'Point de comparaison', ancien: 'Une moyenne nationale', nouveau: 'La propre référence scellée de chaque site' },
    { critere: 'Preuve', ancien: 'Déclarative', nouveau: 'Mesurée, traçable, calculée selon la Base Empreinte de l’ADEME' },
    { critere: 'Effort demandé', ancien: 'Tableurs, relances, consultants', nouveau: 'Zéro saisie' },
    { critere: 'Incertitude', ancien: 'Rarement affichée', nouveau: 'Décomptée avant toute valorisation' },
    { critere: 'Résultat', ancien: 'Un coût de conformité', nouveau: 'Une réduction prouvée qui crée de la valeur' },
    { critere: 'Les clients', ancien: 'Absents', nouveau: 'Récompensés et fidélisés' },
  ],
}

export const TERRAIN = {
  eyebrow: 'Sur le terrain',
  titre: 'Le procédé, en situation réelle.',
  texte: 'Trois moments du premier déploiement, dans la restauration parisienne : mesurer, récompenser, faire réseau.',
  clips: [
    {
      id: 'cuisine-pesee',
      titre: 'Mesurer sans effort',
      gain: 'Pour l’établissement',
      caps: [
        [0, 3.4, '1 · Mesurer', 'Fin de service : le bac de biodéchets part sur la balance.'],
        [3.4, 6.8, 'Zéro saisie', 'La balance connectée envoie le poids en temps réel. Caisse, factures et compteurs suivent seuls.'],
        [6.8, 99, 'Ce que gagne l’établissement', 'Sa réduction est prouvée chaque mois face à sa propre référence, calculée selon la méthode ADEME.'],
      ],
    },
    {
      id: 'paiement-carte',
      titre: 'Récompenser au paiement',
      gain: 'Pour le client',
      caps: [
        [0, 3.4, '2 · Récompenser', 'Le client paie par carte, comme d’habitude.'],
        [3.4, 6.8, 'Aucune application', 'Ses unités de fidélité sont liées à sa carte et créditées au paiement.'],
        [6.8, 99, 'Ce que gagne le client', 'Une vraie remise, à utiliser dans tout le réseau IZVAL.'],
      ],
    },
    {
      id: 'rue-paris',
      titre: 'Faire réseau',
      gain: 'Pour les entreprises',
      caps: [
        [0, 5, '3 · Faire réseau', 'Les unités gagnées ici se dépensent dans tout le réseau IZVAL.'],
        [5, 99, 'Ce que gagnent les entreprises', 'Chaque euro financé repose sur une réduction mesurée et prouvée. Les établissements gagnent des clients qui reviennent.'],
      ],
    },
  ],
}

// Simulateur : valeurs de référence FICTIVES, à visée d'illustration uniquement.
export const SIMU = {
  // tCO2e par site et par mois (illustratif), avec l'unité de comparaison du secteur.
  industrie: { ref: 42, unite: 'par tonne produite' },
  transport: { ref: 28, unite: 'par tonne-kilomètre' },
  numerique: { ref: 9, unite: 'par service numérique' },
  batiment: { ref: 6, unite: 'par m² occupé' },
  agro: { ref: 18, unite: 'par tonne produite' },
  restauration: { ref: 3.2, unite: 'par client servi' },
  luxe: { ref: 7.5, unite: 'par vente' },
  commerce: { ref: 2.4, unite: 'par client servi' },
}

export const CONTACT = {
  eyebrow: 'Démonstration',
  titre: 'Voyez IZVAL sur vos propres sites.',
  texte:
    'Dites-nous qui vous êtes : nous vous répondons avec la démonstration adaptée à votre profil. Le dossier brevet est remis après signature d’un accord de confidentialité.',
  demandes: ['Une démonstration privée', 'Le dossier brevet (sous NDA)', 'Un premier échange'],
}

export const GAINS = {
  eyebrow: 'Ce que gagnent les entreprises',
  titre: 'Moins de coûts. Plus de preuves. Des clients qui reviennent.',
  texte:
    "Réduire son empreinte n'est pas qu'une obligation : c'est d'abord de l'énergie, de la matière et des déchets en moins sur les factures. IZVAL montre où se trouvent ces gains, les prouve chaque mois et les transforme en valeur.",
  cartes: [
    { icone: 'PiggyBank', titre: 'Des économies sur les factures', texte: 'Chaque kilowattheure, chaque kilo de matière ou de déchet évité est un euro qui reste dans l’entreprise. La mesure par site montre exactement où agir.' },
    { icone: 'Clock', titre: 'Du temps rendu aux équipes', texte: 'Fini les campagnes de collecte, les tableurs et les relances : la donnée arrive seule, depuis les outils déjà en place.' },
    { icone: 'FileCheck2', demo: 'reporting', lien: 'Voir un modèle de rapport', titre: 'Un reporting prêt à l’emploi', texte: 'Une donnée traçable jusqu’à sa source, conçue pour la CSRD, les bilans carbone et les questionnaires des donneurs d’ordre.' },
    { icone: 'Users', titre: 'Des clients fidélisés', texte: 'Les clients sont récompensés quand l’entreprise réduit son empreinte. Ils reviennent, et recommandent les établissements du réseau IZVAL.' },
    { icone: 'ShieldCheck', demo: 'preuve', lien: 'Voir comment la preuve est construite', titre: 'Une preuve qui ouvre des portes', texte: 'Une réduction mesurée et traçable, à présenter à une banque, un assureur ou dans un appel d’offres, avec votre accord.' },
    { icone: 'Gem', titre: 'Une réduction qui prend de la valeur', texte: 'La réduction prouvée peut être soutenue par des financeurs partenaires : l’effort de l’entreprise devient un actif, plus seulement un coût.' },
  ],
  calcul: {
    titre: 'Calculez vos gains, sur vos propres chiffres',
    texte: 'Entrez vos dépenses annuelles et l’objectif de réduction. Le calcul reste sur votre écran : rien n’est envoyé.',
    avertissement:
      'Calcul indicatif réalisé sur les chiffres que vous saisissez. Il ne constitue pas une promesse de résultat : la réduction réelle est mesurée site par site, à partir des données réelles de chaque établissement.',
  },
}

// Mentions légales (loi pour la confiance dans l'économie numérique, art. 6).
// À compléter dès l'immatriculation : capital social et numéro RCS d'IZVAL SAS.
export const MENTIONS = {
  editeur: [
    'IZVAL SAS, société par actions simplifiée en cours d’immatriculation au registre du commerce et des sociétés de Paris.',
    'Siège social : 58, rue de Ponthieu, 75008 Paris, France.',
    `Contact : ${CONTACT_EMAIL}`,
    'Directeur de la publication : IZVAL SAS, représentée par son Président.',
  ],
  hebergeur: [
    'OVH SAS, 2, rue Kellermann, 59100 Roubaix, France.',
    'Site : www.ovhcloud.com',
  ],
  propriete:
    'L’ensemble des contenus de ce site (textes, visuels, animations, vidéos, marque et logo IZVAL) est la propriété d’IZVAL ou fait l’objet d’une autorisation d’utilisation. Toute reproduction, représentation ou adaptation, totale ou partielle, sans autorisation écrite préalable est interdite. Le procédé présenté fait l’objet d’une demande de brevet déposée à l’Institut national de la propriété industrielle (INPI).',
  donnees:
    'Les informations saisies dans le formulaire de contact sont transmises par le service FormSubmit (formsubmit.co), qui les relaie par e-mail à IZVAL ; à défaut, le formulaire prépare un message dans la messagerie du visiteur. Les informations reçues (nom, organisation, adresse e-mail, message) servent uniquement à répondre à la demande, ne sont ni cédées ni revendues, et sont conservées au plus trois ans après le dernier échange. Conformément au règlement général sur la protection des données (RGPD) et à la loi Informatique et Libertés, chacun dispose d’un droit d’accès, de rectification, d’effacement, d’opposition et de limitation, à exercer à l’adresse de contact ci-dessus. Une réclamation peut être adressée à la CNIL (www.cnil.fr).',
  cookies:
    'Ce site n’utilise aucun cookie ni aucun outil de mesure d’audience ou de publicité. Les polices de caractères et les vidéos sont hébergées avec le site : aucune donnée n’est transmise à un tiers lors de la simple visite.',
  simulateur:
    'Les montants affichés par le simulateur sont calculés uniquement à partir des chiffres saisis par le visiteur et restent sur son écran. Ils sont indicatifs et ne constituent ni une offre ni un engagement de résultat.',
}

// Comparatif « Le vrai coût de la mesure » : repères publics, prix le plus bas retenu à chaque fois.
// Sources : Mission Transition Écologique (plateforme de l'État), Bpifrance (Diag Décarbon'Action),
// ordre de grandeur constaté en cabinet en 2026 (Projet Celsius), article L. 229-25 du Code de l'environnement.
export const PRIX_PUBLIC = true // validé par adam le 07/12/2026 : « dès 29 € HT par mois et par établissement »
export const PRIX_IZVAL_MOIS = 29

export const COUT_MESURE = {
  eyebrow: 'Votre profil, votre bilan',
  titre: 'Votre bilan carbone aujourd’hui. Et ce qu’IZVAL change dès le premier mois.',
  texte:
    'Choisissez votre profil : ce que la loi vous impose et ce que vous risquez, comment vous faites votre bilan aujourd’hui, ce qu’IZVAL vous apporte concrètement, et ce que ça coûte.',
  types: [
    {
      id: 'tpe', nom: 'TPE & commerce', sites: 1, bilan: 2000,
      repere: 'Plateforme logicielle : 2 000 à 5 000 €, collecte et saisie faites par vos équipes.',
      source: 'Mission Transition Écologique',
      accroche: 'Le premier pas sans effort, pour moins d’un euro par jour.',
      obligations: [
        { titre: 'Tri à la source des déchets et des biodéchets',
          detail: 'Obligatoire pour tous les professionnels : biodéchets depuis le 1er janvier 2024 (loi AGEC), papier, carton, plastique, métal, verre, bois et textile par flux séparés.',
          sanction: 'Jusqu’à 150 000 € d’amende administrative après mise en demeure (code de l’environnement, art. L. 541-3).',
          izval: 'Un registre des déchets tenu à jour : pesées, factures de collecte et attestations archivées chaque mois, prêtes en cas de contrôle.' },
        { titre: 'Décret tertiaire (dès 1 000 m²)',
          detail: 'Bâtiments ou surfaces tertiaires d’au moins 1 000 m², même cumulées dans un centre commercial : consommations à déclarer chaque année sur OPERAT et à réduire par paliers.',
          sanction: 'Publication du nom de l’entreprise (« name and shame ») et jusqu’à 7 500 € d’amende par manquement.',
          izval: 'Vos consommations par site, prêtes pour la déclaration annuelle sur OPERAT, et la trajectoire de réduction suivie chaque mois.' },
      ],
      obligationsIzval: 'La pesée des biodéchets et les factures de collecte sont archivées chaque mois : la trace du tri est prête en cas de contrôle.',
      aujourdhui: [
        'Le plus souvent, aucun bilan carbone : il n’est pas obligatoire à cette taille, et ni le temps ni le budget ne suivent pour un cabinet.',
        'Quand un client, une banque ou un grossiste le demande : un calculateur en ligne rempli à la main, à partir de moyennes.',
        'Les factures d’énergie, d’achats et de déchets s’empilent, sans savoir où agir.',
      ],
      izval: [
        'La caisse, les factures et les compteurs déjà en place sont raccordés : rien à saisir, rien à apprendre.',
        'Chaque mois, un rapport clair : ce que l’établissement émet, ce qu’il a réduit, ce qu’il a économisé.',
        'Les clients sont récompensés quand l’empreinte baisse : la démarche devient un argument de fidélité.',
      ],
    },
    {
      id: 'pme', nom: 'PME', sites: 1, bilan: 6000,
      repere: 'Bilan complet en cabinet : environ 10 000 €, ou 6 000 € HT après l’aide de 40 % du Diag Décarbon’Action.',
      source: 'Mission Transition Écologique, Bpifrance',
      accroche: 'Le bilan que vos clients réclament, tenu à jour chaque mois.',
      obligations: [
        { titre: 'Tri à la source des déchets et des biodéchets',
          detail: 'Obligatoire pour tous les professionnels : biodéchets depuis le 1er janvier 2024 (loi AGEC), papier, carton, plastique, métal, verre, bois et textile par flux séparés.',
          sanction: 'Jusqu’à 150 000 € d’amende administrative après mise en demeure (code de l’environnement, art. L. 541-3).',
          izval: 'Un registre des déchets tenu à jour : pesées, factures de collecte et attestations archivées chaque mois, prêtes en cas de contrôle.' },
        { titre: 'Décret tertiaire (dès 1 000 m²)',
          detail: 'Bâtiments ou surfaces tertiaires d’au moins 1 000 m², même cumulées dans un centre commercial : consommations à déclarer chaque année sur OPERAT et à réduire par paliers.',
          sanction: 'Publication du nom de l’entreprise (« name and shame ») et jusqu’à 7 500 € d’amende par manquement.',
          izval: 'Vos consommations par site, prêtes pour la déclaration annuelle sur OPERAT, et la trajectoire de réduction suivie chaque mois.' },
        { titre: 'Audit énergétique (dès 2,75 GWh par an)',
          detail: 'Depuis la loi du 30 avril 2025, l’obligation dépend de la consommation, plus de l’effectif : audit tous les 4 ans, premier audit dû au 11 octobre 2026 ; système de management de l’énergie certifié au-delà de 23,6 GWh, d’ici le 11 octobre 2027.',
          sanction: 'Sanction administrative prévue par le code de l’énergie (art. L. 233-4).',
          izval: 'Les données de consommation par site et par usage, prêtes à remettre à l’auditeur énergétique.' },
      ],
      obligationsIzval: 'Compteurs et factures d’énergie suivis mois par mois : la donnée de vos déclarations OPERAT et de votre audit énergétique est déjà là.',
      aujourdhui: [
        'Un bilan volontaire, souvent fait avec un cabinet ou le Diag Décarbon’Action de Bpifrance, quand un donneur d’ordre ou un appel d’offres l’exige.',
        'Des semaines à rassembler factures et tableurs, une fois par an au mieux.',
        'Un plan d’actions remis, puis plus aucune mesure pour savoir s’il fonctionne.',
      ],
      izval: [
        'La donnée part des outils existants (factures électroniques, comptabilité, compteurs) : le bilan se tient à jour seul.',
        'Chaque action est vérifiée le mois suivant, face à la propre référence de l’entreprise.',
        'Une donnée traçable pour répondre aux donneurs d’ordre, aux appels d’offres, à la banque et à l’assureur.',
      ],
    },
    {
      id: 'eti', nom: 'ETI & multi-sites', sites: 5, bilan: 10000,
      repere: 'En cabinet : 10 000 à 30 000 € HT selon le nombre de sites et la profondeur du scope 3.',
      source: 'Ordre de grandeur constaté en 2026 (Projet Celsius)',
      accroche: 'Fini la campagne de collecte : chaque site mesuré, chaque mois.',
      obligations: [
        { titre: 'Bilan GES réglementaire (BEGES), au-delà de 500 salariés',
          detail: 'Bilan des émissions à publier tous les 4 ans sur la plateforme de l’ADEME, avec un plan de transition chiffré.',
          sanction: 'Jusqu’à 50 000 € d’amende, 100 000 € en cas de récidive (code de l’environnement, art. L. 229-25).',
          izval: 'Un export prêt à déposer sur la plateforme Bilans GES de l’ADEME, calculé avec la Base Empreinte.' },
        { titre: 'Décret tertiaire (dès 1 000 m²)',
          detail: 'Bâtiments ou surfaces tertiaires d’au moins 1 000 m², même cumulées dans un centre commercial : consommations à déclarer chaque année sur OPERAT et à réduire par paliers.',
          sanction: 'Publication du nom de l’entreprise (« name and shame ») et jusqu’à 7 500 € d’amende par manquement.',
          izval: 'Vos consommations par site, prêtes pour la déclaration annuelle sur OPERAT, et la trajectoire de réduction suivie chaque mois.' },
        { titre: 'Audit énergétique (dès 2,75 GWh par an)',
          detail: 'Depuis la loi du 30 avril 2025, l’obligation dépend de la consommation, plus de l’effectif : audit tous les 4 ans, premier audit dû au 11 octobre 2026 ; système de management de l’énergie certifié au-delà de 23,6 GWh, d’ici le 11 octobre 2027.',
          sanction: 'Sanction administrative prévue par le code de l’énergie (art. L. 233-4).',
          izval: 'Les données de consommation par site et par usage, prêtes à remettre à l’auditeur énergétique.' },
      ],
      obligationsIzval: 'Chaque site suivi chaque mois : le BEGES, les déclarations OPERAT et l’audit énergétique partent d’une donnée déjà traçable, sans campagne de collecte.',
      aujourdhui: [
        'Au-delà de 500 salariés, un bilan GES réglementaire (BEGES) à publier tous les 4 ans sur la plateforme de l’ADEME, avec un plan de transition.',
        'Une campagne de collecte site par site : chaque responsable remplit son tableur, le siège consolide et relance.',
        'Un total consolidé qui ne dit pas quel site progresse et lequel décroche.',
      ],
      izval: [
        'Chaque site est raccordé une fois, puis mesuré chaque mois, sans campagne de collecte.',
        'Un tableau de bord multi-sites : chaque établissement comparé à sa propre référence.',
        'Entre deux BEGES, un suivi continu : le prochain bilan se prépare sur une donnée déjà traçable.',
      ],
    },
    {
      id: 'groupe', nom: 'Grand groupe', sites: 20, bilan: 30000, libelle: 'par bilan, repère public prudent (aucun barème pour les grands groupes)',
      repere: 'Au-delà de 500 salariés, bilan réglementaire (BEGES) obligatoire, amende jusqu’à 50 000 € en cas de manquement. Aucun barème public : nous retenons la borne haute des repères publics pour plusieurs sites.',
      source: 'Code de l’environnement, art. L. 229-25 ; Projet Celsius',
      accroche: 'De l’estimation à la preuve, sur tout le périmètre.',
      obligations: [
        { titre: 'Rapport de durabilité CSRD (1 000 salariés et 450 M€)',
          detail: 'Émissions des trois scopes à publier chaque année dans le rapport de durabilité, certifié par un auditeur.',
          sanction: 'Manquements sanctionnés par le code de commerce, en plus du BEGES et de ses amendes.',
          izval: 'Des données d’émissions traçables jusqu’à leur source, prêtes pour l’auditeur de durabilité.' },
        { titre: 'Bilan GES réglementaire (BEGES), au-delà de 500 salariés',
          detail: 'Bilan des émissions à publier tous les 4 ans sur la plateforme de l’ADEME, avec un plan de transition chiffré.',
          sanction: 'Jusqu’à 50 000 € d’amende, 100 000 € en cas de récidive (code de l’environnement, art. L. 229-25).',
          izval: 'Un export prêt à déposer sur la plateforme Bilans GES de l’ADEME, calculé avec la Base Empreinte.' },
        { titre: 'Décret tertiaire (dès 1 000 m²)',
          detail: 'Bâtiments ou surfaces tertiaires d’au moins 1 000 m², même cumulées dans un centre commercial : consommations à déclarer chaque année sur OPERAT et à réduire par paliers.',
          sanction: 'Publication du nom de l’entreprise (« name and shame ») et jusqu’à 7 500 € d’amende par manquement.',
          izval: 'Vos consommations par site, prêtes pour la déclaration annuelle sur OPERAT, et la trajectoire de réduction suivie chaque mois.' },
      ],
      obligationsIzval: 'Une donnée traçable jusqu’à sa source, site par site, pour alimenter le rapport de durabilité, le BEGES et les déclarations OPERAT de tout le parc.',
      aujourdhui: [
        'Un BEGES tous les 4 ans et, au-delà de 1 000 salariés et 450 M€ de chiffre d’affaires, un reporting de durabilité CSRD (seuils fixés par la directive Omnibus I de 2026).',
        'Cabinets et plateformes alimentés par des centaines de contributeurs, puis revus par les auditeurs.',
        'Une grande part des émissions estimée par ratios monétaires, difficile à défendre face aux auditeurs et aux investisseurs.',
      ],
      izval: [
        'Une donnée traçable jusqu’à sa source, conçue pour alimenter le BEGES et le reporting de durabilité.',
        'Des centaines de sites suivis chaque mois, chacun face à sa propre référence scellée.',
        'La mesure réelle remplace les moyennes partout où la donnée existe : énergie, achats, déchets, flotte.',
      ],
    },
  ],
  obligationsNote:
    'IZVAL ne vous dispense d’aucune obligation : il vous donne la donnée et la trace pour y répondre. Situation au 8 décembre 2026, information générale qui ne remplace pas un conseil juridique.',
  avertissement:
    'Repères publics de prix d’un bilan carbone, sans barème officiel ; le prix le plus bas de chaque fourchette est retenu (pour un grand groupe, faute de barème, la borne haute des repères multi-sites). Le temps passé par vos équipes à collecter les données n’est pas compté, ce qui avantage le bilan classique.',
}

// Questions fréquentes (réponses d'adam du 08/12/2026). Reprises à l'identique dans index.html
// (données structurées FAQPage) : modifier les deux ensemble.
export const FAQ = {
  eyebrow: 'Questions fréquentes',
  titre: 'Ce que l’on nous demande le plus souvent.',
  questions: [
    {
      q: 'Combien coûte IZVAL par rapport à un bilan carbone classique ?',
      r: 'IZVAL est proposé dès 29 € HT par mois et par établissement, soit 348 € HT par an. Un bilan carbone classique coûte de 2 000 à 5 000 € sur une plateforme logicielle, et environ 10 000 € en cabinet pour une PME (6 000 € HT après l’aide du Diag Décarbon’Action de Bpifrance), pour une seule photo par an. L’abonnement IZVAL comprend le suivi en temps réel de votre empreinte, un rapport chaque mois et un rapport annuel.',
    },
    {
      q: 'Quels logiciels et équipements IZVAL peut-il raccorder ?',
      r: 'IZVAL se raccorde aux outils déjà en place : logiciels de caisse, compteurs d’énergie et d’eau, factures électroniques, balances connectées et télématique. La donnée remonte en temps réel, sans aucune ressaisie. Les données de compteurs communicants ne sont lues qu’avec l’accord de leur titulaire.',
    },
    {
      q: 'Quelle méthode de calcul IZVAL utilise-t-il ?',
      r: 'Les émissions sont calculées avec les facteurs d’émission de la Base Empreinte de l’ADEME, la base de données publique de référence en France. Chaque site est comparé à sa propre référence, scellée avant la première mesure : seule la réduction réellement mesurée est comptée.',
    },
    {
      q: 'Les données IZVAL sont-elles utilisables pour la CSRD, le BEGES et les questionnaires des donneurs d’ordre ?',
      r: 'Oui. Traçables jusqu’à leur source et calculées avec la Base Empreinte de l’ADEME, les données IZVAL sont conçues pour alimenter le rapport de durabilité (CSRD), le bilan d’émissions de gaz à effet de serre réglementaire (BEGES) et les questionnaires des donneurs d’ordre. Le rapport CSRD reste vérifié par votre commissaire aux comptes ou un organisme tiers indépendant.',
    },
    {
      q: 'IZVAL suffit-il à respecter mes obligations légales ?',
      r: 'IZVAL vous fournit chaque mois les documents et les données que vos obligations exigent : un registre des déchets (pesées, factures de collecte, attestations), vos consommations prêtes pour la déclaration OPERAT du décret tertiaire, un export prêt à déposer sur la plateforme Bilans GES de l’ADEME et des données prêtes pour l’auditeur énergétique ou l’auditeur de durabilité. Certains actes restent les vôtres : trier vos déchets, déposer vos déclarations, réduire vos consommations et faire réaliser les audits par un auditeur reconnu. IZVAL vous épargne la collecte et suit votre progression chaque mois.',
    },
    {
      q: 'Comment fonctionne la récompense des clients ?',
      r: 'Quand un établissement prouve sa réduction, ses clients sont récompensés au moment du paiement par carte, sans application à installer. Ces récompenses sont financées par des partenaires, comme des grossistes et de grandes marques, qui soutiennent les réductions prouvées. Les clients les utilisent dans tous les établissements du réseau IZVAL.',
    },
  ],
}

// Démonstrations ouvertes depuis les cartes « Un reporting prêt à l'emploi » et « Une preuve qui ouvre des portes ».
// Chiffres d'illustration : ne jamais les présenter comme des résultats réels.
export const DEMOS = {
  reporting: {
    avertissement: 'Exemple fictif : établissement et chiffres d’illustration, pour montrer la forme du rapport. Vos chiffres réels sont mesurés sur vos propres sites.',
    site: 'Restaurant exemple, Paris 11e (1 site)',
    periode: 'Novembre 2026',
    scelle: '01/09/2026',
    numero: 'EX-2026-11-001',
    incertitude: 0.08,
    postes: [
      { poste: 'Énergie', source: 'Compteurs électricité et gaz, factures d’énergie', releves: 'Relevés horodatés, lus avec l’accord du titulaire', scope: 'Scopes 1 et 2', ref: 1.30, mois: 1.12 },
      { poste: 'Achats de matières', source: 'Factures électroniques des fournisseurs', releves: 'Chaque ligne de facture rattachée à son facteur', scope: 'Scope 3', ref: 2.52, mois: 2.31 },
      { poste: 'Déchets', source: 'Balance connectée des biodéchets, factures de collecte', releves: 'Pesées horodatées après chaque service', scope: 'Scope 3', ref: 0.38, mois: 0.35 },
    ],
    referentiels: [
      { nom: 'BEGES réglementaire', texte: 'Émissions classées par catégorie de la méthode réglementaire, export prêt à déposer sur la plateforme Bilans GES de l’ADEME.' },
      { nom: 'CSRD (ESRS E1)', texte: 'Émissions brutes des scopes 1, 2 et 3, traçables jusqu’à leur source, pour le rapport de durabilité et son auditeur.' },
      { nom: 'PME : standard volontaire VSME', texte: 'Énergie et émissions de gaz à effet de serre, au format attendu par les banques et les donneurs d’ordre.' },
      { nom: 'Décret tertiaire et tri des déchets', texte: 'Consommations prêtes pour la déclaration OPERAT, registre des déchets tenu à jour.' },
    ],
    pieces: [
      'Export BEGES au format de la plateforme Bilans GES de l’ADEME',
      'Consommations par site pour la déclaration OPERAT',
      'Registre des déchets : pesées, factures de collecte, attestations',
      'Journal des sources : chaque chiffre relié à son relevé et à son facteur',
    ],
  },
  preuve: {
    titre: 'Une réduction qui se vérifie, du premier relevé au dernier chiffre.',
    texte: 'Une banque, un assureur ou un acheteur ne demande pas une estimation : il demande de pouvoir vérifier. Chaque chiffre IZVAL peut être remonté jusqu’à la donnée qui l’a produit.',
    etapes: [
      { titre: 'Lue à la source', texte: 'La donnée vient directement des compteurs, des caisses, des factures électroniques et des balances, avec l’accord de leur titulaire. Personne ne la ressaisit, personne ne l’arrondit.', trace: 'chaque relevé brut, sa date et son origine.' },
      { titre: 'Comparée à une référence scellée', texte: 'Avant la première mesure, la référence de chaque site est calculée sur son propre historique, puis horodatée : elle ne peut plus être retouchée après coup.', trace: 'la référence, sa période de calcul et sa date de scellement.' },
      { titre: 'Calculée selon une méthode publique', texte: 'Les émissions sont calculées avec les facteurs de la Base Empreinte de l’ADEME, la base publique de référence en France : n’importe qui peut refaire le calcul.', trace: 'le facteur utilisé pour chaque ligne et sa référence dans la base.' },
      { titre: 'Incertitudes décomptées', texte: 'La marge d’incertitude de la mesure est retirée avant de compter la réduction : seule la réduction certaine est retenue.', trace: 'la marge retenue et la réduction avant et après décompte.' },
      { titre: 'Partagée avec votre accord', texte: 'Le dossier de preuve n’est transmis qu’aux interlocuteurs que vous choisissez, et seulement pour les sites et la période que vous choisissez.', trace: 'la liste de ce qui a été partagé, avec qui et quand.' },
    ],
    chaine: [
      { libelle: 'Chiffre présenté', valeur: '0,34 t CO₂e de réduction prouvée en novembre 2026' },
      { libelle: 'Dont énergie', valeur: '− 0,18 t CO₂e par rapport à la référence du site' },
      { libelle: 'Données utilisées', valeur: 'Relevés horodatés des compteurs électricité et gaz du mois' },
      { libelle: 'Facteur d’émission', valeur: 'Base Empreinte de l’ADEME, ligne citée dans le rapport' },
      { libelle: 'Point de comparaison', valeur: 'Référence du site scellée le 01/09/2026' },
    ],
    destinataires: [
      { qui: 'Votre banque', texte: 'Une réduction datée et vérifiable, à joindre à une demande de financement ou de prêt.' },
      { qui: 'Votre assureur', texte: 'Un suivi mensuel de vos consommations et de vos déchets, site par site.' },
      { qui: 'Un acheteur, un appel d’offres', texte: 'Une réponse chiffrée et sourcée aux questions environnementales, au lieu d’une déclaration.' },
    ],
    note: 'Le détail du procédé breveté reste confidentiel jusqu’à la publication de la demande de brevet. Exemple fictif, chiffres d’illustration.',
  },
}
