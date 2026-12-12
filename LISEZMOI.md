# Guitare v1.0 : accords et notes du manche (PWA)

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
- **Catégories** (cumulables, dans « Options ») : ouverts de base, 7e/maj7/sus (ouverts), power chords,
  barrés majeurs/mineurs, barrés 7/m7, avancés (maj7, m7♭5, dim7, 6, 9, aug…). 128 accords, 181 positions.

### 🎯 Notes
- **🏷️ Nommer** : une case est marquée sur le manche, choisis le nom de la note. Ensuite, toutes les autres positions de cette note s'affichent.
- **👆 Trouver** : un nom de note est donné…
  - **sur une corde** : trouve-la sur la corde indiquée (surlignée) ;
  - **toutes les positions** : trouve toutes les positions de cette note sur le manche (les erreurs sont comptées).
- **🎧 Oreille** : une note est jouée sur une corde ; touche les cases pour comparer le son, puis valide (la bonne note à l'octave près est acceptée).
- **Options** : cordes travaillées, cases (0–3, 0–5, 0–7, 0–12, 0–15), notes naturelles seulement.
  Conseil : commencer par les cases 0–5 en notes naturelles, puis élargir.

### 📖 Dico
- **Accords** : tous les accords d'une fondamentale, avec le nom des notes et leur rôle. Touche pour écouter, une deuxième fois pour l'arpège.
- **Le manche** : toutes les notes des cases 0 à 12, ou seulement une note (ex. tous les Sol). Touche une case pour l'entendre.

### 📊 Progrès
- Objectif de réponses du jour, série de jours 🔥, taux de réussite.
- Tableau des accords : maîtrisé (3 justes d'affilée), en cours, raté, jamais vu — pour reconnaître et pour placer.
- **Carte du manche** : chaque case colorée selon ta réussite (rouge = à travailler).
- Réglages : notation **Do Ré Mi / C D E / les deux**, dièses ou bémols, manche vertical ou horizontal
  (auto : vertical sur téléphone, horizontal sur grand écran), **gaucher**, son, volume, objectif du jour.

## Apprentissage
Comme pour le vocabulaire, les éléments ratés ou jamais vus reviennent plus souvent,
ceux réussis 3 fois d'affilée beaucoup moins. Les statistiques restent **uniquement sur le téléphone**.

## Le son
Le son est **synthétisé** dans le téléphone (algorithme de corde pincée Karplus-Strong) : pas de fichiers audio,
fonctionne hors connexion, chaque note est juste. Les accords sont grattés de la corde grave à l'aiguë.
Pense à monter le volume « multimédia » du téléphone.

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
