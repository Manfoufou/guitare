# Guitare v1.9 : accords et notes du manche (PWA)

Application pour mémoriser les **accords de guitare** et les **notes sur le manche**, dans le même esprit
que l'application Vocabulaire. C'est une **application web installable (PWA)** : une fois installée sur Android,
elle a son icône, s'ouvre en plein écran et **fonctionne sans connexion Internet**. Accordage standard (Mi La Ré Sol Si Mi).

## Contenu du dossier

| Fichier | Rôle |
|---|---|
| `index.html` | Toute l'application (écrans, accords, son, logique, styles) |
| `manifest.webmanifest` | Nom, icône et couleurs de l'appli installée |
| `sw.js` | Fonctionnement hors connexion |
| `icon-192.png`, `icon-512.png` | Icônes |

## Les modes

### 🎸 Accords
- **🔎 Reconnaître** : un diagramme d'accord s'affiche, choisis son nom parmi 4 propositions.
  Les mauvaises réponses proposées sont plausibles (même fondamentale, même type ou notes en commun).
  Après la réponse : le nom des notes sur le diagramme, la fondamentale en rouge, et la composition (ex. Do (1) · Mi (3) · Sol (5)).
  - **🎧 À l'oreille** : l'accord est caché, tu ne l'entends que (🔊 gratté, 🎼 arpège).
- **✋ Placer les doigts** : un nom d'accord est donné, place les doigts sur un morceau de manche de 5 cases
  (▲ ▼ pour monter ou descendre le long du manche). Touche au-dessus du sillet pour jouer une corde à vide (○) ou l'étouffer (×).
  La tablature (ex. `x32010`) s'affiche en direct, et 🔊 fait entendre ta position.
  - **Toute position juste est acceptée**, pas seulement celle du livre : l'appli vérifie les notes jouées.
  - En cas d'erreur, elle explique : note manquante, note en trop (avec la corde), basse qui n'est pas la fondamentale
    (renversement, ex. C/E), écart de cases impossible, plus de 4 doigts nécessaires.
  - Puis elle montre les positions de référence (touche-les pour les écouter). Bouton **Réessayer**.
- **🧩 Notes de l'accord** (v1.2) : pour savoir de quelles notes est fait chaque accord, avec trois exercices qui suivent aussi le parcours :
  - **Quelles notes ?** : un nom d'accord est donné, touche ses notes parmi les 12 (vertes = trouvées, orange = oubliées, rouges = en trop) ;
  - **Quel accord ?** : des notes sont données (ex. Do – Mi – Sol), trouve le nom de l'accord ;
  - **Rôle d'une note** : sur le schéma, une note est marquée « ? » : est-ce la tonique, la tierce, la quinte, la septième… ?
  - Après chaque réponse : la **règle chromatique** (les 12 demi-tons depuis la tonique, notes de l'accord en couleur) et la **formule**
    (ex. majeur = tonique + 4 demi-tons + 3 demi-tons). Un rappel « 📘 Comment se construit un accord ? » est en bas de l'écran et dans le Dico.
- **📈 Parcours progressif** (par défaut, v1.1) : 17 niveaux dans l'ordre classique d'apprentissage :
  1. Mi, La, Ré · 2. Mim, Lam, Rém · 3. Sol, Do · 4. Mi7, La7, Ré7 · 5. Sol7, Do7, Si7 · 6. m7 et maj7 (Lam7, Mim7, Rém7, Domaj7, Famaj7)
  · 7. le petit Fa · 8. sus et add9 · 9. power chords · 10–11. barré forme de Mi (Fa, Sol, La ; Fam, Fa♯m, Solm)
  · 12–13. barré forme de La (Si♭, Si, Do, Ré ; Sim, Dom, Do♯m) · 14. barrés 7 et m7 · 15. maj7 ouverts
  · 16. tous les barrés et power chords (12 tons) · 17. accords avancés.
  - Un niveau se débloque quand **80 % de ses accords sont maîtrisés** (3 bonnes réponses d'affilée). Les accords des niveaux précédents continuent de revenir en révision ; ceux du niveau en cours sortent deux fois plus souvent.
  - Progression séparée pour « Reconnaître » et « Placer ». Les mauvaises réponses proposées sont prises parmi les accords déjà vus.
  - En mode Placer, la forme demandée est indiquée (position ouverte, barré sur la 6e ou la 5e corde).
  - Boutons « Niveau précédent » et « Je connais déjà : niveau suivant » dans les options.
- **✅ Mes accords** (v1.5) : tous les accords connus, classés par famille avec leur schéma (touche pour écouter), et une révision limitée à ces accords.
  - Un accord est « connu » après 3 bonnes réponses d'affilée (Reconnaître ou Placer), ou quand son niveau du parcours est passé. Il le reste après une erreur, mais apparaît alors dans **À revoir**.
  - **📋 Liste** ou **🔁 Réviser** (avec Reconnaître, Placer ou Notes), sur **Tous** ou seulement **À revoir**. Aussi accessible depuis Progrès.
- **🎛️ Libre** : choix des **catégories** (cumulables, dans « Options ») : ouverts de base, 7e/maj7/sus (ouverts), power chords,
  barrés majeurs/mineurs, barrés 7/m7, avancés (maj7, m7♭5, dim7, 6, 9, aug…). 128 accords, 181 positions.

### 🎯 Notes
- **🏷️ Nommer** : une case est marquée sur le manche, choisis le nom de la note. Ensuite, toutes les autres positions de cette note s'affichent.
- **👆 Trouver** : un nom de note est donné…
  - **sur une corde** : trouve-la sur la corde indiquée (surlignée) ;
  - **toutes les positions** : trouve toutes les positions de cette note sur le manche (les erreurs sont comptées).
- **🎧 Oreille** : une note est jouée sur une corde ; touche les cases pour comparer le son, puis valide (la bonne note à l'octave près est acceptée).
- **🎤 Micro** (v1.3) : une voix annonce une note et une corde (« Do, corde de La »), tu la joues sur ta vraie guitare et le téléphone écoute.
  Si une seule corde est choisie dans les options, seule la note est annoncée (« Do »).
  - Juste : il passe tout seul à la suivante. Faux : il dit la note entendue, montre la bonne case, et attend que tu la joues.
  - **Toutes les cordes** (dans les options) : la même note à jouer sur chaque corde, de la plus grave à la plus aiguë.
  - Le micro reconnaît la hauteur exacte, mais pas la corde. Entre les cases 0 et 3, chaque son n'existe qu'à un seul endroit ;
    plus haut, l'appli ne peut pas savoir si le même son a été joué sur une autre corde.
  - Conseils : guitare accordée, une corde à la fois, téléphone tout près. Le micro demande une autorisation et une adresse https.
    Le son est analysé sur l'appareil : rien n'est enregistré ni envoyé. La voix est celle du téléphone.
- **Options** : cordes travaillées, cases (0–3, 0–5, 0–7, 0–12, 0–15), notes naturelles seulement.
  Conseil : commencer par les cases 0–5 en notes naturelles, puis élargir.

### 🎼 Gammes (v1.1)
Pentatonique **mineure**, **majeure** et **gamme blues** (penta mineure + note bleue ♭5, en violet), dans les 12 tonalités et les **5 positions** (motifs de 2 notes par corde ; la position 1 commence par la tonique sur la 6e corde).
- **👀 Voir** : la position (ou plusieurs, ou le manche entier) avec les degrés (1, ♭3, 4, 5, ♭7) ou les noms des notes, la gamme relative,
  et **▶ Monter et descendre** : l'appli joue la gamme en allumant chaque note, au tempo choisi (40 à 200), pour jouer avec elle.
- **✍️ Compléter** : place toutes les notes d'une position (avec ou sans l'aide des toniques). Les erreurs sont comptées.
- **🔢 Degrés** : une note de la position est marquée « ? », dis quel degré c'est (tonique, ♭3, 5, ♭7…) : la base pour viser les bonnes notes en solo.
- **🎧 Imiter** : l'appli joue une courte phrase (3 à 6 notes) dans la position ; rejoue-la à l'oreille (🐢 pour l'écouter lentement).
- **🎤 Jouer** (v1.4) : tu joues sur ta vraie guitare et le téléphone écoute. Trois niveaux d'aide : toutes les notes affichées, toniques seules, rien.
  - **Monter et descendre** : toute la position, note par note ; les erreurs sont comptées, la vitesse mesurée (notes / minute) et le record gardé. L'octave n'est pas vérifiée.
  - **Degré annoncé** : la voix dit « tierce mineure », « quinte »… et tu le joues dans la position.
- La **progression conseillée** est rappelée dans les options : position 1 de La mineur → compléter → degrés → autres tonalités → positions 2 et 5, puis 3 et 4 → imiter → blues → penta majeure.

### 📖 Dico
- **Accords** : tous les accords d'une fondamentale, avec le nom des notes et leur rôle. Touche pour écouter, une deuxième fois pour l'arpège.
- **Le manche** : toutes les notes des cases 0 à 12, ou seulement une note (ex. tous les Sol). Touche une case pour l'entendre.

### 📊 Progrès
- Objectif de réponses du jour, série de jours 🔥, taux de réussite.
- Niveau atteint dans le parcours, tableau des accords par niveau : maîtrisé (3 justes d'affilée), en cours, raté, jamais vu — pour reconnaître et pour placer.
- Gammes : chaque position (compléter / imiter / jouer) et chaque degré.
- **Carte du manche** : chaque case colorée selon ta réussite (rouge = à travailler).
- Réglages : notation **Do Ré Mi / C D E / les deux**, dièses ou bémols, manche vertical ou horizontal
  (auto : vertical sur téléphone, horizontal sur grand écran), **taille du manche** (petit, ajusté à l'écran, grand), **gaucher**, son, volume, objectif du jour.

## Apprentissage
Comme pour le vocabulaire, les éléments ratés ou jamais vus reviennent plus souvent,
ceux réussis 3 fois d'affilée beaucoup moins. Les statistiques restent **uniquement sur le téléphone**.

## Le son
Depuis la v1.6, deux **vraies guitares enregistrées** : **folk** (par défaut) et **classique**. 25 notes sont enregistrées (dossier `sons/`, 2,3 Mo) ;
les autres sont déduites de la note la plus proche. Elles sont téléchargées une seule fois, puis disponibles hors connexion.
Tant qu'elles ne sont pas chargées, le son synthétique prend le relais.

Quatre sons **synthétiques** (corde pincée calculée, algorithme Karplus-Strong) restent au choix : folk, classique, électrique clair,
électrique saturé (idéal pour les power chords et la gamme blues). Choix dans Progrès → Réglages → Son de guitare, avec boutons « Essayer ».
Pense à monter le volume « multimédia » du téléphone.

Crédits (licence CC-BY 3.0) : voir `sons/CREDITS.txt`. Ne pas supprimer ce fichier : citer la source est la condition d'utilisation des sons.

## Le métronome (v1.9)
Dans le bandeau du haut, sur toutes les pages : le tempo ouvre le métronome, ▶ / ■ le démarre ou l'arrête. Il continue pendant les exercices.
- Tempo de 30 à 240, au curseur ou en tapant le rythme ; 2 à 7 temps ; 1 à 4 clics par temps ou shuffle ; sons bois, clic, batterie.
- Toucher un temps change son accent : normal, muet, accentué.
- **Accélérer peu à peu** : + n toutes les n mesures, jusqu'au tempo visé. **Mesures silencieuses** : garder le tempo seul.
- **Enchaîner des accords** : un accord à jouer et le suivant, tirés parmi les accords connus.
- **Mes tempos** : noter le tempo tenu par exercice. L'évolution et le temps de travail s'affichent dans Progrès.
- Il devient muet (le visuel continue) quand le micro écoute, pour ne pas fausser la reconnaissance.

## Affichage
Le manche ne bouge pas entre une réponse et la question suivante : le message et « Suivant » s'affichent dans un bandeau en bas (fonctions `paint` et `dock`).

## L'écoute au micro
Depuis la v1.7, l'appli repère chaque attaque, puis compare le son juste avant et juste après pour trouver la note qui vient d'apparaître,
même si d'autres cordes résonnent encore. Les chocs et frottements sont ignorés. Réglée sur de vrais enregistrements de guitare.
Depuis la v1.8, pour les notes isolées (Notes > Micro, Gammes > Degré annoncé) : la note attendue est acceptée tout de suite, une autre
n'est comptée fausse que si elle est confirmée pendant une demi-seconde. Une corde à vide (doigt qui se lève) n'est pas comptée comme une faute.
Joue une corde à la fois, téléphone tout près. Le son est analysé sur le téléphone, rien n'est envoyé.

## Installer sur le téléphone

Même méthode que pour Vocabulaire, avec GitHub Pages :

1. Crée un dépôt GitHub (par ex. `guitare`) et envoie-y le contenu de ce dossier
   (avec GitHub Desktop : *File → Add local repository*, puis *Publish repository*).
2. Sur github.com : *Settings → Pages → Branch : main / (root) → Save*.
   Au bout d'une minute, l'appli est en ligne à `https://<ton-compte>.github.io/guitare/`.
3. Sur le téléphone Android, ouvre cette adresse dans **Chrome**, puis menu ⋮ → **Installer l'application**.

## Tester sur le PC

```
python -m http.server 8766
```
(dans ce dossier) puis ouvrir http://localhost:8766.
Raccourcis clavier : 1–4 = réponses, Entrée = valider / suivant, Espace = réécouter.
