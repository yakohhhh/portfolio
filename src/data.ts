/* =============================================================================
 *  CONTENU DU PORTFOLIO (FR + EN)
 *  ---------------------------------------------------------------------------
 *  - `site`        : infos communes aux deux langues (liens, email, photos…)
 *  - `fr` / `en`   : tous les textes, dans la même structure.
 *  Pour modifier un texte, change-le dans `fr` ET dans `en`.
 *  TypeScript t'avertit si une clé manque dans la version anglaise.
 * ========================================================================== */

export type Lang = 'fr' | 'en'

export const site = {
  name: 'Ayman Mazroui',
  firstName: 'Ayman',
  initials: 'AM',
  email: 'aymanmazroui@proton.me',
  url: 'https://aymanmazroui.dev',
  socials: {
    github: 'https://github.com/yakohhhh',
    linkedin: 'https://www.linkedin.com/in/ayman-mazroui-1b13ab2b6/',
    tryhackme: 'https://tryhackme.com/p/aymanepitech',
  },
  skillfang: 'https://skillfang.com',
  cv: '/CV-Ayman-Mazroui.pdf',
  photos: {
    hero: '/images/ayman-hero.webp',
    heroSmall: '/images/ayman-hero-sm.webp',
    heroFallback: '/images/ayman-hero.jpg',
    portrait: '/images/ayman-portrait.webp',
    portraitFallback: '/images/ayman-portrait.jpg',
  },
}

/* ---- Compétences techniques (identiques dans les deux langues) ------------ */
export const devStack = ['TypeScript', 'React', 'Next.js', 'NestJS', 'Ionic', 'PostgreSQL', 'Python', 'Rust', 'Docker', 'Cloudflare Workers', 'MCP', 'CI/CD']
export const cyberStack = ['Burp Suite', 'Nmap', 'Hydra', 'SQLMap', 'Wireshark', 'Zeek', 'Snort', 'Wazuh', 'Splunk', 'Cortex XSOAR', 'OWASP Top 10', 'MITRE ATT&CK']

/* ---- Types ----------------------------------------------------------------- */
/* tag    : 'build' | 'break' | 'secure' : la couleur d'identité de la carte.
 * visual : l'illustration animée de la carte (voir components/ProjectVisuals.tsx).
 * links  : laisse une chaîne vide si le lien n'existe pas.                      */
export type Project = {
  title: string
  kicker: string
  description: string
  tags: string[]
  tag: 'build' | 'break' | 'secure'
  status: 'open-source' | 'source-available' | 'wip' | 'pro' | 'team'
  visual: 'terminal' | 'timeline' | 'dashboard' | 'flow' | 'devices' | 'shield' | 'valuation'
  links: { demo: string; code: string; more?: string }
}

type IntroLine = { text: string; tone?: 'build' | 'break' }

/** Élément de la bande « Sur l’établi » (le tag choisit la couleur, voir Workbench.tsx). */
export type WorkbenchItem = { tag: Project['tag']; status: string; title: string; text: string; stack: string[] }

const projectLinks = {
  portcullis: { demo: '', code: 'https://github.com/yakohhhh/portcullis' },
  latent: { demo: '', code: 'https://github.com/yakohhhh/Latent-DFIR' },
  sofelk: { demo: '', code: '', more: 'https://github.com/philhagen/sof-elk' },
  soar: { demo: '', code: 'https://github.com/yakohhhh/playbook-soar' },
  prestige: { demo: 'https://prestige-bottles.vercel.app', code: 'https://github.com/yakohhhh/PrestigeBottles' },
  none: { demo: '', code: '' },
}

const certificationsBase = [
  {
    name: 'Junior Penetration Tester',
    issuer: 'TryHackMe',
    id: 'THM-PJVTY4QWSQ',
    badge: 'PT',
    tone: 'break' as const,
    url: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-PJVTY4QWSQ.png',
    date: { fr: 'Août 2024', en: 'Aug. 2024' },
  },
  {
    name: 'SOC Level 1',
    issuer: 'TryHackMe',
    id: 'THM-TJJAF9UBT6',
    badge: 'SOC',
    tone: 'build' as const,
    url: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-TJJAF9UBT6.png',
    date: { fr: 'Sept. 2024', en: 'Sep. 2024' },
  },
]

/* =============================================================================
 *  FRANÇAIS
 * ========================================================================== */
const fr = {
  meta: {
    title: 'Ayman Mazroui · Développeur DevSecOps & Cybersécurité',
    description:
      "Portfolio d'Ayman Mazroui, développeur DevSecOps et étudiant en cybersécurité à EPITECH Strasbourg, créateur de SkillFang. NestJS, React, pentest, réponse à incident.",
  },

  profile: {
    ...site,
    headline: 'Développeur DevSecOps.',
    subheadline: 'Étudiant en cybersécurité à EPITECH Strasbourg.',
    tagline:
      'Je construis des applications full-stack robustes, et je passe l’autre moitié de mon temps à essayer de les casser.',
    location: 'Strasbourg, France',
    school: 'EPITECH Strasbourg',
    availability: 'Ouvert aux opportunités : alternance & stage',
    bio: [
      'Étudiant en 4ᵉ année à EPITECH Strasbourg, je suis développeur full-stack le jour et passionné de cybersécurité à toute heure. J’aime concevoir des produits solides, du backend NestJS aux interfaces React / Ionic, sans jamais perdre de vue la sécurité.',
      'Mon passage au Conseil de l’Europe, au sein de l’équipe Sécurité de l’Information, m’a appris à penser comme un attaquant pour mieux défendre : analyse de vulnérabilités, gestion des risques et conformité. Entre deux projets, je m’entraîne sur des challenges CTF et des labs de pentest.',
    ],
  },

  brand: {
    signature: ['Build.', 'Break.', 'Secure.'],
    motto: 'Je construis des applications solides, puis j’essaie de les casser.',
  },

  /* Intro « keynote » : tone 'build' = bleu, 'break' = rouge + glitch. */
  introLines: [
    { text: 'Bonjour.' },
    { text: 'Moi, c’est Ayman.' },
    { text: 'Je construis.', tone: 'build' },
    { text: 'Je casse.', tone: 'break' },
  ] as IntroLine[],

  /* Manifeste : [crochets] = BUILD, *astérisques* = BREAK, {accolades} = SECURE */
  manifesto:
    'Je [conçois des produits] full-stack, du backend NestJS aux interfaces React. Mais un bon produit ne suffit pas : il doit *tenir face à un attaquant.* Alors j’apprends à penser comme lui, {pour mieux défendre.}',

  /* SkillFang : la scène « à la une ». Les chiffres sont ceux affichés sur skillfang.com. */
  skillfang: {
    eyebrow: 'À la une',
    badge: 'Nouveau · Lancé en décembre 2026',
    title: ['Skill', 'Fang'],
    pitch: '100 skills de cyberdéfense pour Claude, Mistral et tout assistant MCP.',
    text: 'Un produit que j’ai conçu, développé et mis en ligne seul. Un assistant IA sait trier une alerte ou relire une configuration, à condition de ne pas lui confier le nom du client : chaque skill le masque sur le poste avant que l’assistant lise un fichier, puis le rétablit dans le livrable.',
    stats: [
      { value: '100', label: 'skills défensifs, chacun avec son script et son jeu d’essai' },
      { value: '0 / 851', label: 'valeur client fictive restée lisible au dernier build' },
      { value: '179', label: 'essais du moteur de masque, rejoués à chaque build' },
    ],
    pillars: [
      {
        icon: 'shield',
        title: 'Un masque local',
        text: 'Noms, domaines, comptes et adresses deviennent des pseudonymes stables avant la lecture, puis reviennent dans le rapport. Python, sans aucun import réseau.',
        tags: ['Python', 'Pseudonymisation'],
      },
      {
        icon: 'terminal',
        title: 'Un serveur MCP',
        text: 'L’assistant cherche parmi les 100 skills celui qui convient et le charge. Le serveur refuse toute recherche qui ressemble à une donnée client.',
        tags: ['MCP', 'Cloudflare Workers', 'TypeScript'],
      },
      {
        icon: 'shieldCheck',
        title: 'Un build qui prouve',
        text: 'Chaque démonstration est rejouée sous masque : le catalogue refuse de se construire si une seule valeur du client reste lisible.',
        tags: ['CI', 'Tests', 'SHA-256'],
      },
      {
        icon: 'globe',
        title: 'Une boutique en 20 langues',
        text: 'React et Vite, paiement par Polar, sans compte ni cookie.',
        tags: ['React', 'Vite', 'Polar'],
      },
    ],
    demo: {
      left: 'votre poste',
      right: 'ce que lit l’assistant',
      rows: [
        ['client', 'Banque Ostrelis', 'Client01'],
        ['hôte', 'PC-COMPTA-04', 'machine01'],
        ['compte', 'm.durand', 'account01'],
        ['adresse', '198.51.100.14', '240.0.1.14'],
        ['domaine', 'ostrelis.example', 'client01.invalid'],
      ] as [string, string, string][],
      cmd: 'masque.py retablir rapport.md',
      result: 'rapport.clair.md : vraies valeurs rétablies sur le poste',
    },
    cta: 'Découvrir skillfang.com',
    status: 'En ligne · code privé',
    note: 'Données d’exemple fictives. Pseudonymisation, pas anonymisation : la table de correspondance ne quitte pas le poste.',
  },

  /* « Sur l'établi » : ce qui n'a pas (encore) sa carte. Pas de nom ni de lien :
     code privé, nom provisoire ou projet d'équipe. */
  workbench: {
    eyebrow: 'Sur l’établi',
    title: ['Sur l’établi.', ' Ce qui n’a pas encore sa carte.'],
    subtitle: 'Prototypes, projets d’équipe et outils en cours. Le code est privé ou pas encore prêt à être montré : je vous en fais volontiers la démo en entretien.',
    items: [
      {
        tag: 'secure',
        status: 'En cours',
        title: 'Audit de forensic readiness',
        text: 'La télémétrie Windows et Active Directory suffira-t-elle pour enquêter le jour de l’incident ? Le socle, en lecture seule et hors ligne, est livré et testé sur 5 versions de Python ; les premiers contrôles arrivent.',
        stack: ['Python', 'Windows', 'Active Directory'],
      },
      {
        tag: 'break',
        status: 'En pause',
        title: 'API de facturation électronique',
        text: 'Validation EN 16931 et génération Factur-X pour la réforme française, puis un test d’intrusion de mon propre code : 7 correctifs, dont une faille de gravité haute.',
        stack: ['FastAPI', 'PostgreSQL', 'Factur-X'],
      },
      {
        tag: 'build',
        status: 'En équipe',
        title: 'Capteur urbain, simulé de bout en bout',
        text: 'Projet d’équipe EPITECH : du firmware ESP32-S3 à l’application Next.js, avec une vie privée pensée dès la conception (trajets rognés, k-anonymat) et des alertes signées ECDSA.',
        stack: ['C', 'BLE', 'FastAPI', 'Next.js'],
      },
      {
        tag: 'secure',
        status: 'Usage perso',
        title: 'Assistant vocal sur Claude Code',
        text: 'Pour macOS, avec une reconnaissance vocale 100 % locale, et pensé contre l’injection de prompt : 40 menaces documentées, chacune reliée à ses tests.',
        stack: ['Python', 'Electron', 'Sécurité des LLM'],
      },
      {
        tag: 'build',
        status: 'Module IoT',
        title: 'Banc de test ESP32',
        text: 'Il flashe et vérifie seul les 15 étapes du firmware d’un capteur de qualité de l’air, sur Windows, macOS et Linux : 15/15 sur carte réelle.',
        stack: ['ESP32', 'Python', 'PlatformIO'],
      },
    ] as WorkbenchItem[],
  },

  /* Confidentialité & mentions légales (fenêtre ouverte depuis le pied de page).
     Décrit ce que fait réellement le site : à tenir à jour si un service change. */
  privacy: {
    title: 'Confidentialité & mentions légales',
    updated: 'Mise à jour : décembre 2026',
    close: 'Fermer',
    sections: [
      {
        title: 'Éditeur',
        text: 'Ayman Mazroui, à titre personnel. Contact : aymanmazroui@proton.me.',
      },
      {
        title: 'Hébergeur',
        text: 'Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis. Comme tout hébergeur, il traite votre adresse IP pour servir les pages et protéger le site.',
      },
      {
        title: 'Mesure d’audience',
        text: 'Globatics (éditeur : PENRA, Strasbourg) compte les visites sans cookie ni identifiant persistant. Il reçoit la page vue et son titre, la provenance, la langue, le fuseau horaire, la taille d’écran, le temps passé, les clics (début du texte cliqué, chiffres et emails masqués), le défilement, les liens sortants, l’envoi du formulaire (jamais son contenu), les erreurs et les performances. Votre adresse IP n’est traitée qu’en mémoire, jamais enregistrée ; les données sont hébergées dans l’Union européenne (Francfort). Base légale : mon intérêt légitime à connaître l’audience du site. Conservation : 25 mois au plus.',
      },
      {
        title: 'Formulaire de contact',
        text: 'Votre nom, votre email et votre message me parviennent par email via Resend, uniquement pour vous répondre. Le site n’en garde aucune copie ; je conserve nos échanges 3 ans au plus après le dernier message. Votre adresse IP, gardée en mémoire 10 minutes et jamais enregistrée, sert à limiter les envois abusifs. Base légale : mon intérêt légitime à répondre à votre demande.',
      },
      {
        title: 'Transferts hors de l’UE',
        text: 'Vercel et Resend sont établis aux États-Unis. Ces transferts sont encadrés par les clauses contractuelles types de la Commission européenne ou par le Data Privacy Framework UE – États-Unis.',
      },
      {
        title: 'Sur votre appareil',
        text: 'Aucun cookie. Le navigateur retient seulement la langue choisie, le fait d’avoir vu l’intro, et votre refus de la mesure d’audience si vous l’exprimez ci-dessous. Le signal « Do Not Track » est respecté.',
      },
      {
        title: 'Vos droits',
        text: 'Accès, rectification, effacement, limitation, opposition et portabilité : écrivez-moi à l’adresse ci-dessus. Vous pouvez aussi adresser une réclamation à la CNIL.',
      },
    ],
    optOut: 'Ne plus mesurer mes visites',
    optIn: 'Réactiver la mesure',
    optedOut: 'Vos visites ne sont plus mesurées sur ce navigateur : le script se charge encore, mais n’envoie plus rien.',
    optedIn: 'La mesure d’audience est active sur ce navigateur.',
  },

  stats: [
    { value: 2, suffix: '+', label: "ans d'expérience", hint: 'Dev & sécurité' },
    { value: 3, suffix: '', label: 'outils au code public', hint: 'Portcullis · Latent · SOAR' },
    { value: 4, suffix: '', label: 'langues parlées', hint: 'FR · AR · EN · DE' },
    { value: 2028, suffix: '', label: 'diplôme EPITECH', hint: 'Expert en IT' },
  ],

  languages: [
    { name: 'Français', level: 'Natif', percent: 100 },
    { name: 'Arabe', level: 'Natif', percent: 100 },
    { name: 'Anglais', level: 'Courant', percent: 85 },
    { name: 'Allemand', level: 'Intermédiaire', percent: 55 },
  ],

  softSkills: ['Architecture logicielle', 'Qualité logicielle', 'Sécurité informatique', 'Résolution de problèmes'],

  interests: ['Cybersécurité', 'Challenges CTF', 'Intelligence Artificielle', 'Musculation'],

  experiences: [
    {
      role: 'Stagiaire Cybersécurité : automatisation & réponse aux incidents',
      type: 'Stage',
      org: 'Athéo Ingénierie',
      location: 'Strasbourg',
      period: '2025 - Aujourd’hui',
      current: true,
      description:
        'Mission orientée Blue Team / SOC : automatiser la détection et la réponse aux incidents pour gagner en rapidité et en fiabilité.',
      bullets: [
        'Conception de playbooks d’automatisation (SOAR) et d’intégrations d’API de sécurité.',
        'Réponse à incidents : tri, investigation et remédiation.',
        'Modélisation des menaces avec MITRE ATT&CK.',
      ],
      stack: ['SOAR', 'Python', 'SIEM', 'Incident Response', 'MITRE ATT&CK', 'API'],
    },
    {
      role: 'Développeur Full Stack',
      type: 'Temps partiel',
      org: 'Secta - ACT Autosur France',
      location: 'Strasbourg',
      period: 'Oct. 2025 - Aujourd’hui',
      current: true,
      description:
        'Développement d’un écosystème complet pour le contrôle technique automobile : API métier, applications web & mobile et pipeline de déploiement.',
      bullets: [
        'Backend NestJS + PostgreSQL et front React / Ionic (web & mobile).',
        'Mise en place et maintien d’un pipeline CI/CD GitLab.',
        'Conteneurisation Docker et qualité logicielle.',
      ],
      stack: ['NestJS', 'React', 'Ionic', 'PostgreSQL', 'Docker', 'GitLab CI/CD'],
    },
    {
      role: 'Stagiaire Sécurité de l’Information',
      type: 'Stage',
      org: 'Conseil de l’Europe',
      location: 'Strasbourg',
      period: 'Août - Déc. 2024',
      current: false,
      description:
        'Collaboration avec des experts en cybersécurité et gestion des risques informatiques au sein d’une organisation internationale.',
      bullets: [
        'Analyse de vulnérabilités et étude des protocoles de sécurité.',
        'Protection des données et conformité réglementaire.',
        'Participation à des projets de sécurisation d’infrastructure.',
      ],
      stack: ['Vulnerability Analysis', 'Risk Management', 'Compliance', 'Infrastructure'],
    },
    {
      role: 'Stagiaire Contrôle Technique',
      type: 'Stage',
      org: 'ACT Autosur',
      location: 'Strasbourg',
      period: '2023 - 2024',
      current: false,
      description:
        'Première immersion dans l’univers du contrôle technique automobile, à l’origine de ma collaboration actuelle avec Secta.',
      bullets: [] as string[],
      stack: [] as string[],
    },
  ],

  education: [
    {
      degree: 'Expert en Technologie de l’Information & Ingénierie Logicielle',
      school: 'EPITECH Strasbourg',
      location: 'Strasbourg',
      period: '2023 - 2028',
      description: 'Cursus d’ingénierie logicielle par projets (Bac+5), spécialisation développement & sécurité.',
    },
    {
      degree: 'Baccalauréat Général',
      school: 'Institution Sainte-Clotilde',
      location: 'Strasbourg',
      period: '2021 - 2023',
      description: 'Baccalauréat général, spécialités scientifiques.',
    },
  ],

  projects: [
    {
      title: 'Portcullis.',
      kicker: 'Code source public · Python',
      description:
        'Auditeur de sécurité pour infrastructures auto-hébergées : il croise vos fichiers docker-compose avec la configuration du reverse proxy pour savoir ce que chaque service expose vraiment (interne, LAN ou Internet), puis rend un rapport noté de A à F, correctifs fournis en patch. 12 règles, 292 tests, 100 % local par défaut.',
      tags: ['Python', 'Docker Compose', 'Traefik · Caddy · nginx', 'Trivy', 'DevSecOps'],
      tag: 'break',
      status: 'source-available',
      visual: 'terminal',
      links: projectLinks.portcullis,
    },
    {
      title: 'Prestige Bottles.',
      kicker: 'Projet EPITECH · Équipe de 6 · Démo en ligne',
      description:
        'Estimation de caves à vin fondée uniquement sur des ventes réellement conclues : fourchette de prix, scores de confiance et de liquidité, « données insuffisantes » sous 3 ventes comparables. J’y ai mis en place la CI/CD, la CSP à nonce, les comptes Supabase et l’anti brute-force, et je porte le pipeline de données sourcées.',
      tags: ['Next.js', 'NestJS', 'Supabase', 'OCR', 'GitHub Actions'],
      tag: 'build',
      status: 'team',
      visual: 'valuation',
      links: projectLinks.prestige,
    },
    {
      title: 'Latent.',
      kicker: 'Open source · Rust · En développement',
      description:
        'Outil DFIR qui vise à reconstruire les journaux qu’un attaquant a effacés. Déjà en place : lecture seule vérifiée par empreinte des images disque (E01, VMDK, VHDX, QCOW2, raw), scan parallèle et extraction des blocs EVTX, 105 tests. La résolution des modèles et la timeline notée par niveau de confiance sont en cours.',
      tags: ['Rust', 'DFIR', 'EVTX', 'MITRE T1070', 'E01 · VMDK · QCOW2'],
      tag: 'secure',
      status: 'wip',
      visual: 'timeline',
      links: projectLinks.latent,
    },
    {
      title: 'Investigation avec SOF-ELK.',
      kicker: 'Athéo Ingénierie · Forensique',
      description:
        'Mise en place et exploitation de SOF-ELK, la plateforme d’analyse forensique de SANS bâtie sur la stack Elastic : ingestion de journaux et de flux NetFlow, puis investigation à travers des tableaux de bord Kibana.',
      tags: ['SOF-ELK', 'Elasticsearch', 'Logstash', 'Kibana', 'NetFlow'],
      tag: 'secure',
      status: 'pro',
      visual: 'dashboard',
      links: projectLinks.sofelk,
    },
    {
      title: 'Playbooks SOAR.',
      kicker: 'Automatisation SOC · Cortex XSOAR',
      description:
        '17 playbooks Cortex XSOAR versionnés en YAML : triage de phishing, blocage d’IP, réponse malware, MFA fatigue, voyage impossible… Chacun est documenté et validé contre le schéma de playbook de demisto-sdk.',
      tags: ['Cortex XSOAR', 'SOAR', 'YAML', 'demisto-sdk', 'Incident Response'],
      tag: 'secure',
      status: 'source-available',
      visual: 'flow',
      links: projectLinks.soar,
    },
    {
      title: 'Écosystème Contrôle Technique.',
      kicker: 'Secta · ACT Autosur France',
      description:
        'Plateforme complète, API, web et mobile, pour la gestion du contrôle technique automobile. Du schéma de base de données au pipeline de déploiement.',
      tags: ['NestJS', 'React', 'Ionic', 'PostgreSQL', 'Docker'],
      tag: 'build',
      status: 'pro',
      visual: 'devices',
      links: projectLinks.none,
    },
    {
      title: 'Sécurisation d’infrastructure.',
      kicker: 'Conseil de l’Europe',
      description:
        'Analyse de vulnérabilités, durcissement et conformité dans un environnement international à fort enjeu.',
      tags: ['Vulnerability Analysis', 'Risk Management', 'Compliance'],
      tag: 'break',
      status: 'pro',
      visual: 'shield',
      links: projectLinks.none,
    },
  ] as Project[],

  certifications: certificationsBase.map((c) => ({ ...c, date: c.date.fr })),

  navLinks: [
    { id: 'a-propos', label: 'À propos' },
    { id: 'skillfang', label: 'SkillFang' },
    { id: 'projets', label: 'Projets' },
    { id: 'competences', label: 'Compétences' },
    { id: 'parcours', label: 'Parcours' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ],

  /* Textes d'interface */
  ui: {
    intro: { skip: 'Passer' },
    nav: {
      cv: 'Télécharger le CV',
      home: 'Retour en haut de page',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      language: 'Langue',
    },
    hero: {
      aria: 'Présentation',
      announce: 'Nouveau : SkillFang est en ligne',
      contact: 'Me contacter',
      cv: 'Télécharger le CV',
      photoAlt: 'Ayman Mazroui, micro en main, sur scène devant un écran géant',
      line1: ['Je ', 'construis', ' des applications solides.'],
      line2: ['Puis j’essaie de les ', 'casser.'],
    },
    manifesto: { aria: 'Manifeste', label: 'Ma philosophie' },
    about: {
      eyebrow: 'À propos',
      title: ['Un développeur qui pense comme un ', 'attaquant.'],
      portraitAlt: "Portrait d'Ayman Mazroui",
      schoolYear: 'EPITECH, 4ᵉ année',
      languages: 'Langues',
      interests: 'Centres d’intérêt',
      available: 'Disponible.',
      availableText: 'Alternance & stage, dès maintenant.',
      availableCta: 'Discutons-en',
    },
    projects: {
      eyebrow: 'Projets',
      title: 'Ce que je construis',
      subtitle: 'Outils de sécurité au code public, un projet d’équipe en ligne et des missions en entreprise.',
      demo: 'Tester la démo',
      code: 'Voir le code',
      more: 'En savoir plus',
      status: {
        'open-source': 'Open source',
        'source-available': 'Code public',
        wip: 'En développement',
        pro: 'Projet professionnel',
        team: 'Projet d’équipe',
      },
      moreTitle: 'Plus de code sur GitHub.',
      moreText: 'Expérimentations, outils et projets EPITECH.',
      moreCta: 'Voir mon profil',
      visuals: {
        latentSource: 'exemple · disk.E01 · espace non alloué',
        latentCount: '1 284 enregistrements',
        latentRows: [
          'Ouverture de session RDP',
          'powershell.exe -enc JABz…',
          'Service installé : svc_upd',
          'Compte créé : backup$',
          'Journal d’audit effacé',
        ],
        soar: [
          'Alerte : email suspect',
          'Extraction des IOC (URL, IP, hash)',
          'Enrichissement réputation',
          'Verdict : malveillant ?',
          'Oui : bloquer l’IP, purger l’email',
          'Non : clôture faux positif',
          'Notification & escalade',
        ],
        valuation: {
          sample: 'Exemple fictif',
          bottle: 'Pauillac · 2015 · 75 cl',
          range: 'Fourchette estimée',
          price: '120 – 160 €',
          confidenceValue: '82 %',
          confidence: 'Confiance',
          liquidity: 'Liquidité',
          high: 'élevée',
          sales: 'ventes conclues comparables',
          rare: 'Cuvée rare · 2 ventes',
          insufficient: 'Données insuffisantes',
        },
      },
    },
    skills: {
      eyebrow: 'Compétences',
      title: ['Deux disciplines.', 'Un même niveau d’exigence.'],
      buildWord: 'Construire.',
      buildTitle: 'Développement full-stack',
      buildText:
        'Des API NestJS aux interfaces React et Ionic : des applications fiables, testées et déployées en continu.',
      breakWord: 'Casser.',
      breakTitle: 'Cybersécurité offensive & défensive',
      breakText:
        'Tests d’intrusion, analyse réseau et réponse à incidents : trouver la faille avant qu’un autre ne la trouve.',
      softTitle: 'Savoir-faire',
    },
    experience: {
      eyebrow: 'Parcours',
      title: ['De l’atelier', 'au Conseil de l’Europe.'],
      subtitle:
        'Quatre expériences, une même ligne directrice : construire des choses utiles, et les rendre sûres.',
      experience: 'Expérience',
      education: 'Formation',
      current: 'En cours',
    },
    certifications: {
      eyebrow: 'Certifications',
      title: ['Validé.', ' Pas seulement appris.'],
      subtitle: 'Des parcours pratiques sur TryHackMe, côté offensif comme défensif.',
      profile: 'Voir mon profil TryHackMe',
      rank: 'Top 2 % des joueurs TryHackMe',
    },
    contact: {
      eyebrow: 'Contact',
      title: ['Parlons de votre', 'prochain projet.'],
      subtitle: 'Alternance, stage ou collaboration : écrivez-moi, je réponds rapidement.',
      copy: 'Copier',
      copied: 'Copié',
      copyAria: "Copier l'adresse email",
      formTitle: 'Ou laissez-moi un message.',
      formText: 'Il m’arrive directement par email. Je réponds en général sous 48 h.',
      name: 'Nom',
      email: 'Email',
      message: 'Bonjour Ayman,',
      send: 'Envoyer le message',
      subject: 'Contact portfolio',
      newMessage: 'Nouveau message',
      sending: 'Envoi…',
      sentTitle: 'Message envoyé.',
      sentText: 'Merci ! Je reviens vers vous très vite.',
      sendAnother: 'Envoyer un autre message',
      errorText: 'L’envoi n’a pas abouti. Réessayez, ou écrivez-moi directement à',
      invalidEmail: 'Cette adresse email ne semble pas valide.',
      rateLimited: 'Trop de messages envoyés. Réessayez dans quelques minutes, ou écrivez-moi directement à',
    },
    footer: {
      madeIn: 'Conçu et développé à Strasbourg',
      top: 'Revenir en haut',
      linksAria: 'Liens de pied de page',
      privacy: 'Confidentialité',
    },
  },
}

export type Content = typeof fr

/* =============================================================================
 *  ENGLISH
 * ========================================================================== */
const en: Content = {
  meta: {
    title: 'Ayman Mazroui · DevSecOps Developer & Cybersecurity',
    description:
      'Portfolio of Ayman Mazroui, DevSecOps developer and cybersecurity student at EPITECH Strasbourg, creator of SkillFang. NestJS, React, pentesting, incident response.',
  },

  profile: {
    ...site,
    headline: 'DevSecOps Developer.',
    subheadline: 'Cybersecurity student at EPITECH Strasbourg.',
    tagline: 'I build robust full-stack applications, and I spend the other half of my time trying to break them.',
    location: 'Strasbourg, France',
    school: 'EPITECH Strasbourg',
    availability: 'Open to opportunities: apprenticeship & internship',
    bio: [
      'A 4th-year student at EPITECH Strasbourg, I’m a full-stack developer by day and a cybersecurity enthusiast around the clock. I love building solid products, from NestJS backends to React / Ionic interfaces, without ever losing sight of security.',
      'My time at the Council of Europe, within the Information Security team, taught me to think like an attacker in order to defend better: vulnerability analysis, risk management and compliance. Between projects, I train on CTF challenges and pentest labs.',
    ],
  },

  brand: {
    signature: ['Build.', 'Break.', 'Secure.'],
    motto: 'I build solid applications, then I try to break them.',
  },

  introLines: [
    { text: 'Hello.' },
    { text: 'I’m Ayman.' },
    { text: 'I build.', tone: 'build' },
    { text: 'I break.', tone: 'break' },
  ],

  manifesto:
    'I [design products] end to end, from NestJS backends to React interfaces. But a good product isn’t enough: it has to *hold up against an attacker.* So I learn to think like one, {to defend better.}',

  skillfang: {
    eyebrow: 'Featured',
    badge: 'New · Launched December 2026',
    title: ['Skill', 'Fang'],
    pitch: '100 cyber defense skills for Claude, Mistral and any MCP assistant.',
    text: 'A product I designed, built and shipped on my own. An AI assistant can triage an alert or review a config, as long as you don’t hand it the client’s name: each skill masks it on your machine before the assistant reads a file, then puts it back in the deliverable.',
    stats: [
      { value: '100', label: 'defensive skills, each with its script and test dataset' },
      { value: '0 / 851', label: 'fictional client values left readable in the latest build' },
      { value: '179', label: 'mask engine tests, replayed on every build' },
    ],
    pillars: [
      {
        icon: 'shield',
        title: 'A local mask',
        text: 'Names, domains, accounts and addresses become stable pseudonyms before anything is read, then come back in the report. Python, with no network imports.',
        tags: ['Python', 'Pseudonymisation'],
      },
      {
        icon: 'terminal',
        title: 'An MCP server',
        text: 'The assistant searches the 100 skills for the right one and loads it. The server rejects any query that looks like client data.',
        tags: ['MCP', 'Cloudflare Workers', 'TypeScript'],
      },
      {
        icon: 'shieldCheck',
        title: 'A build that proves it',
        text: 'Every demo is replayed under the mask: the catalog refuses to build if a single client value is left readable.',
        tags: ['CI', 'Tests', 'SHA-256'],
      },
      {
        icon: 'globe',
        title: 'A shop in 20 languages',
        text: 'React and Vite, payments through Polar, no account and no cookies.',
        tags: ['React', 'Vite', 'Polar'],
      },
    ],
    demo: {
      left: 'your machine',
      right: 'what the assistant reads',
      rows: [
        ['client', 'Banque Ostrelis', 'Client01'],
        ['host', 'PC-COMPTA-04', 'machine01'],
        ['account', 'm.durand', 'account01'],
        ['address', '198.51.100.14', '240.0.1.14'],
        ['domain', 'ostrelis.example', 'client01.invalid'],
      ],
      cmd: 'masque.py retablir report.md',
      result: 'report.clair.md: real values restored on your machine',
    },
    cta: 'Visit skillfang.com',
    status: 'Live · private code',
    note: 'Fictional sample data. Pseudonymisation, not anonymisation: the mapping table never leaves your machine.',
  },

  workbench: {
    eyebrow: 'On the workbench',
    title: ['On the workbench.', ' What doesn’t have its card yet.'],
    subtitle: 'Prototypes, team projects and tools in progress. The code is private or not ready to show yet: I’m happy to demo them in an interview.',
    items: [
      {
        tag: 'secure',
        status: 'In progress',
        title: 'Forensic readiness audit',
        text: 'Will Windows and Active Directory telemetry be enough to investigate on the day of the incident? The read-only, offline foundation is shipped and tested on 5 Python versions; the first checks are next.',
        stack: ['Python', 'Windows', 'Active Directory'],
      },
      {
        tag: 'break',
        status: 'Paused',
        title: 'E-invoicing API',
        text: 'EN 16931 validation and Factur-X generation for France’s reform, then a pentest of my own code: 7 fixes, including a high-severity flaw.',
        stack: ['FastAPI', 'PostgreSQL', 'Factur-X'],
      },
      {
        tag: 'build',
        status: 'Team',
        title: 'Urban sensor, simulated end to end',
        text: 'EPITECH team project: from ESP32-S3 firmware to the Next.js app, private by design (trimmed trips, k-anonymity), with ECDSA-signed hazard flags.',
        stack: ['C', 'BLE', 'FastAPI', 'Next.js'],
      },
      {
        tag: 'secure',
        status: 'Personal use',
        title: 'Voice assistant on Claude Code',
        text: 'For macOS, with fully local speech recognition, and designed against prompt injection: 40 documented threats, each tied to its tests.',
        stack: ['Python', 'Electron', 'LLM security'],
      },
      {
        tag: 'build',
        status: 'IoT module',
        title: 'ESP32 test bench',
        text: 'It flashes and checks all 15 firmware stages of an air-quality sensor on its own, on Windows, macOS and Linux: 15/15 on real hardware.',
        stack: ['ESP32', 'Python', 'PlatformIO'],
      },
    ],
  },

  privacy: {
    title: 'Privacy & legal notice',
    updated: 'Updated: December 2026',
    close: 'Close',
    sections: [
      {
        title: 'Publisher',
        text: 'Ayman Mazroui, in a personal capacity. Contact: aymanmazroui@proton.me.',
      },
      {
        title: 'Host',
        text: 'Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, United States. Like any host, it processes your IP address to serve pages and protect the site.',
      },
      {
        title: 'Audience measurement',
        text: 'Globatics (publisher: PENRA, Strasbourg, France) counts visits with no cookie and no persistent identifier. It receives the page viewed and its title, referrer, language, time zone, screen size, time on page, clicks (start of the clicked text, with digits and emails masked), scrolling, outbound links, form submission (never its content), errors and performance. Your IP address is only processed in memory and never stored; data is hosted in the European Union (Frankfurt). Legal basis: my legitimate interest in knowing the site’s audience. Retention: 25 months at most.',
      },
      {
        title: 'Contact form',
        text: 'Your name, email and message reach me by email through Resend, only so I can reply. The site keeps no copy; I keep our conversation for at most 3 years after the last message. Your IP address, held in memory for 10 minutes and never stored, is used to limit abusive sending. Legal basis: my legitimate interest in answering your request.',
      },
      {
        title: 'Transfers outside the EU',
        text: 'Vercel and Resend are based in the United States. These transfers are covered by the European Commission’s standard contractual clauses or by the EU–US Data Privacy Framework.',
      },
      {
        title: 'On your device',
        text: 'No cookies. Your browser only remembers the language you picked, that you saw the intro, and your opt-out from audience measurement if you choose it below. The Do Not Track signal is respected.',
      },
      {
        title: 'Your rights',
        text: 'Access, rectification, erasure, restriction, objection and portability: email me at the address above. You can also lodge a complaint with the CNIL (French data protection authority).',
      },
    ],
    optOut: 'Stop measuring my visits',
    optIn: 'Turn measurement back on',
    optedOut: 'Your visits are no longer measured in this browser: the script still loads but sends nothing.',
    optedIn: 'Audience measurement is active in this browser.',
  },

  stats: [
    { value: 2, suffix: '+', label: 'years of experience', hint: 'Dev & security' },
    { value: 3, suffix: '', label: 'public-code tools', hint: 'Portcullis · Latent · SOAR' },
    { value: 4, suffix: '', label: 'languages spoken', hint: 'FR · AR · EN · DE' },
    { value: 2028, suffix: '', label: 'EPITECH degree', hint: 'IT Expert (MSc level)' },
  ],

  languages: [
    { name: 'French', level: 'Native', percent: 100 },
    { name: 'Arabic', level: 'Native', percent: 100 },
    { name: 'English', level: 'Fluent', percent: 85 },
    { name: 'German', level: 'Intermediate', percent: 55 },
  ],

  softSkills: ['Software architecture', 'Software quality', 'Information security', 'Problem solving'],

  interests: ['Cybersecurity', 'CTF challenges', 'Artificial Intelligence', 'Weight training'],

  experiences: [
    {
      role: 'Cybersecurity Intern: automation & incident response',
      type: 'Internship',
      org: 'Athéo Ingénierie',
      location: 'Strasbourg',
      period: '2025 - Present',
      current: true,
      description:
        'Blue Team / SOC mission: automating detection and incident response to make them faster and more reliable.',
      bullets: [
        'Designing automation playbooks (SOAR) and security API integrations.',
        'Incident response: triage, investigation and remediation.',
        'Threat modeling with MITRE ATT&CK.',
      ],
      stack: ['SOAR', 'Python', 'SIEM', 'Incident Response', 'MITRE ATT&CK', 'API'],
    },
    {
      role: 'Full Stack Developer',
      type: 'Part-time',
      org: 'Secta - ACT Autosur France',
      location: 'Strasbourg',
      period: 'Oct. 2025 - Present',
      current: true,
      description:
        'Building a complete ecosystem for vehicle roadworthiness testing: business API, web & mobile apps and deployment pipeline.',
      bullets: [
        'NestJS + PostgreSQL backend and React / Ionic frontend (web & mobile).',
        'Setting up and maintaining a GitLab CI/CD pipeline.',
        'Docker containerization and software quality.',
      ],
      stack: ['NestJS', 'React', 'Ionic', 'PostgreSQL', 'Docker', 'GitLab CI/CD'],
    },
    {
      role: 'Information Security Intern',
      type: 'Internship',
      org: 'Council of Europe',
      location: 'Strasbourg',
      period: 'Aug. - Dec. 2024',
      current: false,
      description:
        'Worked alongside cybersecurity and IT risk management experts within an international organisation.',
      bullets: [
        'Vulnerability analysis and study of security protocols.',
        'Data protection and regulatory compliance.',
        'Contributed to infrastructure hardening projects.',
      ],
      stack: ['Vulnerability Analysis', 'Risk Management', 'Compliance', 'Infrastructure'],
    },
    {
      role: 'Vehicle Inspection Intern',
      type: 'Internship',
      org: 'ACT Autosur',
      location: 'Strasbourg',
      period: '2023 - 2024',
      current: false,
      description:
        'First hands-on experience in vehicle roadworthiness testing, which led to my current collaboration with Secta.',
      bullets: [],
      stack: [],
    },
  ],

  education: [
    {
      degree: 'IT Expert & Software Engineering (MSc level)',
      school: 'EPITECH Strasbourg',
      location: 'Strasbourg',
      period: '2023 - 2028',
      description: 'Project-based software engineering program (5 years), focused on development & security.',
    },
    {
      degree: 'French Baccalauréat (high school diploma)',
      school: 'Institution Sainte-Clotilde',
      location: 'Strasbourg',
      period: '2021 - 2023',
      description: 'General baccalauréat, science track.',
    },
  ],

  projects: [
    {
      title: 'Portcullis.',
      kicker: 'Source-available · Python',
      description:
        'Security auditor for self-hosted infrastructure: it cross-checks your docker-compose files against the reverse proxy config to work out what each service really exposes (internal, LAN or Internet), then returns an A-to-F graded report with fixes as patches. 12 rules, 292 tests, 100% local by default.',
      tags: ['Python', 'Docker Compose', 'Traefik · Caddy · nginx', 'Trivy', 'DevSecOps'],
      tag: 'break',
      status: 'source-available',
      visual: 'terminal',
      links: projectLinks.portcullis,
    },
    {
      title: 'Prestige Bottles.',
      kicker: 'EPITECH project · Team of 6 · Live demo',
      description:
        'Wine cellar valuation built only on sales that actually closed: a price range, confidence and liquidity scores, and “insufficient data” below 3 comparable sales. I set up the CI/CD, the nonce-based CSP, Supabase accounts and brute-force protection, and own the sourced data pipeline.',
      tags: ['Next.js', 'NestJS', 'Supabase', 'OCR', 'GitHub Actions'],
      tag: 'build',
      status: 'team',
      visual: 'valuation',
      links: projectLinks.prestige,
    },
    {
      title: 'Latent.',
      kicker: 'Open source · Rust · In development',
      description:
        'DFIR tool aiming to rebuild the event logs an attacker wiped. Already working: read-only, hash-verified disk image access (E01, VMDK, VHDX, QCOW2, raw), parallel scanning and EVTX chunk carving, 105 tests. Template resolution and the confidence-graded timeline are in progress.',
      tags: ['Rust', 'DFIR', 'EVTX', 'MITRE T1070', 'E01 · VMDK · QCOW2'],
      tag: 'secure',
      status: 'wip',
      visual: 'timeline',
      links: projectLinks.latent,
    },
    {
      title: 'Investigating with SOF-ELK.',
      kicker: 'Athéo Ingénierie · Forensics',
      description:
        'Deployed and used SOF-ELK, the SANS forensic analysis platform built on the Elastic stack: ingesting logs and NetFlow data, then investigating through Kibana dashboards.',
      tags: ['SOF-ELK', 'Elasticsearch', 'Logstash', 'Kibana', 'NetFlow'],
      tag: 'secure',
      status: 'pro',
      visual: 'dashboard',
      links: projectLinks.sofelk,
    },
    {
      title: 'SOAR Playbooks.',
      kicker: 'SOC automation · Cortex XSOAR',
      description:
        '17 Cortex XSOAR playbooks versioned as YAML: phishing triage, IP blocking, malware response, MFA fatigue, impossible travel… Each one is documented and validated against the demisto-sdk playbook schema.',
      tags: ['Cortex XSOAR', 'SOAR', 'YAML', 'demisto-sdk', 'Incident Response'],
      tag: 'secure',
      status: 'source-available',
      visual: 'flow',
      links: projectLinks.soar,
    },
    {
      title: 'Vehicle Inspection Platform.',
      kicker: 'Secta · ACT Autosur France',
      description:
        'A complete platform, API, web and mobile, to manage vehicle roadworthiness testing. From the database schema to the deployment pipeline.',
      tags: ['NestJS', 'React', 'Ionic', 'PostgreSQL', 'Docker'],
      tag: 'build',
      status: 'pro',
      visual: 'devices',
      links: projectLinks.none,
    },
    {
      title: 'Infrastructure hardening.',
      kicker: 'Council of Europe',
      description: 'Vulnerability analysis, hardening and compliance in a high-stakes international environment.',
      tags: ['Vulnerability Analysis', 'Risk Management', 'Compliance'],
      tag: 'break',
      status: 'pro',
      visual: 'shield',
      links: projectLinks.none,
    },
  ],

  certifications: certificationsBase.map((c) => ({ ...c, date: c.date.en })),

  navLinks: [
    { id: 'a-propos', label: 'About' },
    { id: 'skillfang', label: 'SkillFang' },
    { id: 'projets', label: 'Projects' },
    { id: 'competences', label: 'Skills' },
    { id: 'parcours', label: 'Journey' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ],

  ui: {
    intro: { skip: 'Skip' },
    nav: {
      cv: 'Download CV',
      home: 'Back to top',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      language: 'Language',
    },
    hero: {
      aria: 'Introduction',
      announce: 'New: SkillFang is live',
      contact: 'Get in touch',
      cv: 'Download CV (FR)',
      photoAlt: 'Ayman Mazroui on stage, holding a microphone in front of a giant screen',
      line1: ['I ', 'build', ' solid applications.'],
      line2: ['Then I try to ', 'break them.'],
    },
    manifesto: { aria: 'Manifesto', label: 'My philosophy' },
    about: {
      eyebrow: 'About',
      title: ['A developer who thinks like an ', 'attacker.'],
      portraitAlt: 'Portrait of Ayman Mazroui',
      schoolYear: 'EPITECH, 4th year',
      languages: 'Languages',
      interests: 'Interests',
      available: 'Available.',
      availableText: 'Apprenticeship & internship, starting now.',
      availableCta: 'Let’s talk',
    },
    projects: {
      eyebrow: 'Projects',
      title: 'What I build',
      subtitle: 'Public-code security tools, a live team project and real-world missions.',
      demo: 'Try the demo',
      code: 'View code',
      more: 'Learn more',
      status: {
        'open-source': 'Open source',
        'source-available': 'Source-available',
        wip: 'In development',
        pro: 'Professional project',
        team: 'Team project',
      },
      moreTitle: 'More code on GitHub.',
      moreText: 'Experiments, tools and EPITECH projects.',
      moreCta: 'See my profile',
      visuals: {
        latentSource: 'sample · disk.E01 · unallocated space',
        latentCount: '1,284 records',
        latentRows: [
          'RDP logon',
          'powershell.exe -enc JABz…',
          'Service installed: svc_upd',
          'Account created: backup$',
          'Audit log cleared',
        ],
        soar: [
          'Alert: suspicious email',
          'Extract IOCs (URL, IP, hash)',
          'Reputation enrichment',
          'Verdict: malicious?',
          'Yes: block IP, purge email',
          'No: close as false positive',
          'Notify & escalate',
        ],
        valuation: {
          sample: 'Fictional sample',
          bottle: 'Pauillac · 2015 · 75 cl',
          range: 'Estimated range',
          price: '€120–160',
          confidenceValue: '82%',
          confidence: 'Confidence',
          liquidity: 'Liquidity',
          high: 'high',
          sales: 'comparable closed sales',
          rare: 'Rare cuvée · 2 sales',
          insufficient: 'Insufficient data',
        },
      },
    },
    skills: {
      eyebrow: 'Skills',
      title: ['Two disciplines.', 'One standard.'],
      buildWord: 'Build.',
      buildTitle: 'Full-stack development',
      buildText: 'From NestJS APIs to React and Ionic interfaces: reliable apps, tested and continuously deployed.',
      breakWord: 'Break.',
      breakTitle: 'Offensive & defensive security',
      breakText: 'Penetration testing, network analysis and incident response: finding the flaw before someone else does.',
      softTitle: 'Know-how',
    },
    experience: {
      eyebrow: 'Journey',
      title: ['From the workshop', 'to the Council of Europe.'],
      subtitle: 'Four experiences, one common thread: building useful things, and making them secure.',
      experience: 'Experience',
      education: 'Education',
      current: 'Current',
    },
    certifications: {
      eyebrow: 'Certifications',
      title: ['Proven.', ' Not just learned.'],
      subtitle: 'Hands-on TryHackMe paths, on both the offensive and defensive side.',
      profile: 'See my TryHackMe profile',
      rank: 'Top 2% of TryHackMe players',
    },
    contact: {
      eyebrow: 'Contact',
      title: ['Let’s talk about your', 'next project.'],
      subtitle: 'Apprenticeship, internship or collaboration: drop me a line, I reply quickly.',
      copy: 'Copy',
      copied: 'Copied',
      copyAria: 'Copy email address',
      formTitle: 'Or leave me a message.',
      formText: 'It lands straight in my inbox. I usually reply within 48 hours.',
      name: 'Name',
      email: 'Email',
      message: 'Hi Ayman,',
      send: 'Send message',
      subject: 'Portfolio contact',
      newMessage: 'New message',
      sending: 'Sending…',
      sentTitle: 'Message sent.',
      sentText: 'Thanks! I’ll get back to you very soon.',
      sendAnother: 'Send another message',
      errorText: 'Something went wrong. Please try again, or email me directly at',
      invalidEmail: 'This email address doesn’t look valid.',
      rateLimited: 'Too many messages sent. Please try again in a few minutes, or email me directly at',
    },
    footer: {
      madeIn: 'Designed and built in Strasbourg',
      top: 'Back to top',
      linksAria: 'Footer links',
      privacy: 'Privacy',
    },
  },
}

export const content: Record<Lang, Content> = { fr, en }
