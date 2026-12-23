# Glossaire — Site CV de Maxime Morotti

Portfolio en ligne, sur le long terme, qui met en avant le profil de Maxime (infos du CV + projets).

## Termes

**Visiteur**
Toute personne qui arrive sur le site (recruteur, école, curieux). Arrive par défaut sur la version anglaise.
_À éviter_ : utilisateur, client

**Langue d'affichage**
Français ou anglais, choisie par le Visiteur via un bouton FR/EN. Anglais par défaut.

**Projet vitrine**
Projet présenté sur le site pour illustrer une compétence. Peut venir du GitHub personnel de Maxime ou de l'organisation de l'école (EPF-MDE), ou ne pas avoir de code accessible du tout.
_À éviter_ : repo (un Projet vitrine n'est pas forcément un dépôt)

**Fiche projet**
Présentation d'un Projet vitrine : contexte, rôle de Maxime, stack, résultat, lien (ou « code non public ») et une ou deux images.

**Compétence**
Savoir-faire affiché sur le site (ex. RAG, Docker). Chaque Compétence est prouvée par les Projets vitrine, Expériences ou TP guidés qui l'utilisent, jamais par un niveau auto-évalué.
_À éviter_ : jauge, niveau, pourcentage

**Expérience**
Poste réellement occupé (NTICO, COLAS, cours particuliers). Une Expérience peut aussi avoir sa Fiche projet (cas de NTICO, présenté sans code ni capture d'écran, avec un schéma d'architecture redessiné). Chez NTICO, Maxime a travaillé seul, encadré par son tuteur (points d'avancement plusieurs fois par semaine, méthode agile).

**Projet de semestre**
Projet d'équipe de l'EPF, mené pendant un semestre en méthode agile (une semaine sur trois) pour un client réel. Exemples : OceENS (client : l'EPF), GUESS.ARC (client : un élève, projet de recherche). Maxime y touche à toutes les parties, mais jamais seul.

**Projet de cours**
Travail scolaire mené en autonomie, seul ou en binôme (ex. 7_Continent, TSA project). Peut être un Projet vitrine.

**TP guidé**
Travail scolaire qui suit un énoncé pas à pas (ex. Devops, projet NLP, fork de MATHutrice). Ce n'est jamais un Projet vitrine, mais il peut prouver une Compétence.
_À éviter_ : « cours » tout court, qui ne dit pas si le travail était guidé ou autonome

**Guide**
Le chatbot du site. Il aide le Visiteur à s'orienter dans le site et répond à des questions simples sur Maxime, dans la langue du Visiteur (celle de sa question, qui peut différer de la Langue d'affichage). C'est une aide à la lecture, pas une source d'information en plus du site. Il peut aussi faire des Actions du Guide. Construit en dernier, une fois le site stable.
_À éviter_ : assistant, IA

**Action du Guide**
Déplacement que le Guide fait faire au Visiteur dans le site, à sa place : aller à une section, ouvrir une Fiche projet, changer la Langue d'affichage, ouvrir l'aperçu du CV, passer le site en thème clair ou sombre. Une Action du Guide ne quitte jamais le site, n'écrit rien et ne contacte personne.
_À éviter_ : outil, tool (c'est un détail de mise en œuvre)

**Question témoin**
Question posée au Guide pour vérifier sa réponse : on écrit à l'avance les faits qu'elle doit contenir, les mots qu'elle ne doit pas contenir et l'Action du Guide attendue. L'ensemble forme le **Jeu de Questions témoins**, posé au vrai modèle avant chaque Release.
_À éviter_ : question de référence (la Référence est le tuteur NTICO)

**Visite**
Un onglet ouvert sur le site, de son ouverture à sa fermeture. Chaque Visite reçoit un identifiant tiré au hasard, qui ne dit rien de la personne et disparaît avec l'onglet. Les erreurs du Guide sont comptées par Visite : un même Visiteur avec deux onglets fait deux Visites.
_À éviter_ : user, utilisateur, session (trop vague)

**Engagement**
Activité bénévole de Maxime (assistant professeur de judo, Restos du Cœur). Ce n'est ni une Expérience ni un Projet vitrine.

**Référence**
Personne qui a encadré Maxime et qu'on peut citer : Emmanuel Santerne, son tuteur chez NTICO. Elle est nommée une seule fois, dans l'Expérience concernée, jamais ailleurs sur le site.

**Information privée**
Ce qui ne doit jamais apparaître sur le site ni dans les réponses du Guide : les candidatures (entreprises visées), les lettres de motivation, les documents internes d'une entreprise (chartes, règlements, captures de ses outils) et les données personnelles (adresse, numéro de sécurité sociale, proches).

**Release**
Version stable du site, prête à être publiée en ligne. La première Release est visée environ 2 à 3 semaines après le 2026-12-05.

**Architecture Check**
Le job `architecture` de la CI : il vérifie deux règles d'imports (le contenu, la page et le Worker ne dépendent que de ce qui leur est permis ; hors du contenu, on ne le lit que par son entrée `src/content`) et nomme chaque import fautif. Terme du cours Complex Web Services, gardé en anglais.

**Staging**
Version du site envoyée à Cloudflare pour un commit de `main`, qui ne reçoit aucun Visiteur et répond sur sa propre URL de prévisualisation. Un test rapide l'y vérifie avant toute mise en production.
_À éviter_ : préproduction, recette

**Promotion**
Passage en production, à 100 % du trafic, de la plus récente version passée par le Staging, sans rien reconstruire. Une version dont le Staging a échoué est sautée, et le log de la Promotion le dit.
_À éviter_ : déploiement (le déploiement s'arrête au Staging), mise en ligne
