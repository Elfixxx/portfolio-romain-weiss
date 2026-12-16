// Contenus du portfolio. Textes repris du site Framer, relus et resserrés.
// [À VALIDER] = à confirmer par Romain.
export const FILTERS = {
  1: ['Trame de points', 'HALFTONE DOT'],
  2: ['Mosaïque', 'PIXELATE 14'],
  3: ['Seuil + grain', 'THRESHOLD'],
  4: ['Carte de dégradé', 'GRADIENT MAP'],
  5: ['Verre en blocs', 'GLASS BLOCKS'],
  6: ['Bitmap', 'BITMAP 2BIT'],
};

export const EXPERTISES = [
  { id: 'ui', kind: 1, title: 'UI Design',
    text: "Des interfaces à direction artistique forte, qui donnent envie d'explorer un projet de bout en bout. Je maquette sur Figma et j'intègre vite sur Framer ou en code pour valider ce qui est réalisable." },
  { id: 'ux', kind: 4, title: 'UX Design',
    text: "Une méthode centrée sur l'utilisateur : enquête, veille, wireframes, tests. Je pars d'un problème réel avant de dessiner quoi que ce soit." },
  { id: 'nocode', kind: 2, title: 'No-code & intégration',
    text: "Framer, Three.js, HTML/CSS/JS : je livre des maquettes qui marchent vraiment, animations et 3D comprises, pas seulement des images." },
  { id: 'ia', kind: 3, title: 'IA & workflows',
    text: "J'utilise l'IA comme un outil exigeant, pas comme une béquille : agents, MCP, automatisations. Je l'enseigne aussi, en conférence." },
];

const I = (p, n, ext = 'jpg') => Array.from({ length: n }, (_, i) => `assets/img/${p}-${i + 1}.${ext}`);

export const PROJECTS = [
  {
    id: 'boostop', name: 'BOOSTOP', cat: 'web', tag: 'Site e-commerce · WebGL', year: '2026', kind: 2, featured: true,
    cover: 'assets/img/boostop-1.jpg?v=7', url: 'https://boostop-five.vercel.app/',
    pitch: "Une boisson énergisante fictive, un site où l'on appuie pour arrêter le temps.",
    info: { Services: 'Direction artistique, webdesign, WebGL', Client: 'Projet personnel (marque fictive)', Année: '2026', Rôle: 'DA, UI / UX, développement', Outils: 'Three.js / WebGL, Blender, Claude Code' },
    blocks: [
      ['Le défi', "Créer une marque de boisson énergisante de zéro et un site qui se souvienne. Pas une page produit de plus : une expérience qui fasse ressentir le produit avant même de le goûter."],
      ['L’idée', "Elle vient du nom : BOOST + STOP. On maintient le clic, le temps s'arrête, les fruits se figent en l'air ; on relâche, la canette décolle et une marée de couleur envahit l'écran. Le geste devient la signature de la marque."],
      ['La solution', "Une seule canette 3D en WebGL, présente de bout en bout et racontée en cinq actes. Quatre goûts (Sanguine, Yuzu, Glacier, Cerise), chacun avec son aplat de couleur franc et ses fruits rendus dans Blender à plusieurs profondeurs. Très peu de texte, de gros titres condensés, et une vraie boutique : composition de pack, abonnement, panier fonctionnel."],
      ['Le résultat', "Mon projet le plus abouti à ce jour : un site complet, en ligne, testé sur toutes les tailles d'écran, où l'interaction porte autant le message que le design."],
    ],
    media: I('boostop', 6).map(s => s + '?v=7'),
  },
  {
    id: 'memoire', name: 'Mémoire', cat: 'ia', tag: 'Outil IA local · Site', year: '2026', kind: 3, featured: true,
    cover: 'assets/img/memoire-site-1.jpg', url: 'https://memoire-site-sooty.vercel.app/',
    pitch: 'Un second cerveau local pour Claude : mes projets retrouvés en une question.',
    info: { Services: 'Outil IA, application, site vitrine', Client: 'Projet personnel', Année: '2026', Rôle: 'Conception, UI / UX, code', Outils: 'Claude Code, Python, SQLite, MCP, Rust' },
    blocks: [
      ['Le défi', "À chaque session, l'IA repart de zéro : elle relit des fichiers, refait des recherches et consomme des crédits pour retrouver ce qu'on avait déjà décidé. Je voulais lui donner une vraie mémoire, commune à tous mes outils."],
      ['Comment ça marche', "Mes sessions Claude, mes projets, mes notes et mon code sont indexés dans une base locale (SQLite, recherche plein texte). Claude y accède par un serveur MCP : il pose une question et reçoit des extraits courts au lieu de fichiers entiers. Autour : une fiche d'avancement par projet, l'ajout rapide d'une note avec « /m », une auto-amélioration qui transforme les erreurs d'une session en règles pour la suivante, et un tableau de bord qui montre l'activité des IA en direct."],
      ['Le site', "Une page de présentation noire, une seule couleur d'accent (bleu glacier), une grille fine à croix, des méduses en vidéo et de vrais écrans du produit : le terminal, l'interface, l'installation en trois étapes et les engagements de confidentialité."],
      ['Le résultat', "Claude reprend un projet en quelques secondes et lit un ou deux milliers de tokens au lieu de fouiller des dizaines de fichiers. Ce projet m'a appris à concevoir autour de l'IA : protocole MCP, hooks, gestion du contexte et des coûts."],
    ],
    media: [...I('memoire-site', 5), ...I('memoire', 5)],
  },
  {
    id: 'decathlon', name: 'Décathlon', cat: 'web', tag: 'Webdesign · Rebranding', year: '2026', kind: 1,
    cover: 'assets/img/decathlon-1.jpg', video: 'assets/vid/decathlon.mp4',
    pitch: 'Le drop trail premium de Décathlon, autour de trois produits.',
    info: { Services: 'Webdesign, rebranding', Client: 'Projet de groupe / travail personnel', Année: '2026', Rôle: 'UI / UX Design', Outils: 'Figma, Framer' },
    blocks: [
      ['Le défi', "Créer le drop d'une marque et lui donner une image premium. J'ai choisi Décathlon, avec un drop orienté trail : une refonte complète du site, épurée et élégante, construite autour de trois produits."],
      ['La solution', "Le site se concentre sur trois produits issus de trois marques partenaires : Hoka, Oakley et Osprey. L'expérience reste simple pour les amateurs comme pour les professionnels de la montagne, sans rien sacrifier au design."],
      ['Le résultat', "Des choix d'interface audacieux qui montrent la qualité de Décathlon et lui permettent de se démarquer le temps d'un drop, tout en mettant en avant trois marques haut de gamme."],
    ],
    media: ['assets/img/decathlon-1.jpg', 'assets/img/decathlon-2.png', 'assets/img/decathlon-3.jpg', 'assets/img/decathlon-4.png', 'assets/img/decathlon-5.jpg'],
  },
  {
    id: 'island', name: 'Dynamic Island', cat: 'apps', tag: 'App bureau · Rust', year: '2026', kind: 5,
    cover: 'assets/img/island-1.jpg',
    pitch: "La Dynamic Island de l'iPhone, en haut de l'écran Windows.",
    info: { Services: 'Application de bureau', Client: 'Projet personnel', Année: '2026', Rôle: 'UI / UX Design, code', Outils: 'Rust, WebView2, Claude Code' },
    blocks: [
      ['Le défi', "J'avais toujours plusieurs fenêtres ouvertes pour l'heure, la météo, la musique, et surtout pour savoir si mes sessions d'IA avaient fini ou attendaient mon accord. Je voulais tout voir d'un coup d'œil, sans quitter ce que je fais."],
      ['L’application', "Fermée, la barre affiche la musique ou la météo, l'heure et un point de couleur par session d'IA : vert quand elle travaille, orange quand elle attend, bleu quand elle a fini. Au survol, elle s'ouvre sur des onglets : accueil, sessions d'IA, téléchargements, une étagère où déposer fichiers, liens ou texte, et des réglages."],
      ['Le résultat', "Environ 1 Mo, en fond en permanence sur mon PC. J'y ai appris le Rust et les API de Windows (musique, alimentation, notifications), avec une interface web légère dans une fenêtre native."],
    ],
    media: I('island', 5),
  },
  {
    id: 'nisus', name: 'Nisus', cat: 'apps', tag: 'Dashboard · Monde 3D', year: '2026', kind: 4,
    cover: 'assets/img/nisus-1.jpg',
    pitch: 'Réviser et s’organiser pendant qu’un monde 3D grandit avec le travail.',
    info: { Services: 'Dashboard, application', Client: 'Projet personnel', Année: '2026', Rôle: 'UI / UX Design, IA, code', Outils: 'Figma, Claude Code, Three.js, VS Code, Obsidian' },
    blocks: [
      ['Le défi', "L'idée vient d'une expérience difficile avec l'apprentissage et la concentration. Je voulais aussi mener un projet de A à Z, en combinant mes compétences et un usage ciblé de l'IA."],
      ['Les phases', "D'abord la création : l'univers, les assets et le webdesign, presque entièrement sur Figma. Ensuite le développement, accéléré par l'IA et tenu par une organisation rigoureuse. Le cœur : un monde 3D aux biomes raccordés sans coupure, une eau animée, un éditeur pour poser, déplacer et effacer chaque élément, des sols peints au pinceau et un carnet qui range tout ce que l'on débloque."],
      ['Le résultat', "Le dashboard fonctionne et le monde tourne dans le navigateur : une trentaine de biomes (étang, fjord, clairière, jardin japonais…) fondus en un seul monde. Prochaine étape : la fluidité des grands mondes."],
    ],
    media: I('nisus', 5),
  },
  {
    id: 'streetquest', name: 'StreetQuest', cat: 'apps', tag: 'App mobile · UI / UX · Marketing', year: '2025', kind: 6,
    cover: 'assets/img/streetquest-1.jpg', video: 'assets/vid/streetquest.mp4',
    pitch: 'Des quêtes dans la rue pour redécouvrir le 2e arrondissement de Lyon.',
    info: { Services: 'Maquettage, UI / UX, marketing', Client: 'Projet de groupe, StreetQuest Lyon', Année: '2025', Rôle: 'Maquettage, UI / UX Design', Outils: 'Figma, Framer, Illustrator' },
    blocks: [
      ['Le défi', "Le 2e arrondissement de Lyon regorge de lieux, mais jeunes actifs, étudiants et touristes manquent de temps et d'idées. Imaginer un concept ludique qui pousse à explorer le quartier tout en soutenant les commerçants. Projet à quatre : marketing, DA, maquettage, développement."],
      ['La solution', "Une application de quêtes géolocalisées : missions dans la rue, classement entre joueurs et bons d'achat chez des partenaires. Une mascotte pingouin, une identité bleu et crème. J'ai pris en charge le maquettage : veille, analyse concurrentielle, wireframes, maquettes UX / UI sur Figma puis intégration sur Framer."],
      ['Le résultat', "De l'idée à la mise en place : identité, maquettes, plan marketing avec rétroplanning et budget estimé à 12 400 €, compte Instagram et première version de l'application en React Native."],
    ],
    media: I('streetquest', 5),
  },
  {
    id: 'lamp', name: 'Lamp', cat: 'web', tag: 'E-commerce · UI / UX · Code', year: '2026', kind: 4,
    cover: 'assets/img/lamp-1.jpg?v=2', url: 'https://lamp-inky.vercel.app/',
    pitch: 'Une boutique de lampes où un interrupteur allume tout le site.',
    info: { Services: 'UI / UX, e-commerce, développement', Client: 'Projet personnel (marque fictive)', Année: '2026', Rôle: 'DA, UI / UX, code', Outils: 'Figma, HTML / CSS / JS, Claude Code' },
    blocks: [
      ['Le défi', "Une marketplace où deux ateliers vendent douze lampes au même endroit. Une lampe se choisit pour sa lumière autant que pour sa forme : il fallait la montrer, et aider à choisir sans noyer l'utilisateur dans les filtres."],
      ['L’idée', "Un interrupteur en haut de l'écran (ou la touche L) : toutes les photos passent en fondu de la lampe éteinte à la lampe allumée, dans le même cadrage. On voit chaque luminaire le soir, dans son vrai usage, avant de l'acheter."],
      ['Le finder', "Inspiré du questionnaire de Vitra : les douze lampes sont à l'écran, cinq questions défilent (pièce, usage, emplacement, lumière, budget) et, à chaque réponse, les lampes qui collent grandissent au centre pendant que les autres s'effacent sur les côtés."],
      ['La solution', "Une allure éditoriale sombre (Geist, sections numérotées, beaucoup de vide), un catalogue filtrable, une fiche produit avec couleurs et caractéristiques, et un panier qui calcule la livraison offerte. Site statique codé à la main, testé en ordinateur et en téléphone, en ligne."],
    ],
    media: I('lamp', 5).map(s => s + '?v=2'),
  },
  {
    id: 'mesotes', name: 'Mésotès', cat: 'ia', tag: 'Pédagogie IA · Conférences', year: '2026', kind: 1,
    cover: 'assets/img/mesotes-1.jpg', url: 'https://mesotes.fr',
    pitch: 'Une plateforme libre pour apprendre l’IA avec recul, et des conférences.',
    info: { Services: 'Pédagogie IA, conférences, UI / UX', Client: 'Stage, formateur indépendant en IA', Année: 'Mai–juillet 2026 · conférence oct. 2026', Rôle: 'Pédagogie, UI / UX, présentation', Outils: 'Figma, FigJam, Google Stitch, Gemini, Claude' },
    blocks: [
      ['Le projet', "Deux mois de stage auprès de Vincent Grange, formateur indépendant en IA générative. Mésotès, « le juste milieu » en grec, est une plateforme pédagogique libre pour se former à l'IA sans la rejeter ni l'utiliser sans recul."],
      ['La pédagogie avant tout', "J'ai participé à une enquête en ligne sur le rapport du public à l'IA, puis structuré le site autour de ressources : activités guidées, comme Le Projecteur, un assistant de préparation à une certification, veille quotidienne et benchmark de dizaines d'outils. L'univers vaporwave répondait à la vision de mon maître de stage : j'ai posé la charte, le design system et des maquettes annotées."],
      ['Les conférences', "J'ai animé des conférences sur l'IA face à un amphithéâtre. Un bon projet part de l'écoute de son public, et la pédagogie compte autant que l'outil."],
    ],
    media: I('mesotes', 5),
  },
];

export const QUALITIES = [
  ['Exigence', "Je suis très précis et je remets beaucoup mon travail en question. Je vais jusqu'au dernier détail."],
  ['Polyvalence', "Spécialisé web, mais curieux de tout : je peux donner un avis éclairé sur des métiers voisins du mien."],
  ['Veille', "Je suis l'actualité du digital au quotidien et je m'appuie sur l'open source et un réseau de créateurs."],
];

export const PROCESS = [
  ['Analyse', "Je mesure ce que je peux apporter. Tous les projets ne sont pas pour moi, et savoir le dire est une force."],
  ['Comparaison', "Je m'attarde sur ma veille : une bibliothèque de sites accumulée avec le temps et un réseau de créateurs."],
  ['Réflexion', "Je reprends, je corrige, je recommence. Un premier jet n'est jamais perdu : c'est la base d'un résultat exigeant."],
  ['Création', "Je maquette, je prototype et j'intègre, en testant sur chaque écran jusqu'à ce que l'idée tienne. [À VALIDER]"],
];
