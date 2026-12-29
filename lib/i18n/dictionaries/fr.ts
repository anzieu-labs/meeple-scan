import type { Dictionary } from "./en";

/** French. " " is the non-breaking space French puts before ? ! : and inside « ». */
export const fr: Dictionary = {
  meta: {
    title:
      "Meeple Scan – Scanner de jeux de société avec les notes BoardGameGeek",
    description:
      "Photographie une boîte de jeu de société ou toute une étagère pour voir la note BoardGameGeek, la complexité et le meilleur nombre de joueurs de chaque jeu. Et les jeux du moment.",
    features: [
      "Scanner une boîte de jeu de société ou toute une étagère en une photo",
      "Note BoardGameGeek, classement et nombre de votes",
      "Complexité, durée de partie et âge",
      "Meilleur nombre de joueurs, avec le sondage BoardGameGeek",
      "Boîtes dans d'autres langues et titres stylisés reconnus",
      "Les jeux du moment et les mieux classés de tous les temps",
      "Recherche tolérante aux fautes sur tous les jeux de BoardGameGeek",
      "Historique des jeux scannés, gardé sur ton téléphone",
    ],
    shareHeadline: "Scanne avant d'y jouer.",
    sharePoints: [
      "Note BoardGameGeek",
      "Complexité",
      "Nombre optimal de joueurs",
    ],
    rankingsTitle: "Jeux de société du moment et mieux classés",
    rankingsDescription:
      "Les jeux de société les plus consultés sur BoardGameGeek aujourd'hui, et les 100 mieux classés de tous les temps, avec leur note, leur complexité et le meilleur nombre de joueurs.",
    searchTitle: "Rechercher un jeu de société",
    searchDescription:
      "Trouve n'importe quel jeu de BoardGameGeek par son nom, même mal orthographié ou dans une autre langue, avec sa note, sa complexité et le meilleur nombre de joueurs.",
    historyTitle: "Tes jeux",
    historyDescription:
      "Les jeux de société que tu as scannés, gardés sur ce téléphone.",
    settingsTitle: "Réglages",
    settingsDescription: "Langue, commentaires et à propos de Meeple Scan.",
    hotList: "Jeux de société du moment",
    topList: "Jeux de société les mieux classés",
    keywords: [
      "scanner jeux de société",
      "scanner un jeu de société",
      "scanner une ludothèque",
      "application jeux de société",
      "note BoardGameGeek",
      "note BGG",
      "complexité jeu de société",
      "meilleur nombre de joueurs",
      "jeux de société du moment",
      "meilleurs jeux de société",
      "recherche jeu de société",
      "à quel jeu jouer",
    ],
  },
  landing: {
    kicker: "Un scanner de jeux de société",
    headline: "Scanne avant d'y jouer.",
    lede: "Pointe ton téléphone vers un jeu de société, ou vers toute ton étagère. Meeple Scan affiche la note BoardGameGeek, la complexité et le meilleur nombre de joueurs de chaque jeu en deux secondes environ.",
    qrTitle: "Ouvre-le sur ton téléphone",
    qrHint: "Vise ce code avec l'appareil photo de ton téléphone.",
    features: [
      {
        title: "IA de vision",
        text: "Environ 90\u00a0% des boîtes reconnues, même toute une étagère",
      },
      { title: "Entièrement gratuit", text: "Sans pub, sans offre payante" },
      { title: "Sans compte", text: "Rien à créer\u00a0: ouvre et scanne" },
      {
        title: "Installable",
        text: "Ajoute-le à ton écran d'accueil, sans store",
      },
      {
        title: "Historique sur ton téléphone",
        text: "Tes jeux restent sur ton appareil, pas sur nos serveurs",
      },
    ],
    screensTitle: "Une photo, toutes les stats",
    screens: [
      "Chaque jeu de l'étagère, confirmé d'un appui",
      "Vise la boîte, ou toute l'étagère",
      "Note, complexité et meilleur nombre de joueurs",
    ],
    hotTitle: "En ce moment sur BoardGameGeek",
    faqTitle: "Précisions de règles",
    faq: [
      {
        q: "Ça marche sur toute une étagère ?",
        a: "Oui. Photographie plusieurs boîtes d'un coup\u00a0: chaque jeu est listé, et tu le confirmes d'un simple appui.",
      },
      {
        q: "C'est fiable\u00a0?",
        a: "Une IA de vision lit la boîte et reconnaît le jeu\u00a0: environ 90\u00a0% des boîtes du premier coup. Sinon, tu choisis le bon jeu d'un appui.",
      },
      {
        q: "C'est gratuit ?",
        a: "Oui, sans compte et sans pub. Le code est open source sur GitHub.",
      },
      {
        q: "D'où viennent les notes ?",
        a: "De BoardGameGeek, la référence des joueurs de jeux de société : note moyenne, classement, complexité et le sondage de la communauté sur le meilleur nombre de joueurs.",
      },
      {
        q: "Et les boîtes dans d'autres langues ?",
        a: "Elles sont reconnues aussi, d'un Brettspiel allemand à une édition japonaise, et affichées sous le nom du jeu sur BoardGameGeek.",
      },
      {
        q: "Et si je refuse l'accès à l'appareil photo\u00a0?",
        a: "Choisis plutôt une photo dans ta galerie\u00a0: elle est lue de la même façon.",
      },
      {
        q: "Vous gardez mes photos ?",
        a: "Non. Seuls les titres lus sur la boîte sont conservés, pour améliorer la reconnaissance.",
      },
      {
        q: "Ça marche sur ordinateur ?",
        a: "Le scan a besoin d'un téléphone\u00a0: vise le QR code ci-dessus pour ouvrir Meeple Scan dessus, puis ajoute-le à ton écran d'accueil comme une app.",
      },
    ],
    footerCode: "Code source",
  },
  privacy: {
    title: "Confidentialité",
    updated: "Dernière mise à jour\u00a0: novembre 2026",
    intro:
      "Meeple Scan est une app gratuite et open source tenue par Anzieu Labs Inc., sans compte et sans pub. Voici tout ce qu'elle garde, pourquoi et combien de temps.",
    sections: [
      {
        title: "Tes photos",
        text: "Une photo est seulement envoyée pour être lue, puis oubliée\u00a0: elle n'est jamais conservée. Elle passe par l'API Gemini de Google, qui reconnaît les jeux dessus. On utilise l'offre payante de Gemini\u00a0: Google ne se sert pas des photos pour améliorer ses produits.",
      },
      {
        title: "Ce qu'il reste d'une photo",
        text: "Pour améliorer la reconnaissance, on garde les noms de jeux lus sur la boîte, les jeux trouvés et si tu as dit qu'ils étaient justes. Rien sur toi ni sur ton téléphone. Conservé {photoMonths}\u00a0mois.",
      },
      {
        title: "Statistiques d'usage",
        text: "On compte les visites\u00a0: la page, la langue, téléphone ou ordinateur, le site ou le lien qui t'a envoyé ici, et les photos prises. Pas de cookie, pas d'adresse IP, rien d'enregistré sur ton appareil\u00a0: un numéro aléatoire relie seulement les actions d'une même visite. Conservé {eventMonths}\u00a0mois. Vercel Web Analytics compte aussi les pages vues, sans cookie.",
      },
      {
        title: "Commentaires",
        text: "Les messages envoyés depuis les Réglages sont gardés avec la langue de l'app, et ton e-mail seulement si tu le donnes, pour te répondre. Conservé {feedbackMonths}\u00a0mois.",
      },
      {
        title: "Sur ton téléphone",
        text: "Ton historique de jeux scannés et ta langue restent sur ton téléphone. Effacer les données de ce site dans ton navigateur les supprime.",
      },
      {
        title: "Qui traite les données",
        text: "Vercel héberge l'app, Neon héberge la base de données et Google lit les photos (Gemini). Les données des jeux viennent de BoardGameGeek\u00a0: rien sur toi n'y est envoyé.",
      },
      {
        title: "Tes droits",
        text: "Tu peux demander ce qu'on a sur toi, ou le faire supprimer, via le formulaire de commentaire dans les Réglages (indique l'e-mail utilisé, s'il y en a un). Tu peux aussi porter plainte auprès de ton autorité de protection des données (en France, la CNIL).",
      },
    ],
  },
  tabs: {
    label: "Navigation",
    history: "Historique",
    scan: "Scan",
    rankings: "Classements",
    search: "Recherche",
    settings: "Réglages",
  },
  settings: {
    title: "Réglages",
    language: "Langue",
    feedback: {
      title: "Envoyer un commentaire",
      hint: "Un bug, un jeu non reconnu, une idée\u00a0? Dis-le-nous.",
      message: "Ton message",
      placeholder: "Que devrions-nous savoir ?",
      email: "E-mail (facultatif)",
      emailHint: "Seulement si tu veux une réponse.",
      send: "Envoyer",
      sending: "Envoi…",
      sent: "Merci ! Nous lisons chaque message.",
      failed: "Ton message n'a pas pu être envoyé. Réessaie.",
    },
    github: "Code source sur GitHub",
    scanStat: "Affiché à côté de chaque jeu",
  },
  scanner: {
    cameraErrors: {
      insecure: "La caméra a besoin d'une connexion sécurisée (https).",
      permission:
        "L'accès à la caméra est bloqué. Autorise-le dans les réglages du navigateur, puis réessaie.",
      "no-camera":
        "Aucune caméra trouvée sur cet appareil. Tu peux quand même chercher par nom.",
      "in-use":
        "La caméra est utilisée par une autre app. Ferme-la et réessaie.",
      unknown: "La caméra n'a pas pu démarrer. Réessaie.",
    },
    tryAgain: "Réessayer",
    starting:
      "Démarrage de la caméra… Autorise l'accès si le navigateur le demande.",
    frameHint: "Cadre les titres des jeux",
    takePhoto: "Photo de la boîte",
    zoomIn: "Zoomer",
    zoomOut: "Dézoomer",
    torchOn: "Allumer la lampe",
    torchOff: "Éteindre la lampe",
    reading: "Lecture de la boîte…",
    readingHint: "Quelques secondes",
    fromGallery: "Choisir une photo dans la galerie",
  },
  sheet: {
    title: "Détails du jeu",
    showDetails: "Voir les détails",
    showLess: "Réduire",
    allGames: "Tous les jeux",
    pager: "{position} sur {total} sur cette photo",
    loading: { title: "Lecture de la boîte…", hint: "Quelques secondes" },
    notFound: {
      title: "Boîte non reconnue",
      hint: "Touche pour chercher le jeu par nom",
    },
    bggBusy: {
      title: "BoardGameGeek est saturé",
      hint: "Réessaie dans quelques secondes",
    },
    readerDown: {
      title: "Lecteur de boîte indisponible",
      hint: "Touche pour les options",
    },
    error: {
      title: "Un problème est survenu",
      hint: "Touche pour les options",
    },
    loadingText: "Lecture du texte de la boîte et recherche sur BoardGameGeek…",
    notFoundText:
      "Nous n'avons pas reconnu cette boîte. Réessaie avec le titre bien dans le cadre, ou cherche par nom.",
    readOnBox: "Lu sur la boîte : {text}",
    takeAnother: "Reprendre une photo",
    tryAgain: "Réessayer",
    errorText:
      "Un problème est survenu en lisant cette photo. Réessaie, ou cherche par nom.",
    bggBusyText:
      "BoardGameGeek reçoit trop de demandes en ce moment. Réessaie dans quelques secondes, ou cherche par nom.",
    readerDownText:
      "Le lecteur de boîte ne répond pas. Réessaie dans un instant, ou cherche par nom.",
    whichGame: "Quel est ce jeu ?",
    back: "Retour",
    notInList: "Pas dans la liste\u00a0? Cherche sur BoardGameGeek",
    searchByName: "Chercher sur BoardGameGeek par nom",
    confirmFirst:
      "Dis-nous si c'est bien le jeu de ta boîte pour voir sa note, sa complexité et le meilleur nombre de joueurs.",
    boxOf: "Boîte de {name}",
    check: "Est-ce le jeu de ta boîte\u00a0?",
    wrongGame: "Mauvais jeu",
    rightGame: "Bon jeu",
  },
  summary: {
    games: {
      one: "{count} jeu sur cette photo",
      other: "{count} jeux sur cette photo",
    },
    lookingForMore: "Recherche d'autres jeux…",
    tellUs: "Dis-nous lesquels sont justes",
    wrongGame: "Mauvais jeu : {name}",
    rightGame: "Bon jeu : {name}",
    allRight: "Tous sont bons",
  },
  game: {
    bestGuess: "Meilleure supposition",
    expansion: "Extension",
    locked: "Note affichée une fois le jeu confirmé",
    confirmFirst: "À confirmer",
    score: "Note {value} sur 10, {label}",
    fewRatings: "Peu de votes",
    tiers: {
      excellent: "Excellent",
      good: "Bon",
      average: "Moyen",
      poor: "Faible",
      none: "Pas assez de votes",
    },
    stats: {
      rating: "Note",
      complexity: "Complexité",
      time: "Durée",
      players: "Joueurs",
    },
    weights: {
      light: "Légère",
      mediumLight: "Moyenne-légère",
      medium: "Moyenne",
      mediumHeavy: "Moyenne-élevée",
      heavy: "Élevée",
    },
    minutes: "min",
    bestCount: "Idéal",
  },
  details: {
    rated: {
      excellent: "Jugé excellent sur BGG",
      good: "Jugé bon sur BGG",
      average: "Jugé moyen sur BGG",
      poor: "Jugé faible sur BGG",
      none: "Pas encore assez de votes",
    },
    ratings: "{count} votes",
    rank: "rang n° {rank}",
    complexity: {
      light: "Complexité légère",
      mediumLight: "Complexité moyenne-légère",
      medium: "Complexité moyenne",
      mediumHeavy: "Complexité moyenne-élevée",
      heavy: "Complexité élevée",
    },
    votes: "{count} votes",
    players: { one: "{count} joueur", other: "{count} joueurs" },
    playerRange: "{min} à {max} joueurs",
    bestWith: "Idéal à {counts}",
    goodWith: "Bien à {counts}",
    boxSays: "la boîte indique {players}",
    fromBox: "D'après la boîte",
    age: "Dès {age} ans",
    communitySays: "La communauté dit {age} ans et plus",
    communityVote: "Vote de la communauté",
    minutes: "{time} min",
    playingTime: "Durée de partie",
    mechanics: "Mécaniques",
    viewOnBgg: "Voir sur BoardGameGeek",
    poll: {
      title: "Sondage sur le nombre de joueurs",
      best: "Idéal",
      recommended: "Recommandé",
      notRecommended: "Déconseillé",
      footer: "% = idéal ou recommandé · {count} votes",
      row: "{players} joueurs\u00a0: {best} idéal, {recommended} recommandé, {notRecommended} déconseillé",
    },
  },
  search: {
    title: "Recherche",
    subtitle: "Tous les jeux de BoardGameGeek, même mal orthographiés",
    placeholder: "Chercher un jeu par nom",
    field: "Nom du jeu",
    button: "Chercher",
    searching: "Recherche en cours",
    clear: "Effacer la recherche",
    minLength: "Tape au moins deux lettres.",
    failed: "La recherche a échoué. Réessaie.",
    none: "Aucun jeu de ce nom sur BoardGameGeek.",
    noneFor: "Aucun jeu nommé « {query} » sur BoardGameGeek.",
  },
  rankings: {
    title: "Classements",
    subtitle: "Selon BoardGameGeek",
    lists: "Classement",
    hot: "Du moment",
    top: "Mieux classés",
    hotFailed:
      "Les jeux du moment de BoardGameGeek n'ont pas pu être chargés. Réessaie dans un instant.",
    topFailed:
      "Les jeux les mieux classés n'ont pas pu être chargés. Réessaie dans un instant.",
    rankDetail: "Rang BGG n° {rank} · {count} votes",
    ratings: "{count} votes",
    loading: "Chargement des classements",
  },
  history: {
    title: "Tes jeux",
    count: {
      one: "{count} sur ce téléphone",
      other: "{count} sur ce téléphone",
    },
    empty: "Les jeux que tu photographies apparaissent ici.",
    remove: "Retirer {name} de l'historique",
    clear: "Effacer l'historique",
  },
  drawer: { failed: "Ce jeu n'a pas pu être chargé. Réessaie." },
  bgg: {
    poweredBy: "Powered by BGG",
    credit: "Notes et données des jeux par BoardGameGeek",
  },
  error: {
    title: "L'app a cessé de fonctionner",
    text: "Un problème est survenu sur cette page. Ton historique est toujours enregistré.",
    retry: "Réessayer",
  },
  changelog: {
    title: "Nouveautés",
    intro:
      "Chaque version de Meeple Scan, de la plus récente à la plus ancienne, et ce qu'elle a changé.",
    version: "Version {version}",
    releases: {
      "1.2.2": [
        "Les photos d'une étagère entière ne restent plus bloquées\u00a0: quand BoardGameGeek met du temps à répondre, tu gardes les jeux déjà trouvés.",
      ],
      "1.2.1": [
        "La page de confidentialité est à jour\u00a0: elle ne parle plus de notre propre serveur de lecture de texte, par lequel tes photos ne passent plus depuis la version 1.1.2.",
      ],
      "1.2.0": [
        "Quand tu partages un lien vers Meeple Scan sur Facebook, LinkedIn ou dans une discussion, son aperçu est maintenant dans ta langue et montre les écrans de l'appli.",
      ],
      "1.1.2": [
        "Tes photos ne sont plus lues que par Gemini de Google\u00a0: elles ne passent plus par notre propre serveur de lecture de texte.",
      ],
      "1.1.1": [
        "Tourne ton téléphone à l'horizontale pour faire tenir toute une étagère en une photo.",
      ],
      "1.1.0": [
        "Choisis ce qui s'affiche à côté de chaque jeu, après un scan comme dans tes listes\u00a0: sa note, sa complexité, sa durée ou son nombre idéal de joueurs. C'est dans les Réglages.",
        "Cette page, pour voir ce qui change à chaque version.",
      ],
      "1.0.0": [
        "Photographie une boîte de jeu, ou toute une étagère, et vois la note BoardGameGeek, la complexité et le nombre idéal de joueurs de chaque jeu.",
        "La vision par IA et la lecture du texte reconnaissent environ 9 boîtes sur 10 du premier coup. Sinon, tu choisis le bon jeu en un geste.",
        "Si la caméra est bloquée, choisis plutôt une photo de ta galerie.",
        "Ton historique reste sur ton téléphone. En plus\u00a0: les jeux du moment, le top 100 et la recherche par nom.",
        "En 10 langues, gratuit, sans compte, et installable sur ton écran d'accueil.",
      ],
    },
  },
};
