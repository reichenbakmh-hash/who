const INTRO = {
  s1: [
    "Lily est morte lundi.",
    "Suicide, ils disent. Sa mère a pleuré, son père n'a rien dit, tout le monde a hoché la tête. Moi non plus, je n'ai rien dit.",
    "Je la connaissais. Lily ne se serait jamais jetée. Elle avait peur du vide. Elle vérifiait toujours le fond de son verre avant de boire.",
    "Alors non, je n'y crois pas. Mais je n'ai pas envie de l'expliquer aux gens."
  ],
  s2: [
    "Hier soir, j'ai pris mon téléphone pour commander à manger. Ses comptes étaient encore ouverts.",
    "Elle me l'avait emprunté trois jours avant, pour vérifier un message. Elle était pressée. Elle me l'a rendu sans se déconnecter.",
    "Je suis restée cinq minutes à regarder l'écran.",
    "Mon pouce au-dessus de l'icône.",
    "Entrer, c'est trahir tout ce qu'on m'a appris sur les morts.",
    "Je suis entrée."
  ],
  s3: [
    "Ses messages sont presque vides. Elle a tout supprimé : les conversations, les vocaux, les photos. Il reste des trous.",
    "Mais pas tout.",
    "Un message, envoyé le jour même à 13h47. Pas de destinataire. Un brouillon, un seul mot :",
    "« Pardon. »",
    "Pardon à qui ? Pour quoi ?",
    "Juste en dessous, une story archivée. Une fenêtre, floue, et une silhouette derrière la vitre. Pas la sienne.",
    "Je n'avais jamais vu cette photo."
  ],
  s4: [
    "Plus je cherche, plus j'ai l'impression qu'elle a laissé tout ça ouvert exprès. Pour que quelqu'un vienne.",
    "Pour que je vienne.",
    "En bas de l'écran, un statut s'affiche.",
    "« Actif·ve il y a 2 minutes. »",
    "Je suis seule chez moi.",
    "Le compte est sur mon téléphone, pas sur le sien.",
    "Alors qui ?"
  ],
  qui: "QUI ?",
  s5: [
    "Le téléphone vibre dans ma main. Une seule fois. Ce n'est pas une notification. On dirait un doigt qui tape sur la vitre, de l'autre côté.",
    "Je le pose sur la table.",
    "Je recule ma chaise.",
    "Non. C'est le manque de sommeil. Je dors mal depuis lundi.",
    "La chaise a raclé le carrelage, trop fort. J'ai sursauté pour un bruit de chaise. Je suis ridicule.",
    "Je reprends le téléphone.",
    "L'écran est toujours allumé. Le statut est passé de « Actif il y a 2 minutes » à « Actif à l'instant »."
  ],
  s6: [
    "Ma main tremble. Je pose l'autre dessus pour la tenir, et mes doigts sont glacés.",
    "J'ai peur.",
    "Ça va. C'est un bug.",
    "Le compte est ouvert sur deux appareils, il se met à jour en boucle. Ça arrive. C'est technique.",
    "Je le sais. Je le crois. Pendant trois secondes."
  ],
  s7: [
    "— Lily ?",
    "Je l'ai dit tout haut, sans savoir pourquoi. Dans l'appartement silencieux, ma voix a buté sur son prénom et elle est sortie trop aiguë.",
    "Pas de réponse.",
    "Rien."
  ],
  s8: [
    "J'ouvre Messenger. La liste des conversations est grise, vide. Sauf une.",
    "Une nouvelle bulle, sans texte. Juste le petit rond gris de quelqu'un qui est en train d'écrire."
  ],
  s8b: ["Quelqu'un écrit.", "Comment ça ?", "QUELQU'UN ÉCRIT..."],
  s9: [
    "Je fixe l'écran. Mes yeux piquent, je ne cligne plus.",
    "Trois petits points. Ils apparaissent, disparaissent, reviennent.",
    "Dix secondes. Vingt. Trente. J'ai arrêté de compter.",
    "J'ai envie de vomir, pour de vrai. Ça monte du ventre jusqu'au fond de la gorge. Je devrais poser ce téléphone, le jeter contre le mur.",
    "Mes doigts ne bougent pas.",
    "Les points disparaissent.",
    "Un message s'affiche.",
    "Pas de texte.",
    "Une photo."
  ],
  s10: [
    "C'est mon salon, vu de l'extérieur. La fenêtre, la lumière allumée. Et moi à la table, le téléphone à la main, le dos voûté.",
    "Je relève la tête d'un coup.",
    "Le rideau bouge.",
    "Pas à cause du vent, les fenêtres sont fermées. Celui de gauche, près de la poignée, remue de quelques centimètres.",
    "Et puis un bruit.",
    "Devant ma porte d'entrée.",
    "Un grattement. Lent, régulier. Quelqu'un met une clé dans la serrure sans la tourner.",
    "Sur l'écran, le statut change une dernière fois.",
    "« Écrit un message... »"
  ],
  s11: [
    "Je voudrais poser le téléphone, me lever, courir. Je n'arrive même pas à crier. Ma gorge est fermée.",
    "Puis l'écran s'allume.",
    "Un message. Une seule ligne."
  ],
  door: "La porte s'ouvre..."
};

const THREADS = [
  { id:"antoine", name:"Antoine", initial:"A", color:"#3b6e52", preview:"réponds stp", time:"lun.", status:null },
  { id:"lily", name:"Lily", initial:"L", color:"#6e3b48", preview:"Pardon.", time:"auj.", status:"ghost" }
];

const MSG_ANTOINE = [
  { from:"them", text:"t'as bien dormi cette nuit ? t'avais l'air bizarre hier", time:"12:03" },
  { from:"me", text:"oui oui, fatiguée c'est tout", time:"12:05" },
  { from:"them", text:"ok. dis-moi si un truc te tracasse", time:"12:06" },
  { from:"me", text:"promis", time:"12:06" },
  { from:"them", text:"je suis passé devant chez toi hier soir, j'ai vu de la lumière tard", time:"23:58" },
  { from:"them", text:"tu dormais pas ?", time:"23:59" },
  { from:"draft", text:"Antoine je crois que quelqu'un est venu chez moi cette nuit. Je sais que ça va paraître fou mais", time:"03:12 — jamais envoyé" },
  { from:"them", text:"Lily ? t'es là ?", time:"lun. 09:14" },
  { from:"them", text:"réponds stp", time:"lun. 09:15" },
  { from:"system", text:"Aucune réponse. Conversation figée depuis la veille de sa mort.", time:"" }
];

const MSG_LILY_GHOST_INITIAL = [
  { from:"draft", text:"Pardon.", time:"13:47 — le jour même" }
];

const GHOST_LINES = [
  "il sait.",
  "elle n'était pas seule.",
  "quelqu'un regarde.",
  "la porte n'était pas fermée.",
  "il est déjà entré.",
  "je ne suis plus seule dans cette maison.",
  "elle n'a jamais oublié de se déconnecter."
];

const INSTA_PROFILE = {
  handle:"lily.echoes", posts:47, followers:312, following:180,
  bio:"vivre doucement 🌿 rien ne va jamais vraiment vite"
};

const INSTA_POSTS = [
  {
    desc:"ciel gris, vue depuis sa fenêtre",
    img:"assets/img/insta/post_fenetre_pluie.jpg",
    caption:"personne ne dort bien en ce moment 🌙 #insomnie",
    likes:84, time:"6 j",
    comments:[
      {user:"antoine._", text:"tu réponds plus à mes messages"},
      {user:"julie_b", text:"ça va toi ?"}
    ]
  },
  {
    desc:"fenêtre éclairée de nuit — silhouette floue au second plan",
    img:"assets/img/insta/post_fenetre_nuit.jpg",
    caption:"j'étais seule ce soir-là. je le jure.",
    likes:12, time:"3 j — supprimée puis republiée",
    comments:[
      {user:"unknown.watcher02", text:"non"}
    ]
  },
  {
    desc:"reflet dans un miroir — une ombre en trop, dans le couloir derrière elle",
    img:"assets/img/insta/post_miroir.jpg",
    caption:"je crois que je perds la tête",
    likes:6, time:"1 j",
    comments:[]
  }
];

const INTRO_PHOTO_IMG = "assets/img/intro/salon.jpg";

const INSTA_STORY_DESC = "story archivée — photo floue d'une fenêtre, une silhouette dessus. Pas la sienne.";
const INSTA_STORY_IMG = "assets/img/insta/story_fenetre.jpg";

const JOURNAL = [
  { date:"2 mars", text:"Rien de spécial aujourd'hui. Antoine est passé, on a regardé un film. Milo a dormi sur mes pieds toute la soirée." },
  { date:"12 mars", text:"Milo n'est pas rentré depuis deux jours. J'ai fait le tour du quartier, rien. Ce n'est pas son genre de s'éloigner." },
  { date:"15 mars", text:"J'ai retrouvé le collier de Milo devant ma porte ce matin. Propre. Posé, pas tombé. Quelqu'un l'a mis là exprès, pour que je le voie." },
  { date:"17 mars", text:"Je n'arrive plus à dormir. J'entends des pas dans l'allée, toujours vers 2h. Antoine dit que j'invente. Peut-être. J'espère qu'il a raison." },
  { date:"19 mars", text:"Le mot de passe de mon vieux disque, c'est le nom de Milo. Je le note ici au cas où j'oublierais. Je n'oublie rien en ce moment, mais tout se brouille." },
  { date:"22 mars", text:"Antoine va dormir sur mon canapé quelques jours, pour me rassurer. Je ne suis pas sûre que ça me rassure. Je ne sais plus qui a peur de qui." },
  { date:"24 mars", text:"Je n'écris plus pour me souvenir. J'écris pour qu'on retrouve quelque chose après. Si quelqu'un lit ceci —", glitch:true }
];

const PHOTOS = [
  { desc:"nous deux, l'été dernier", meta:"", img:"assets/img/photos/nous_deux_ete.jpg" },
  { desc:"Milo, collier rouge", meta:"disparu le 12 mars", img:"assets/img/photos/milo.jpg" },
  { desc:"silhouette floue près du portail", meta:"01:58 — la veille de sa mort", img:"assets/img/photos/silhouette_portail.jpg" },
  { desc:"reflet, salle de bain", meta:"2 mars — une ombre dans le couloir, derrière elle. Ce n'est probablement rien.", img:"assets/img/photos/reflet_sdb.jpg" }
];

const BROUILLON_TEXT = "« Si quelqu'un lit ceci un jour : ne faites confiance à... »";
const BROUILLON_HINT = "Griffonné en bas, presque effacé : « le nom qu'elle criait dans la rue, en mars. »";

const PREUVES = {
  photoDesc:"un homme devant chez Lily, 23h47, la veille de sa mort — la veste, c'est celle qu'Antoine porte dans presque toutes ses stories.",
  photoImg:"assets/img/preuves/homme_veste.jpg",
  audioTranscript:"« ...je sais que ça paraît dingue, mais j'ai peur d'Antoine. Il vient la nuit, je le sais, je l'ai vu par la fenêtre. Si jamais il m'arrive quelque chose... »",
  note:"Si je disparais : il vient la nuit. Il a un double de mes clés depuis l'an dernier. Personne ne me croit."
};

const ENDING = {
  vibrate:"Le téléphone vibre. Fort. Deux fois.",
  typing:"Lily est en train d'écrire...",
  photo:"Photo reçue — la porte de l'appartement, entrebâillée, vue depuis l'intérieur.",
  line1:"Le grattement à la porte n'a jamais vraiment cessé.",
  line2:"Message reçu — Antoine : « on se voit ce soir, comme d'habitude ? »",
  line3:"Aucune réponse n'a encore été envoyée."
};

/* =====================================================================
   COUCHE NARRATIVE — ESCALADE, JOURS, MÉMOIRE FRACTURÉE, FIN RÉVISÉE
   (tout ce qui suit s'ajoute au-dessus sans rien retirer)
===================================================================== */

/* ---------- Paliers de menace (paliers 1 à 4) ---------- */
/* Palier 1 = GHOST_LINES (déjà existant, laissé tel quel).
   Paliers 2 à 4 : messages fantômes plus explicites, adresse directe. */
const GHOST_LINES_T2 = [
  "je suis dans ta rue.",
  "ta lumière s'est éteinte, puis rallumée.",
  "tu ne dors plus, hein.",
  "j'ai posé la main sur ta porte ce soir.",
  "continue de chercher.",
  "je t'entends respirer d'ici.",
  "pourquoi tu as ouvert son compte ?"
];
const GHOST_LINES_T3 = [
  "tu as trouvé les preuves. arrête maintenant.",
  "je connais ton adresse depuis toujours.",
  "regarde par la fenêtre.",
  "je suis derrière la vitre.",
  "ferme ce dossier.",
  "elle m'a supplié aussi, au début.",
  "tu trembles. je le sais sans te voir."
];
const GHOST_LINES_T4 = [
  "tu sais déjà qui je suis.",
  "arrête de me chercher dehors.",
  "regarde tes mains.",
  "je n'ai jamais quitté cette maison.",
  "pardon à qui, déjà ?",
  "on est seules toutes les deux, depuis le début.",
  "viens."
];

/* ---------- Monologues internes : l'envie d'arrêter, avant de continuer ---------- */
const INNER_MONOLOGUE = {
  2: [
    "Mon cœur cogne trop vite. Je pourrais fermer l'appli, éteindre le téléphone, faire comme si je n'avais rien vu.",
    "Laisser les gens croire au suicide. Laisser Lily tranquille. Arrêter de trembler.",
    "Il suffirait de ne plus regarder l'écran.",
    "Mais mes doigts ont déjà rouvert l'appli.",
    "Je continue."
  ],
  3: [
    "Le téléphone glisse sur mes genoux. Je me plie en deux, la bouche ouverte. L'air n'arrive pas assez vite.",
    "J'ai envie de tout supprimer. L'appli, le compte, les preuves. Comme si ça effaçait ce que ça veut dire.",
    "Je voudrais juste dormir. Redevenir celle qui croyait encore, hier, que c'était un suicide et rien d'autre.",
    "Mais je repense au fond de son verre, qu'elle vérifiait toujours. Et à ce « Pardon » sans destinataire. Ou dont j'étais peut-être la destinataire.",
    "Je ramasse le téléphone. Je rouvre le dossier."
  ],
  4: [
    "Il y a un homme mort maintenant. Un homme, une femme, et moi au milieu, qui ne sais plus dans quel ordre tout est arrivé.",
    "Je voudrais sortir en pyjama et courir jusqu'à ne plus pouvoir.",
    "Mes jambes ne bougent pas. Elles ne bougent jamais dans ces moments-là.",
    "Je reste assise, les genoux contre la poitrine. Je continue de chercher. M'arrêter maintenant serait pire que savoir."
  ]
};

/* ---------- Application "Portier" (caméra de l'entrée) — signes de présence ---------- */
const DOORBELL_EVENTS = [
  { tier:1, time:"02:47", desc:"Mouvement détecté. Un chat, probablement. Une forme basse traverse l'allée, à peine visible.", img:"assets/img/portier/tier1.jpg" },
  { tier:2, time:"03:10", desc:"Mouvement détecté. Une silhouette reste immobile près du portail pendant plus de quatre minutes.", img:"assets/img/portier/tier2.jpg" },
  { tier:3, time:"03:58", desc:"Mouvement détecté. La silhouette regarde la caméra. Elle ne bouge pas quand le flash infrarouge s'allume.", img:"assets/img/portier/tier3.jpg" },
  { tier:4, time:"04:12", desc:"Mouvement détecté à l'intérieur, dans le salon. L'angle de prise de vue ne correspond à aucune caméra installée chez moi.", img:"assets/img/portier/tier4.jpg" }
];

/* ---------- Contenu débloqué jour par jour ---------- */
const DAY_TRANSITIONS = {
  2:"JOUR 2 — je n'ai pas beaucoup dormi.",
  3:"JOUR 3 — les bruits continuent, même en plein jour.",
  4:"JOUR 4 — plus personne ne me répond.",
  5:"JOUR 5 — je crois que je touche le fond."
};

const DAY_CONTENT = {
  2:{
    antoineMsgs:[
      { from:"them", text:"j'ai vu quelqu'un traîner devant chez toi hier soir, t'étais pas là ?", time:"mar. 08:40" },
      { from:"me", text:"si si. j'étais là. j'ai rien vu.", time:"mar. 08:44" }
    ],
    journal:{ date:"jour 2 — matin", author:"moi", text:"Des empreintes dans la terre devant ma porte, ce matin. Impossible de savoir si elles partent de chez moi ou si elles y arrivent." },
    photo:{ desc:"empreintes de pas devant l'entrée", meta:"jour 2 — je n'ai pas vérifié dans quel sens elles allaient", img:"assets/img/photos/empreintes.jpg" }
  },
  3:{
    antoineMsgs:[
      { from:"them", text:"tu réponds plus, ça m'inquiète. je peux passer ce soir ?", time:"mer. 19:02" },
      { from:"me", text:"non. pas ce soir. je dois faire un truc, seule.", time:"mer. 19:10" }
    ],
    journal:{ date:"jour 3 — soir", author:"moi", text:"Je n'arrive plus à dire ce que j'ai fait hier soir entre 23h et 1h du matin. Rien de grave, sûrement. J'étais fatiguée." },
    photo:{ desc:"la serrure de ma propre porte, rayée de l'intérieur", meta:"jour 3 — comme si quelqu'un l'avait forcée depuis chez moi", img:"assets/img/photos/serrure.jpg" }
  },
  4:{
    antoineMsgs:[
      { from:"them", text:"je vais vérifier un truc chez toi ce soir, j'ai un mauvais pressentiment", time:"jeu. 22:15" },
      { from:"system", text:"Aucune réponse depuis. Dernière connexion affichée : jeu. 22:41.", time:"" }
    ],
    journal:{ date:"jour 4", author:"moi", text:"Je ne devrais pas me sentir soulagée. Depuis qu'Antoine ne répond plus, la maison est presque calme. Je ne sais pas pourquoi ce mot m'est venu : soulagée." }
  },
  5:{
    journal:{ date:"jour 5", author:"moi", text:"J'ai relu toutes mes notes cette nuit, dans l'ordre. Ce n'est plus une enquête. Je me fabrique un alibi, et il ne tient pas." }
  }
};

/* ---------- Découverte du cadavre (après déverrouillage des preuves) ---------- */
const CORPSE_DISCOVERY = {
  notif:"Alerte quartier : un corps a été retrouvé près du parc.",
  journal:{ date:"jour 4 — actualité locale", author:"article", text:"Le corps d'un homme a été découvert ce matin près du parc, non loin de son domicile. La police évoque une chute ou une agression, sans certitude. Un blouson militaire vert, déchiré à la manche, a été retrouvé à quelques mètres. C'est le même modèle que celui de la photo prise devant chez Lily." },
  photo:{ desc:"coupure d'article — corps retrouvé près du parc", meta:"la veste décrite est identique à celle qu'Antoine portait dans presque toutes ses stories. Identique à la mienne aussi : achetée le même jour que la sienne, au même vide-dressing.", img:"assets/img/photos/article_corps.jpg" }
};

/* ---------- Reconstitution finale : la chronologie qui se retourne ---------- */
/* Chaque item : ce qu'elle croyait comprendre, puis ce qui cloche quand elle recoupe. */
const CHRONOLOGIE = [
  {
    time:"13h47, le jour même",
    claim:"Je croyais que Lily avait tapé ce brouillon, « Pardon. », pour quelqu'un qu'elle n'osait pas nommer.",
    reveal:"À 13h47 ce jour-là, c'est moi qui avais son téléphone en main. Je l'avais oublié. Ou j'avais préféré l'oublier.",
    proof:{ title:"Brouillon — 13h47, le jour même", text:"« Pardon. »" }
  },
  {
    time:"le collier de Milo",
    claim:"Je croyais qu'on l'avait posé devant sa porte pour lui faire peur, un avertissement laissé par un rôdeur.",
    reveal:"Le fermoir était cassé exactement comme quand je l'avais détaché du cou de Milo, des semaines plus tôt. Je ne me souviens pas de l'avoir reposé là. Mes mains, elles, ont l'air de s'en souvenir.",
    proof:{ caption:"Milo, collier rouge — disparu le 12 mars", img:"assets/img/photos/milo.jpg" }
  },
  {
    time:"la veste sur la photo",
    claim:"Je croyais reconnaître la veste d'Antoine devant chez Lily, la veille de sa mort.",
    reveal:"On avait acheté la même, Lily et moi, au même vide-dressing en janvier. Elle l'a même raconté un jour dans une story, en rigolant. J'ai rangé la mienne au fond du placard et je ne l'ai pas revue depuis ce soir-là.",
    proof:{ caption:PREUVES.photoDesc, img:PREUVES.photoImg }
  },
  {
    time:"la voix sur le vocal",
    claim:"Je croyais entendre Lily dire qu'elle avait peur d'Antoine, qu'il venait la nuit.",
    reveal:"À la troisième écoute, au casque, j'entends un souffle avant chaque phrase. Je le reconnais : c'est le mien. Ce vocal, Lily ne me l'a pas envoyé. Je me le suis envoyé moi-même, puis je l'ai rangé dans son dossier.",
    proof:{ title:"memo_vocal_0007 — transcription", text:PREUVES.audioTranscript }
  },
  {
    time:"le prénom à moitié effacé",
    claim:"Je croyais que le brouillon, « ne faites confiance à... », désignait Antoine, ou un inconnu.",
    reveal:"Au dos de la page, le prénom gratté est presque illisible. Je le reconnais quand même. C'est le mien. C'est celui qu'elle criait dans la rue, en mars, quand elle me demandait d'arrêter.",
    proof:{ title:"Brouillons", text:BROUILLON_TEXT + "\n\n" + BROUILLON_HINT }
  }
];

/* ---------- Fragment de mémoire le plus lourd (débloqué en toute fin) ---------- */
const HEAVY_MEMORY_NOTE = {
  date:"23 mars — jamais montré à personne",
  author:"lily",
  locked:true,
  text:"Je n'écris pas ça pour qu'on me plaigne. Je l'efface de partout ailleurs. Cette nuit-là, dans ma chambre, j'ai dit non plusieurs fois, et ma meilleure amie ne s'est pas arrêtée. Elle dit que j'ai mal compris, que j'exagère. Je ne sais plus qui croire, moi non plus. Mais j'ai froid dès qu'elle me touche, et je ne peux le dire qu'à cette page."
};

/* ---------- Fin révisée : implicite, aucune méthode décrite ---------- */
const ENDING2 = {
  vibrate:"Le téléphone vibre. Une fois, doucement cette fois.",
  calm:"Plus de grattement à la porte. Plus de pas dehors. Le silence est presque doux.",
  line1:"Je rouvre la conversation avec Lily. Il n'y a plus rien à y trouver. Je le sais.",
  line2:"J'écris quand même, lettre par lettre. Mes mains ne tremblent plus, pour la première fois depuis des jours.",
  draftText:"j'arrive.",
  line3:"Mon pouce reste au-dessus du bouton d'envoi. Longtemps.",
  line4:"Ma respiration ralentit. Elle devient plus large, comme avant de plonger.",
  line5:"Je pose le téléphone sur la table, écran allumé, message non envoyé.",
  line6:"Je ne bouge plus.",
  line7:"…",
  screenOff:"Comme je ne touche plus à rien, l'écran s'éteint tout seul."
};

/* ---------- Révélation finale : dernier visuel plein écran après le monologue ---------- */
const FINAL_REVEAL = {
  img:"assets/img/ending/porte_entrouverte.jpg",
  line:"Elle n'a jamais quitté cette maison.",
  title:"FIN"
};

/* ---------- Monologue final long : joué après le fade to black, musique dédiée ---------- */
/* Chaque bloc = une respiration. "clsList" applique un style ligne par ligne (ex: "quote" pour le discours direct). */
/* "reveal:true" sur un bloc déclenche un effet visuel/sonore appuyé sur sa dernière ligne. */
const FINAL_MONOLOGUE = [
  {
    lines:[
      "Je suis assise par terre. Le téléphone a glissé de ma main, l'écran fissuré, à quelques centimètres.",
      "La porte est grande ouverte. Personne dans le couloir. La lumière du palier clignote, un courant d'air froid me remonte dans la nuque.",
      "Je devrais avoir peur. Crier, courir, appeler quelqu'un.",
      "Je regarde mes mains trembler. Ce n'est plus de la peur. C'est plus ancien que ça, et mon corps s'en souvient mieux que moi."
    ],
    pauses:[2800, 3400, 2600, 3800],
    breathe:2600
  },
  {
    lines:[
      "Je revois Lily. Pas celle du cercueil. Celle d'avant, qui riait en me traitant d'idiote, qui me poussait l'épaule pour rigoler.",
      "Puis Lily qui ne rit plus. Elle recule d'un pas, sans un mot.",
      "Entre ces deux images, il y a un moment que je n'arrive pas à regarder. Ma mémoire l'a rangé quelque part et a fermé à clé.",
      "« T'es sérieuse ? »",
      "Sa voix a cassé sur ce mot-là. Ça, je m'en souviens. Le reste est flou, comme une photo bougée."
    ],
    clsList:[null,null,null,'quote',null],
    pauses:[3000, 2400, 3400, 2800, 3400],
    breathe:2400
  },
  {
    lines:[
      "Je me souviens de mains qui repoussent quelque chose. Les miennes ? Les siennes ? Dans ce souvenir, je ne sais plus à qui elles appartiennent.",
      "Elle pleurait sans bruit. Pas de sanglots, seulement des larmes, comme si elle avait déjà accepté ce que je refuse encore de nommer.",
      "« Pourquoi ? »",
      "Elle l'a soufflé plus qu'elle ne l'a dit. Je n'avais pas de réponse. Je n'en ai toujours pas."
    ],
    clsList:[null,null,'quote',null],
    pauses:[3400, 3200, 2800, 3600],
    breathe:2800
  },
  {
    lines:[
      "Elle est montée sur le toit. Ou c'est moi. Le souvenir se dédouble, deux photos prises au même endroit à des années d'écart.",
      "Le vent. Le bord. Quelqu'un sourit, mais pas d'un sourire heureux. Un sourire qui a renoncé.",
      "« On n'en parle pas. Ça n'a jamais eu lieu. »",
      "Je tends la main. Ou c'est elle. Je ne sais plus laquelle des deux devait retenir l'autre.",
      "« Je t'aimais. »",
      "Un pas en arrière. Le vide."
    ],
    clsList:[null,null,'quote',null,'quote',null],
    pauses:[3200, 3000, 3200, 3400, 2800, 4000],
    breathe:3000
  },
  {
    lines:[
      "Le téléphone vibre encore contre le sol. Je le ramasse. L'écran est fendu, mais je lis le message.",
      "« Il n'y a jamais eu personne d'autre. »",
      "Je regarde mes mains. La porte ouverte. Le couloir vide.",
      "Je ne sais pas ce que ça veut dire. Ou je le sais, et je n'ai plus la force de me le dire avec des mots."
    ],
    clsList:[null,'quote',null,null],
    pauses:[3000, 3400, 2800, 4200],
    breathe:3000,
    reveal:true
  },
  {
    lines:[
      "Je me relève, lentement. Mon corps a l'air d'avoir déjà décidé quelque chose que ma tête découvre à peine.",
      "Je marche jusqu'à la fenêtre. L'air froid me touche le visage avant que je l'ouvre.",
      "En bas, la rue est vide. Je ne choisis plus entre me souvenir et oublier.",
      "Je me demande si elle m'attend.",
      "Dans la pièce noire, l'écran du téléphone s'éteint tout seul."
    ],
    pauses:[3200, 3000, 3800, 3400, 4000],
    breathe:2000
  }
];

