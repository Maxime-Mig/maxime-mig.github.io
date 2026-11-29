import type { ImageMetadata } from 'astro';
import type { Hue } from './hues';

import fcBoutique from '../assets/projects/fortune-cookie/boutique.png';
import fcCarnet from '../assets/projects/fortune-cookie/carnet.png';
import fcArbre from '../assets/projects/fortune-cookie/arbre-bonus.png';
import fcSucces from '../assets/projects/fortune-cookie/succes.png';
import ggReseaux from '../assets/projects/good-geek/page-reseaux.png';
import ggAgenda from '../assets/projects/good-geek/page-agenda.png';
import ggMaquettes from '../assets/projects/good-geek/maquette-resultat.png';
import btSalon from '../assets/projects/blindtest-generator/salon.png';
import btAccueil from '../assets/projects/blindtest-generator/accueil.png';
import btBuzzer from '../assets/projects/blindtest-generator/buzzer.png';
import btAToi from '../assets/projects/blindtest-generator/a-toi.png';
import tlCarte from '../assets/projects/terres-du-lion/carte.png';
import tlQuiz from '../assets/projects/terres-du-lion/stats-quiz.png';
import tlBoutique from '../assets/projects/terres-du-lion/stats-boutique.png';
import pxPartie from '../assets/projects/puissancex/partie.png';
import bsDeclinaisons from '../assets/projects/boutique-skins/declinaisons.png';
import bsCatalogue from '../assets/projects/boutique-skins/catalogue.png';
import bsStock from '../assets/projects/boutique-skins/stock.png';
import vcReparations from '../assets/projects/velocampus/reparations.png';
import vcEtat from '../assets/projects/velocampus/etat.png';
import pvOndes from '../assets/projects/pauvocodeur/formes-onde.png';
import fcLieux from '../assets/projects/fortune-cookie/lieux.jpg';
import fcAvantApres from '../assets/projects/fortune-cookie/avant-apres.jpg';
import ggEnvironnement from '../assets/projects/good-geek/environnement.png';
import ggSchemaLive from '../assets/projects/good-geek/schema-live.jpg';
import ggValidation from '../assets/projects/good-geek/validation.png';
import bsMcd from '../assets/projects/boutique-skins/mcd.png';
import bsPanier from '../assets/projects/boutique-skins/panier.png';
import bsChoix from '../assets/projects/boutique-skins/choix-declinaison.png';
import pxMenu from '../assets/projects/puissancex/menu-console.png';
import pxConsole from '../assets/projects/puissancex/partie-console.png';
import pvConsole from '../assets/projects/pauvocodeur/console.png';

// Extraits recopiés tels quels depuis les dépôts GitHub (voir le lien de chaque extrait).
import codeBuzz from './extraits/blindtest-buzz.txt?raw';
import codeQuiz from './extraits/terres-du-lion-score.txt?raw';
import codeConditionAI from './extraits/puissancex-decide.txt?raw';
import codePanier from './extraits/boutique-panier.txt?raw';
import codeBilan from './extraits/velocampus-bilan.txt?raw';
import codeEcho from './extraits/pauvocodeur-echo.txt?raw';

export type Category = 'jeu' | 'web' | 'donnees' | 'devops' | 'audio';

export const categoryLabels: Record<Category, string> = {
  jeu: 'Jeu vidéo',
  web: 'Web',
  donnees: 'Données',
  devops: 'DevOps et qualité',
  audio: 'Audio',
};

/**
 * Image d'un projet. Sur la page, les images sont numérotées dans l'ordre
 * (couverture, captures, figures commentées, documents). Dans les textes, [[id]] devient un lien « figure N ».
 */
export interface Shot {
  id?: string;
  src: ImageMetadata;
  alt: string;
  caption: string;
  /** Explications affichées juste sous la figure ; color reprend la couleur du cadre commenté. */
  notes?: { color?: string; text: string }[];
}

export interface Track {
  src: string;
  title: string;
  text: string;
}

export interface Project {
  slug: string;
  title: string;
  kind: string;
  categories: Category[];
  featured: boolean;
  period: string;
  setting: string;
  team: string;
  /** Une phrase sous le titre de la page. */
  tagline: string;
  /** Texte des cartes (accueil, liste des projets). */
  summary: string;
  /** Pour tout le monde : à quoi sert le projet et comment il s'est fait. */
  description: string[];
  features: string[];
  /** Seulement pour les projets à plusieurs : ce que j'ai fait, moi. */
  role?: { intro: string; items?: string[] };
  stack: string[];
  /** Petits récits : un titre court, puis ce qui bloquait et comment je m'en suis sorti. */
  challenges: { title: string; text: string }[];
  next?: string[];
  technical?: string[];
  links?: { label: string; href: string }[];
  linkNote?: string;
  /** Couleur du projet, sur sa page et dans les listes. */
  hue: Hue;
  cover?: Shot;
  /** Objet du jeu montré à la place de la capture (src/assets/objets). */
  objet?: string;
  gallery?: Shot[];
  /** Figures en grand, chacune avec ses notes collées dessous. */
  commented?: Shot[];
  /** Schémas, modèles de données, études : ce qui a servi à construire le projet. */
  documents?: Shot[];
  tracks?: Track[];
  /** Un vrai morceau de mon code, recopié du dépôt, avec le lien vers ces lignes. */
  code?: {
    text: string;
    file: string;
    href: string;
    lang: 'ts' | 'js' | 'java' | 'python';
    content: string;
  };
}

/** Dans l'ordre d'affichage. */
export const projects: Project[] = [
  {
    slug: 'fortune-cookie',
    hue: 'corail',
    title: 'Fortune Cookie',
    kind: 'Projet personnel',
    categories: ['jeu'],
    featured: true,
    period: 'Depuis août 2026, en cours',
    setting: 'Futur premier jeu du studio que je monte pendant ma dernière année de BUT',
    team: 'Seul pour le code, avec de l\'aide pour l\'apparence du jeu',
    tagline: 'Le jeu que je développe en ce moment : on casse des fortune cookies, et le papier trouvé dedans change un peu la partie.',
    summary:
      'Jeu incrémental en 3D que je code seul avec Godot 4. On casse des cookies pour s\'acheter des outils de plus en plus absurdes, jusqu\'au trou noir. Pas encore terminé.',
    description: [
      'C\'est le projet sur lequel je passe le plus de temps, et il n\'est pas fini. « Fortune Cookie » est un nom de travail, le vrai titre viendra plus tard.',
      'Des fortune cookies attendent sur une table ([[table]]). Chaque cookie cassé rapporte des pièces et libère un papier, qui peut aider le joueur, le gêner, ou ne rien faire du tout. Les pièces servent à acheter de quoi casser plus vite. On commence avec un doigt, puis viennent les baguettes et le rouleau à pâtisserie. Beaucoup plus tard, on lance un dauphin ou un trou noir sur la table.',
      'Quand la partie n\'avance plus, le rebirth remet tout à zéro contre des bonus qui restent d\'une partie à l\'autre ([[arbre]]). J\'écris tout le code, le game design et l\'équilibrage. Pour l\'apparence du jeu, d\'autres personnes m\'aident, et les traductions sont faites par IA.',
      'Il sortira sur Steam, sans publicité ni microtransaction dans le jeu. Avant la première ligne de code, une étude de marché m\'a servi surtout à avoir une idée du prix, mais que je n\'ai pas encore retenu le prix final. Il n\'y a encore ni démo ni date de sortie, mais j\'aimerais le sortir vers mars ou avril 2027.',
    ],
    features: [
      'Une table en 3D où l\'on casse les cookies avec les clics',
      'Pour l\'instant 8 sortes de cookies, du doré au fossile, qui réagissent différemment',
      'Plusieurs outils, chacun avec ses améliorations',
      'Plus de 200 papiers de fortune, bons ou mauvais, et quelques-uns sans conséquence',
      'Plusieurs lieux avec leurs propres règles, de la cuisine au bloc opératoire ([[lieux]])',
      'Rebirth et arbre de bonus permanents ([[arbre]])',
      'Une boutique en forme de ticket de caisse ([[table]]), un carnet pour l\'histoire ([[carnet]]) et une liste de succès ([[succes]])',
      'Plusieurs sauvegardes, et, pour l\'instant, le jeu est en français, en anglais et en chinois simplifié',
    ],
    stack: ['Godot 4', 'GDScript', 'Blender', 'GodotSteam', 'Steamworks', 'Git et GitHub'],
    challenges: [
      {
        title: 'Rendre le jeu beau',
        text: 'C\'est là que j\'ai le plus de mal. Faire marcher le jeu, je sais faire ; le rendre agréable à regarder me demande beaucoup plus d\'efforts. La [[avant-apres]] montre la même table avant et après la refonte des modèles. J\'ai donc demandé de l\'aide à d\'autres personnes pour m\'aider dans cette partie.',
      },
      {
        title: 'Viser le cookie, pas la table',
        text: 'Les cookies sont en 3D et pas vraiment ronds. Au début, le clic était calculé sur le plan de la table : en visant le bord d\'un cookie, on tapait souvent à côté. Maintenant, la zone de clic suit le volume de chaque cookie.',
      },
      {
        title: 'Ne pas dépendre de Steam',
        text: 'Je voulais pouvoir lancer le jeu sans Steam, pour le tester vite et peut-être le vendre ailleurs un jour. Tout ce qui touche à Steam passe par un petit autoload, SteamBridge. Si le module GodotSteam n\'est pas là, ses appels ne font rien, et les succès débloqués attendent que Steam revienne.',
      },
      {
        title: 'Trouver le bon prix',
        text: 'Je suis parti de jeux qui ressemblent au mien pour estimer les ventes selon le prix, puis ce qu\'il reste une fois payés la part de Steam, la TVA et les remboursements. Aujourd\'hui, je vise un prix entre 4,99 € et 9,99 € au plus.',
      },
      {
        title: 'Tester l\'équilibrage sans y passer la journée',
        text: 'Pour savoir si la progression tient la route, il faut jouer longtemps, et tout recommencer après chaque réglage. J\'ai écrit un joueur automatique qui fait une partie en accéléré : il clique, achète, lit les papiers, fait des rebirths et prend des captures.',
      },
    ],
    next: [
      'Créer la page Steam et une démo, puis faire tester le jeu à des joueurs.',
      'Le sortir vers mars ou avril 2027 avec mon studio, puisque j\'ai obtenu le statut d\'étudiant-entrepreneur.',
      'Ensuite, un deuxième jeu : un RPG roguelite en 2D, jouable à plusieurs.',
    ],
    technical: [
      'Godot 4.7 et GDScript typé, une scène par élément d\'interface.',
      'Les données du jeu (cookies, outils, lieux, papiers, succès, bonus) sont dans des fichiers JSON, les textes dans des CSV de traduction.',
      'GodotSteam est appelé par Engine.get_singleton, donc le projet compile même sans le module.',
      'Une branche et une pull request par fonctionnalité, même seul, pour garder un historique lisible.',
    ],
    linkNote: 'Dépôt privé',
    cover: {
      id: 'table',
      src: fcBoutique,
      alt: 'Capture du jeu Fortune Cookie : une table avec des cookies et la boutique ouverte en forme de ticket de caisse',
      caption: 'La table de jeu. La boutique sort d\'un tiroir, en forme de ticket de caisse.',
    },
    gallery: [
      {
        id: 'lieux',
        src: fcLieux,
        alt: 'Quatre tables de jeu dans des décors différents : cuisine, pique-nique, casino et autel violet',
        caption: 'Quatre des sept lieux : la cuisine, le pique-nique, le casino et l\'autel de la diseuse de bonne aventure.',
      },
      {
        id: 'avant-apres',
        src: fcAvantApres,
        alt: 'La table d\'opération du jeu coupée en deux : à gauche les anciens modèles sur fond uni, à droite les nouveaux avec le décor du bloc',
        caption: 'La table d\'opération coupée en deux. À gauche, mes premiers modèles ; à droite, ceux refaits en novembre, avec le décor autour de la table.',
      },
      {
        id: 'carnet',
        src: fcCarnet,
        alt: 'Carnet d\'histoire à spirale ouvert sur deux pages',
        caption: 'Le carnet d\'histoire, un chapitre par double page.',
      },
      {
        id: 'arbre',
        src: fcArbre,
        alt: 'Arbre des bonus de rebirth en forme de fortune cookies reliés entre eux',
        caption: 'L\'arbre des bonus de rebirth. Une bulle explique chaque bonus au survol.',
      },
      {
        id: 'succes',
        src: fcSucces,
        alt: 'Page des succès du jeu, rangés par thème dans le carnet',
        caption: 'Les succès, rangés par thème.',
      },
    ],
  },
  {
    slug: 'stage-good-geek',
    hue: 'soleil',
    title: 'Stage chez Good Geek',
    kind: 'Stage de 2e année',
    categories: ['web'],
    featured: true,
    period: '7 avril – 5 juin 2026 (9 semaines)',
    setting: 'Good Geek, boutique de pop culture : figurines, cartes à collectionner, mangas, occasion',
    team: 'Seul sur le site, suivi par la responsable informatique, dans une équipe de 3 personnes',
    tagline: 'Mon stage de deuxième année : neuf semaines pour créer, seul, le site d\'une boutique de pop culture sur WordPress.',
    summary:
      'Pendant mon stage, j\'ai créé seul le site d\'actualités d\'une boutique de pop culture, sur WordPress. Il signale même quand la boutique est en live sur Twitch ou YouTube.',
    description: [
      'Good Geek vend des figurines, des cartes à collectionner, des mangas, des produits d\'occasion, et d\'autre produit pop culture / culture geek. La boutique avait déjà un site pour vendre en ligne. Il lui manquait un endroit pour annoncer ses événements, publier ses actualités et ses vidéos, et renvoyer vers ses réseaux.',
      'Ma mission de départ portait sur le site de vente. Ses fichiers ne se transféraient pas correctement, alors l\'équipe a changé de plan : un nouveau site, avec un thème WordPress que j\'ai écrit de zéro ([[poste]]).',
      'J\'ai d\'abord dessiné les maquettes à partir de ce que l\'équipe attendait ([[maquettes]]). Je les ai ensuite intégrées page par page, en montrant où j\'en étais pour faire valider chaque étape ([[validation]]).',
    ],
    features: [
      'Pages d\'accueil, d\'actualités, d\'agenda, de vidéos et de réseaux',
      'Un voyant « en direct » dans l\'en-tête quand la boutique streame sur Twitch ou YouTube ([[reseaux]])',
      'Des boosters à ouvrir sur l\'accueil, comme un paquet de cartes, pour découvrir des articles',
      'Un éditeur de boosters dans l\'administration, avec aperçu en direct',
      'Un agenda en frise, où chaque événement ressemble à un billet ([[agenda]])',
      'Des champs à remplir pour que l\'équipe change ses pages sans toucher au code',
      'Un affichage qui s\'adapte du téléphone au grand écran',
    ],
    role: {
      intro: 'J\'étais le seul développeur du site, de la première réunion aux dernières corrections. J\'ai :',
      items: [
        'découpé les demandes de l\'équipe en tâches, rangées par priorité',
        'fait les maquettes, puis repris ce qui ne convenait pas ([[maquettes]])',
        'écrit le thème en PHP, CSS et JavaScript, avec ses réglages dans l\'administration ([[poste]])',
        'relié le site sur Twitch et YouTube ([[schema-live]])',
        'présenté l\'avancement à l\'équipe et fait les corrections demandées ([[validation]])',
      ],
    },
    stack: ['WordPress', 'PHP', 'JavaScript', 'CSS', 'API Twitch', 'API YouTube Data', 'XAMPP'],
    challenges: [
      {
        title: 'La page multimédia',
        text: 'Elle devait mélanger des vidéos, des images et des articles qui n\'ont pas du tout le même format (vidéo, image, article, ...). J\'ai fixé des règles de placement selon la catégorie de chaque contenu et ce qu\'il a sous la main (une image, un extrait). Quand il manque quelque chose, un affichage de secours prend le relais.',
      },
      {
        title: 'Le voyant de live',
        text: 'Twitch et YouTube ne répondent pas du tout de la même façon. Je ramène les deux réponses au même format, et au moindre souci (identifiant absent, requête trop lente, réponse bizarre) le voyant affiche « hors ligne ». Le résultat reste en cache 30 secondes : sans ça, chaque visite aurait appelé les deux API. La [[schema-live]] résume le principe.',
      },
      {
        title: 'Découvrir WordPress en même temps',
        text: 'Je n\'avais jamais touché à WordPress avant le stage. J\'ai commencé par les pages les plus simples pour comprendre les modèles de page. Avec le recul, j\'aurais dû essayer plus tôt les parties plus importante et complexe.',
      },
    ],
    technical: [
      'Requêtes avec WP_Query, données des articles avec get_post_meta, get_the_category et get_the_post_thumbnail_url.',
      'Toutes les sorties passent par esc_html, esc_url ou esc_attr.',
      'Twitch : jeton d\'application demandé avec les identifiants, puis appel sur la chaîne. YouTube : clé d\'API et identifiant de chaîne, pour chercher un direct en cours.',
      'Développement en local sous XAMPP, tests sur plusieurs navigateurs et tailles d\'écran.',
    ],
    linkNote: 'Le code appartient à l\'entreprise, je ne peux montrer que des captures.',
    cover: {
      id: 'reseaux',
      src: ggReseaux,
      alt: 'Page Réseaux du site Good Geek avec l\'indicateur de live « hors ligne » dans l\'en-tête',
      caption: 'La page Réseaux. En haut à droite, le voyant de live indique « hors ligne ».',
    },
    commented: [
      {
        id: 'maquettes',
        src: ggMaquettes,
        alt: 'Comparaison entre mes maquettes et les pages développées pour les pages Réseaux et Agenda',
        caption: 'Mes maquettes face aux pages développées, pour les pages Réseaux et Agenda.',
        notes: [
          {
            color: '#a349a4',
            text: 'Les **traits violets** découpent la figure : la maquette à gauche, le résultat à droite, et une ligne par page.',
          },
          {
            text: 'La structure n\'a pas bougé : même en-tête, même bandeau de titre, mêmes cartes de réseaux et même frise pour l\'agenda.',
          },
          {
            text: 'Les contenus se sont précisés. Les « Description » de la maquette sont devenues de vrais textes, et les logos en couleur des icônes jaunes, aux couleurs de Good Geek.',
          },
          {
            text: 'Dans l\'agenda, la case image de chaque événement a laissé la place à un talon avec la date, comme sur un billet ([[agenda]]). Le mot « LIVE » de l\'en-tête est devenu le voyant de live.',
          },
        ],
      },
      {
        id: 'agenda',
        src: ggAgenda,
        alt: 'Page Agenda du site Good Geek : frise verticale d\'événements présentés comme des billets',
        caption: 'L\'agenda : chaque événement est présenté comme un billet.',
        notes: [
          {
            text: 'La partie noire donne le titre, un résumé, le lieu, et deux boutons : ajouter l\'événement à son agenda ou lire l\'article.',
          },
          {
            text: 'Le talon jaune donne le jour, puis l\'heure de début et de fin. Les billets alternent de chaque côté de la frise, dans l\'ordre des dates.',
          },
          {
            text: 'Chaque événement se remplit dans l\'administration, avec des champs prévus pour : l\'équipe n\'a pas besoin de toucher au code.',
          },
        ],
      },
      {
        id: 'poste',
        src: ggEnvironnement,
        alt: 'Tableau de bord WordPress, panneau XAMPP avec Apache et MySQL lancés, et fichiers du thème dans VS Code',
        caption: 'Mon poste pendant le stage, avec le tableau de bord WordPress en fond.',
        notes: [
          {
            color: '#26e600',
            text: '**Cadre vert** : XAMPP, avec Apache et MySQL lancés. Pendant tout le stage, le site tournait en local sur mon poste.',
          },
          {
            color: '#e61b1b',
            text: '**Cadre rouge** : les fichiers du thème dans VS Code. Le CSS et le JavaScript sont rangés dans `assets`, et chaque partie du site a son fichier PHP dans `inc` : `live-status.php` pour le voyant de live, `events.php` pour l\'agenda, `multimedia-page.php` pour la page multimédia.',
          },
        ],
      },
      {
        id: 'schema-live',
        src: ggSchemaLive,
        alt: 'Schéma : le site interroge les API YouTube et Twitch ; si un live est en cours il est mis en avant, sinon rien ne change',
        caption: 'Mon schéma du voyant de live, à lire de gauche à droite.',
        notes: [
          {
            color: '#18b067',
            text: '**Site** puis **Requête via API** : le site demande à YouTube et à Twitch si la boutique est en direct.',
          },
          {
            color: '#fa843c',
            text: '**YouTube** et **Twitch** sont interrogés chacun de leur côté, avec leurs propres identifiants.',
          },
          {
            color: '#8558e6',
            text: '**Réponse API** : les deux réponses n\'ont pas le même format, je les ramène à une seule réponse, oui ou non.',
          },
          {
            color: '#4aabe0',
            text: '**Si oui**, le live est mis en avant sur le site (boîte jaune). **Si non**, rien ne change et le voyant reste sur « hors ligne » ([[reseaux]]).',
          },
        ],
      },
      {
        id: 'validation',
        src: ggValidation,
        alt: 'Schéma du cycle de validation : version présentée, contrôle du résultat, modifications si ce n\'est pas conforme, puis validation',
        caption: 'Comment une page était validée avec l\'équipe.',
        notes: [
          {
            color: '#2142d7',
            text: '**Version présentée** : je montrais une page ou une fonctionnalité dès qu\'elle était assez avancée.',
          },
          {
            color: '#ffcc00',
            text: '**Contrôle du résultat** : pendant la présentation, l\'équipe regardait si le besoin était respecté, si les informations étaient faciles à trouver, si le style collait à Good Geek, si la navigation était claire et si les contenus se modifiaient dans WordPress.',
          },
          {
            color: '#b541d6',
            text: '**Résultat conforme ?** Si oui, la page était validée (cadre vert).',
          },
          {
            color: '#d42a2a',
            text: 'Si non, je corrigeais le style, le contenu ou le fonctionnement (cadre rouge), puis on refaisait une vérification (cadre gris), jusqu\'à la validation.',
          },
        ],
      },
    ],
  },
  {
    slug: 'terres-du-lion',
    hue: 'menthe',
    title: 'Terres du Lion',
    kind: 'Projet universitaire, 2e année',
    categories: ['web', 'donnees'],
    featured: true,
    period: 'Septembre 2025 – avril 2026',
    setting: 'Projet universitaire de 2e année, à l\'IUT Nord Franche-Comté',
    team: 'Équipe de 5 étudiants',
    tagline: 'L\'application web d\'un événement médiéval, pour les visiteurs comme pour les exposants. Faite à cinq en deuxième année.',
    summary:
      'Application web d\'un événement médiéval, faite à cinq en sept mois. J\'y ai écrit les quiz, les statistiques et tout ce qui touche au compte.',
    description: [
      'Sur un événement médiéval, les visiteurs (on les appelle les aventuriers) doivent trouver les lieux, réserver des animations et acheter dans les échoppes. L\'application leur donne une carte, des quêtes et une boutique. Les prestataires y gèrent leurs produits et leurs événements, et les administrateurs gardent un œil sur le tout.',
      'Nous étions cinq sur le même dépôt, chacun avec ses services. Le front est en Vue 3, l\'API en Express et TypeScript, avec Prisma et MySQL.',
    ],
    features: [
      'Carte des lieux et des événements, faite avec Leaflet ([[carte]])',
      'Quêtes avec leur progression, et des quiz',
      'Échoppes, panier, commande et retrait avec un QR code',
      'Réservation d\'événements, avec des infos comme l\'accès PMR ou un point d\'eau',
      'Un espace pour chaque rôle : aventurier, prestataire, administrateur',
      'Interface en français et en anglais, API documentée avec Swagger',
    ],
    role: {
      intro: 'Les parties que j\'ai écrites :',
      items: [
        'le service de quiz et ses statistiques ([[stats-quiz]]), dont le calcul du score montré dans [[code]]',
        'les statistiques de la boutique ([[stats-boutique]]), des utilisateurs et des lieux, puis la refonte des statistiques globales',
        'la gestion du compte (mot de passe, e-mail, nom) et le mot de passe oublié, avec un e-mail de réinitialisation',
        'les événements, leurs types et leurs caractéristiques',
        'le service de contact, une partie des traductions, la documentation Swagger et l\'équilibrage de l\'économie du site',
      ],
    },
    stack: ['Vue 3', 'TypeScript', 'Pinia', 'Tailwind CSS', 'Node.js', 'Express', 'Prisma', 'MySQL', 'Swagger', 'Nx', 'Docker', 'Trello'],
    challenges: [
      {
        title: 'Cinq sur le même dépôt',
        text: 'On avançait par sprints de deux semaines. Chaque sprint commençait par une réunion où l\'on se répartissait les tâches, suivies ensuite sur Trello. Pour ne pas se marcher dessus, chacun avait ses services dans l\'API, et chaque fonctionnalité sa branche, fusionnée une fois finie. Un mode « mock » remplaçait l\'API par de fausses données : on pouvait avancer sur le front sans lancer le back-end.',
      },
      {
        title: 'Toucher au compte sans risque',
        text: 'Changer de mot de passe ou d\'e-mail ne doit marcher que pour la bonne personne. Un middleware vérifie l\'utilisateur connecté avant chaque route du compte. Pour un mot de passe oublié, on reçoit un e-mail de confirmation.',
      },
      {
        title: 'Des statistiques pour chacun',
        text: 'L\'API fait les calculs, l\'affichage dépend du rôle. Un prestataire voit ses ventes et ses événements, un administrateur voit tout le site.',
      },
    ],
    technical: [
      'Monorepo Nx : front Vue 3 (Vite, Pinia, Tailwind CSS 4) et API Express en TypeScript.',
      'Prisma avec MySQL, la base tourne dans Docker Compose. Des scripts de seed remplissent les données de démonstration.',
      'Authentification par jeton, mots de passe hachés, routes du compte protégées par un middleware.',
      'Documentation de l\'API avec Swagger UI.',
    ],
    links: [{ label: 'Dépôt GitHub', href: 'https://github.com/gh-Constant/SAE_Project_BUT2' }],
    cover: {
      id: 'carte',
      src: tlCarte,
      alt: 'Carte isométrique de Terres du Lion : château, village, forêt et repères des lieux',
      caption: 'La carte de l\'événement, avec les échoppes et les services.',
    },
    gallery: [
      {
        id: 'stats-quiz',
        src: tlQuiz,
        alt: 'Statistiques des quiz côté administrateur : nombre de quiz, de tentatives et score moyen',
        caption: 'Les statistiques des quiz, ma partie. Les chiffres sont des données de démonstration.',
      },
      {
        id: 'stats-boutique',
        src: tlBoutique,
        alt: 'Statistiques de la boutique côté administrateur : commandes, chiffre d\'affaires et panier moyen',
        caption: 'Les statistiques de la boutique, sur les mêmes données de démonstration.',
      },
    ],
    code: {
      text: 'Le calcul du score quand un aventurier termine un quiz. Une question ne rapporte un point que si le joueur a coché toutes les bonnes réponses, et aucune autre.',
      file: 'backend/src/services/quizService.ts',
      href: 'https://github.com/gh-Constant/SAE_Project_BUT2/blob/186e5caaf77bec789c3d5e4c2e141e65bdf771f2/backend/src/services/quizService.ts#L369-L401',
      lang: 'ts',
      content: codeQuiz,
    },
  },
  {
    slug: 'puissancex',
    hue: 'ciel',
    title: 'PuissanceX',
    kind: 'Projet universitaire, 1re année',
    categories: ['jeu'],
    featured: true,
    period: 'Avril – juin 2025',
    setting: 'Projet universitaire de 1re année, à l\'IUT Nord Franche-Comté',
    team: 'Équipe de 5 étudiants',
    tagline: 'Un Puissance 4 où l\'on choisit la taille de la grille et le nombre de jetons à aligner, avec des IA à affronter.',
    summary:
      'Puissance 4 réglable, en Java, fait à cinq. J\'ai écrit ConditionAI, une IA qui gagne dès qu\'elle peut et bloque l\'adversaire sinon.',
    description: [
      'Le jeu reprend le Puissance 4, mais on règle la grille, le nombre de jetons à aligner, le mode de jeu et la difficulté. On peut jouer à deux, contre l\'ordinateur, ou regarder deux IA s\'affronter.',
      'Il est écrit en Java avec une architecture MVC, sur Boardifier, le framework imposé par le sujet. Il s\'est d\'abord joué en console ([[console]]), puis avec une interface JavaFX ([[partie]]). Le sujet demandait deux IA qui raisonnent différemment. Tout le groupe a travaillé sur la première, un Minimax avec heuristiques ; la seconde, ConditionAI, je l\'ai écrite seul. Une troisième joue au hasard.',
    ],
    features: [
      'Humain contre humain, humain contre IA, IA contre IA',
      'Taille de la grille et nombre de jetons à aligner au choix ([[menu]])',
      'IA Minimax avec heuristiques',
      'ConditionAI, l\'IA à règles que j\'ai écrite',
      'Tests unitaires avec JUnit 5',
    ],
    role: {
      intro: 'J\'ai écrit ConditionAI en entier, et participé avec le reste du groupe au Minimax.',
    },
    stack: ['Java 17', 'JavaFX', 'Maven', 'JUnit 5', 'Boardifier'],
    challenges: [
      {
        title: 'Deux IA qui ne raisonnent pas pareil',
        text: 'Le Minimax explore beaucoup de coups avant de jouer. ConditionAI passe des règles dans un ordre fixe ([[code]]), sur une copie simplifiée du plateau : gagner si c\'est possible, sinon bloquer le coup gagnant de l\'adversaire, sinon jouer un coup utile. Elle bat l\'IA qui joue au hasard ([[partie]]), mais face à un Minimax bien réglé, elle perd. Je les ai surtout fait s\'affronter pour vérifier que le Minimax marchait correctement.',
      },
    ],
    technical: [
      'Ordre des règles de ConditionAI : gagner, bloquer l\'adversaire, ne pas lui offrir le coup suivant, aligner trois jetons, jouer au centre, et en dernier recours jouer au hasard.',
      'La classe SimplifyBoard copie le plateau dans un tableau. On peut y essayer un coup sans toucher à la partie en cours.',
    ],
    links: [{ label: 'Dépôt GitHub', href: 'https://github.com/gh-Constant/SAE_PuissanceX' }],
    cover: {
      id: 'partie',
      src: pxPartie,
      alt: 'Plateau de PuissanceX : cinq jetons jaunes alignés sur la même ligne, entourés de jetons rouges',
      caption: 'Une partie à cinq jetons à aligner. ConditionAI (en jaune) vient de battre l\'IA qui joue au hasard.',
    },
    gallery: [
      {
        id: 'menu',
        src: pxMenu,
        alt: 'Menu du jeu dans un terminal : réglages en cours, puis les choix Start Game, Change Game Mode, Change Board Size, Change Win Condition et Exit',
        caption: 'Le menu de la version console. On y choisit le mode de jeu, les IA, la taille de la grille et le nombre de jetons à aligner.',
      },
      {
        id: 'console',
        src: pxConsole,
        alt: 'Grille de dix colonnes dessinée en caractères dans un terminal, avec des jetons rouges et jaunes',
        caption: 'Une partie en console, avant l\'interface JavaFX. Le joueur tape le numéro de la colonne où il joue.',
      },
    ],
    code: {
      text: 'La méthode qui choisit le coup de ConditionAI. Les règles passent dans l\'ordre, et la première qui trouve une colonne décide.',
      file: 'src/main/java/control/ai/ConditionAI.java',
      href: 'https://github.com/gh-Constant/SAE_PuissanceX/blob/421e5b4a798ef305e199be1d6bb529ea8fdab152/src/main/java/control/ai/ConditionAI.java#L25-L91',
      lang: 'java',
      content: codeConditionAI,
    },
  },
  {
    slug: 'boutique-skins',
    hue: 'soleil',
    title: 'Boutique de skins',
    kind: 'Projet universitaire, 1re année',
    categories: ['web', 'donnees'],
    featured: false,
    period: 'Janvier – avril 2025',
    setting: 'Projet universitaire de 1re année, autour des bases de données, du web et de la gestion de projet',
    team: 'Équipe de 4 étudiants',
    tagline: 'Une boutique en ligne de skins Counter-Strike, construite de la base de données jusqu\'aux pages.',
    summary:
      'Boutique en ligne de skins Counter-Strike, en Flask et MySQL, faite à quatre. J\'ai fait le catalogue, le panier, les déclinaisons et une part de l\'administration.',
    description: [
      'Il fallait monter une boutique en ligne en partant de rien : d\'abord le modèle de données, avec le MCD ([[mcd]]) puis le MLD, ensuite le site. Le cœur du sujet, c\'étaient les déclinaisons : un même article en plusieurs versions, chacune avec son prix et son stock.',
      'La nôtre vend des skins de Counter-Strike. C\'est le choix du groupe, qui y jouait ; moi pas vraiment, mais le sujet m\'intéressait quand même.',
      'Le site a deux côtés. Les clients parcourent le catalogue et passent commande. L\'administration ajoute les articles, suit le stock et l\'état des commandes.',
    ],
    features: [
      'Catalogue avec filtres ([[catalogue]])',
      'Plusieurs déclinaisons pour un même article ([[choix]]), et « rupture de stock » quand il n\'en reste plus',
      'Panier et commandes ([[panier]])',
      'Ajout et modification d\'articles ([[declinaisons]]), suivi des commandes côté administration',
      'Vue du stock, avec une alerte quand il devient bas ([[stock]])',
    ],
    role: {
      intro: 'Mes parties :',
      items: [
        'l\'affichage des articles, le panier et les filtres',
        'les déclinaisons et le stock',
        'l\'ajout et la modification d\'articles dans l\'administration',
        'la page qui montre le stock',
      ],
    },
    stack: ['Python', 'Flask', 'Jinja', 'MySQL', 'SQL', 'HTML', 'CSS'],
    challenges: [
      {
        title: 'Le panier ne connaissait pas les déclinaisons',
        text: 'Les déclinaisons étaient prévues dès le début, mais notre premier modèle de données reliait le panier à l\'article, pas à la déclinaison choisie : on le voit sur la [[mcd]]. J\'ai refait sa table, puis ajouté un contrôle des quantités par rapport au stock ([[code]]). Quand il tombe à zéro, l\'article passe en « rupture de stock ». Changer une table en cours de route m\'a fait reprendre pas mal de code. Depuis, je passe plus de temps sur la base avant de commencer.',
      },
    ],
    links: [{ label: 'Dépôt GitHub', href: 'https://github.com/amintt2/S2_SAE_345/tree/main' }],
    cover: {
      id: 'declinaisons',
      src: bsDeclinaisons,
      alt: 'Page de modification d\'un article : image, nom, type, description, puis tableau des déclinaisons avec prix et stock',
      caption: 'La modification d\'un article. Chaque déclinaison a son prix, son stock et son état.',
    },
    gallery: [
      {
        id: 'catalogue',
        src: bsCatalogue,
        alt: 'Catalogue de la boutique : skins présentés en grille avec prix, stock et bouton d\'ajout au panier',
        caption: 'Le catalogue. Pour un article à plusieurs déclinaisons, on choisit sa version.',
      },
      {
        id: 'choix',
        src: bsChoix,
        alt: 'Écran « Choisir une déclinaison » : le même couteau en trois usures, chacune avec son prix, son stock et un bouton Ajouter au panier',
        caption: 'L\'écran de choix : chaque usure a son prix et son stock.',
      },
      {
        id: 'panier',
        src: bsPanier,
        alt: 'Panier du client : quatre lignes avec article, usure, type, prix, quantité et bouton de suppression, puis le total',
        caption: 'Le panier garde la déclinaison : le même Karambit, neuf et très peu usé, fait deux lignes.',
      },
      {
        id: 'stock',
        src: bsStock,
        alt: 'Liste des articles côté administration, avec type, prix, stock, notes et nombre de déclinaisons',
        caption: 'La liste des articles côté administration. Une alerte s\'affiche quand le stock devient bas.',
      },
    ],
    documents: [
      {
        id: 'mcd',
        src: bsMcd,
        alt: 'MCD de la boutique : entités Skin, Utilisateur, Commande, Usure, Type, Spécial et État, reliées par Ligne_panier et Ligne_commande',
        caption: 'Notre premier MCD. La ligne de panier y relie directement un skin à un utilisateur, sans passer par la déclinaison : c\'est cette partie que j\'ai dû refaire.',
      },
    ],
    code: {
      text: 'L\'ajout au panier, une fois les tables refaites. Le panier reçoit une déclinaison, non plus un article. Le stock est vérifié avant l\'ajout, puis baissé d\'une unité.',
      file: 'controllers/client_panier.py',
      href: 'https://github.com/amintt2/S2_SAE_345/blob/c7165519820e69473c676c5f28143737412a7f0b/controllers/client_panier.py#L50-L92',
      lang: 'python',
      content: codePanier,
    },
  },
  {
    slug: 'blindtest-generator',
    hue: 'rose',
    title: 'BlindTest Generator',
    kind: 'Projet personnel',
    categories: ['web', 'jeu'],
    featured: false,
    period: 'Novembre 2025 – mars 2026',
    setting: 'Projet personnel, pour jouer entre amis',
    team: 'Seul',
    tagline: 'Un blind test en ligne, en temps réel, pour jouer entre amis.',
    summary:
      'Blind test multijoueur en temps réel. On rejoint un salon avec un code, et le premier qui buzze a 15 secondes pour répondre.',
    description: [
      'Je l\'ai fait pour organiser des blind tests entre amis sans avoir à préparer une playlist à la main.',
      'Un joueur crée un salon et donne le code aux autres ([[salon]]). Un extrait se lance, le premier qui buzze a 15 secondes pour répondre ([[buzzer]] et [[a-toi]]), puis on passe au morceau suivant. Les morceaux sont rangés par thème et par difficulté, et on choisit les réglages avant de lancer la partie.',
      'Le serveur garde l\'état de chaque salon et le renvoie à tout le monde avec Socket.IO. Si quelqu\'un recharge sa page, il retombe dans la partie au même endroit. J\'ai tout fait seul, du serveur aux scripts qui préparent les morceaux.',
    ],
    features: [
      'Salons avec code, pseudo et avatar ([[accueil]])',
      'Un seul buzzer à la fois, et 15 secondes pour répondre',
      'Thème, nombre de questions et durée des extraits au choix',
      'Un script récupère les morceaux d\'une playlist YouTube et leur donne un thème et une difficulté',
      'Morceaux rangés par thème et par difficulté dans une base SQLite',
      'Les réponses passent même sans les accents ou avec une petite faute de frappe',
      'Volume des morceaux harmonisé avec ffmpeg',
      'On relance une partie dans le même salon, sans tout recréer',
    ],
    stack: ['TypeScript', 'Node.js', 'Express', 'Socket.IO', 'SQLite', 'Vue 3', 'Tailwind CSS', 'Vite', 'ffmpeg'],
    challenges: [
      {
        title: 'Deux joueurs buzzent en même temps',
        text: 'C\'est le serveur qui tranche ([[code]]). Le premier buzz reçu verrouille le buzzer de tout le salon, et les suivants sont ignorés jusqu\'à la question d\'après.',
      },
      {
        title: 'Recharger sans perdre la partie',
        text: 'L\'identifiant du joueur reste dans le navigateur. Quand il revient, le serveur lui renvoie l\'état du salon, le temps qu\'il reste et l\'état du buzzer.',
      },
    ],
    technical: [
      'Événements Socket.IO : créer et rejoindre un salon, lancer la partie, buzzer, minuteur, réglages, nouvelle partie.',
      'Volume normalisé avec le filtre loudnorm de ffmpeg, à −14 LUFS.',
      'Front Vue 3 avec Vue Router, et un composable qui garde l\'état de la partie.',
      'Réponses comparées sans accents ni majuscules, avec une distance de Levenshtein pour laisser passer une faute de frappe.',
      'Le script de récupération passe par youtube-dl-exec, puis écrit un fichier JSON à relire avant de remplir la base.',
    ],
    next: ['Y jouer pour de vrai avec mes amis : je n\'en ai pas encore eu l\'occasion, et c\'est toujours un de mes objectifs.'],
    links: [{ label: 'Dépôt GitHub', href: 'https://github.com/Maxime-Mig/BlindTestGenerator' }],
    cover: {
      id: 'salon',
      src: btSalon,
      alt: 'Salon de BlindTest Generator : code du salon, paramètres de la partie et trois joueurs connectés',
      caption: 'Le salon : le code à partager, les réglages, et les joueurs déjà arrivés.',
    },
    gallery: [
      {
        id: 'accueil',
        src: btAccueil,
        alt: 'Accueil de BlindTest Generator : avatar en pixel art, champ du pseudo, boutons Créer une partie et Rejoindre',
        caption: 'L\'accueil. On choisit un avatar en pixel art et un pseudo, puis on crée un salon ou on en rejoint un.',
      },
      {
        id: 'buzzer',
        src: btBuzzer,
        alt: 'Écran de jeu : barre du temps restant et grand buzzer orange',
        caption: 'Pendant l\'extrait, la barre de temps descend et le buzzer attend.',
      },
      {
        id: 'a-toi',
        src: btAToi,
        alt: 'Écran du joueur qui a buzzé : compte à rebours, bouton vert « À toi ! » et champ de réponse',
        caption: 'Le joueur qui a buzzé a 15 secondes pour taper sa réponse. Les autres sont bloqués.',
      },
    ],
    code: {
      text: 'Ce que fait le serveur quand un joueur buzze. Si le buzzer est déjà pris, la fonction s\'arrête là. Sinon, elle le verrouille pour tout le salon et lance les 15 secondes de réponse.',
      file: 'backend/src/index.ts',
      href: 'https://github.com/Maxime-Mig/BlindTestGenerator/blob/a90262adf80790877727f0d8ec45444144a57fa3/backend/src/index.ts#L432-L467',
      lang: 'ts',
      content: codeBuzz,
    },
  },
  {
    slug: 'velocampus',
    hue: 'menthe',
    title: 'VeloCampus',
    kind: 'Projet universitaire, 1re année',
    categories: ['web', 'donnees'],
    featured: false,
    period: 'Novembre – décembre 2024',
    setting: 'Projet universitaire de 1re année, à l\'IUT Nord Franche-Comté',
    team: 'Équipe de 3 étudiants',
    tagline: 'Un site où des étudiants se louent des vélos et suivent leurs réparations.',
    summary:
      'Site de location de vélos entre étudiants, en Flask et MySQL, fait à trois. J\'ai fait toute la partie réparations.',
    description: [
      'Le sujet servait surtout à montrer qu\'on savait concevoir et utiliser une base de données. Des étudiants mettent leurs vélos en location, et il faut garder une trace de chaque réparation. On a commencé par le modèle de données, une dizaine de tables, puis on s\'est réparti le site : les locations, les vélos, et pour moi les réparations.',
      'J\'ai avancé une page à la fois. La liste d\'abord, puis l\'ajout, la modification et la suppression. La page de bilan est venue en dernier.',
    ],
    features: [
      'Une base de 10 tables (vélos, catégories, états, pièces, locations, réparations, factures…)',
      'Gestion des vélos et des locations',
      'Réparations, avec une facture créée pour chacune ([[reparations]])',
      'Bilan d\'une personne : ses réparations, les vélos concernés et le total de main d\'œuvre ([[bilan]])',
    ],
    role: {
      intro: 'Toute la partie réparations, de la requête SQL à la page :',
      items: [
        'la liste, l\'ajout, la modification et la suppression d\'une réparation',
        'la facture, créée en même temps que la réparation',
        'l\'ajout d\'un type de réparation',
        'la page de bilan, avec ses totaux par personne et par vélo',
      ],
    },
    stack: ['Python', 'Flask', 'MySQL', 'Jinja', 'HTML', 'CSS'],
    challenges: [
      {
        title: 'Une réparation, quatre tables',
        text: 'Une réparation est liée à un vélo, à une personne, à un type et à une facture. La liste rassemble tout ça avec des jointures ([[code]]). À l\'ajout, je crée d\'abord la facture, puis la réparation avec l\'identifiant de cette facture.',
      },
      {
        title: 'Le bilan par personne',
        text: 'Les totaux sont calculés directement en SQL, avec GROUP BY, COUNT et SUM. Python n\'a plus qu\'à les afficher.',
      },
    ],
    links: [{ label: 'Dépôt GitHub', href: 'https://github.com/TimotheSandt/SAE1.03-1.04' }],
    cover: {
      id: 'reparations',
      src: vcReparations,
      alt: 'Liste des réparations de VeloCampus : type, date, durée, prix, facture, vélo, personne et boutons Éditer et Supprimer',
      caption: 'La liste des réparations, remplie avec des données de démonstration.',
    },
    gallery: [
      {
        id: 'bilan',
        src: vcEtat,
        alt: 'Page d\'état des réparations d\'une personne : nombre de réparations, total et détail',
        caption: 'Le bilan d\'une personne : total de main d\'œuvre, puis le détail.',
      },
    ],
    code: {
      text: 'Deux requêtes de la page de bilan. La première rassemble les quatre tables liées à une réparation, la seconde calcule les totaux d\'une personne.',
      file: 'www/app.py',
      href: 'https://github.com/TimotheSandt/SAE1.03-1.04/blob/a75ca60686963f347a149592110aa4a34e80d508/www/app.py#L779-L814',
      lang: 'python',
      content: codeBilan,
    },
  },
  {
    slug: 'pauvocodeur',
    hue: 'ciel',
    title: 'Pauvocodeur',
    kind: 'Projet universitaire, 1re année',
    categories: ['audio'],
    featured: false,
    period: 'Novembre 2024 – janvier 2025',
    setting: 'Projet universitaire de 1re année, à l\'IUT Nord Franche-Comté',
    team: 'En binôme',
    tagline: 'Rendre une voix plus grave ou plus aiguë, sans la ralentir ni l\'accélérer.',
    summary:
      'Programme Java qui change la hauteur d\'une voix sans toucher à sa durée, fait en binôme. J\'ai écrit l\'écho et aidé sur l\'intercorrélation.',
    description: [
      'Quand on change la hauteur d\'un son en le rééchantillonnant, sa vitesse change aussi : une voix plus grave devient plus lente ([[ondes]]). Le Pauvocodeur découpe ensuite le son en morceaux de 100 millisecondes et les recolle pour lui rendre sa durée d\'origine.',
      'Chaque version recolle un peu mieux que la précédente, et la dernière ajoute un écho. Le programme affiche la durée du son après chaque étape ([[console]]), et les extraits plus bas font entendre le résultat.',
      'J\'y ai passé des dizaines d\'heures. Tout le traitement se fait à la main, échantillon par échantillon : c\'est sans doute le projet le plus éprouvant de ma première année.',
    ],
    features: [
      'Rééchantillonnage pour changer la hauteur',
      'Recollage simple, puis avec chevauchement, puis avec recherche du meilleur raccord',
      'Effet d\'écho',
    ],
    role: {
      intro:
        'J\'ai écrit l\'effet d\'écho ([[code]]), dans les trois versions demandées par le sujet, participé à l\'intercorrélation et documenté le code. Mon binôme a écrit la plus grande partie du vocodeur.',
    },
    stack: ['Java', 'FFT', 'Fichiers WAV'],
    challenges: [
      {
        title: 'Des clics à chaque raccord',
        text: 'Recollés bout à bout, les morceaux faisaient un petit clic à chaque raccord. On les a d\'abord fait se chevaucher. Ensuite, pour chaque raccord, on cherche dans une petite fenêtre le décalage où les deux signaux se ressemblent le plus : c\'est l\'intercorrélation, accélérée par une FFT.',
      },
    ],
    links: [{ label: 'Dépôt GitHub', href: 'https://github.com/TimotheSandt/SAE1.01-1.02' }],
    cover: {
      id: 'ondes',
      src: pvOndes,
      alt: 'Formes d\'onde du même enregistrement : original de 9,6 secondes, version grave de 13,7 secondes, version finale de 9,6 secondes',
      caption: 'Le même enregistrement à trois étapes. Le rééchantillonnage l\'allonge, le recollage lui rend sa durée.',
    },
    gallery: [
      {
        id: 'console',
        src: pvConsole,
        alt: 'Terminal : le programme affiche, pour chaque étape, le facteur, la taille du son et sa durée',
        caption: 'Le programme lancé avec un facteur de 0,7. Après chaque étape, il affiche la taille et la durée du son : 13,7 secondes après le rééchantillonnage, 9,6 à la fin.',
      },
    ],
    code: {
      text: 'L\'effet d\'écho. Chaque échantillon reçoit une copie atténuée de celui qui se trouve 100 millisecondes plus tôt, puis la valeur est bornée entre −1 et 1 pour ne pas saturer. Les lignes d\'affichage ont été ajoutées par mon binôme.',
      file: 'Pauvocoder/Pauvocoder.java',
      href: 'https://github.com/TimotheSandt/SAE1.01-1.02/blob/f89d49aeba5ce13be91c0fe805610668bfc5c336/Pauvocoder/Pauvocoder.java#L366-L383',
      lang: 'java',
      content: codeEcho,
    },
    tracks: [
      { src: '/audio/pauvocodeur-original.mp3', title: 'Enregistrement d\'origine', text: 'Le son de départ, sans traitement.' },
      {
        src: '/audio/pauvocodeur-resampled.mp3',
        title: '1. Rééchantillonné',
        text: 'Hauteur multipliée par 0,7. La voix est plus grave… et plus lente.',
      },
      { src: '/audio/pauvocodeur-simple.mp3', title: '2. Recollage simple', text: 'La durée d\'origine revient, avec des clics entre les morceaux.' },
      { src: '/audio/pauvocodeur-simpleover.mp3', title: '3. Avec chevauchement', text: 'Les morceaux se fondent, il reste moins de clics.' },
      {
        src: '/audio/pauvocodeur-simpleovercross.mp3',
        title: '4. Chevauchement et intercorrélation',
        text: 'Chaque raccord tombe là où les deux signaux se ressemblent le plus.',
      },
      { src: '/audio/pauvocodeur-simpleovercrossecho.mp3', title: '5. Avec écho', text: 'La dernière version, avec l\'écho que j\'ai écrit.' },
    ],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export const projectBySlug = (slug: string): Project | undefined => projects.find((project) => project.slug === slug);
