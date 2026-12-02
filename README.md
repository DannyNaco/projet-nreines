# Placement de caméras (problème des N reines)

Projet final du module « Algorithmie comparative », sujet D.

Le parking est un quadrillage N × N. Il faut poser exactement N caméras sans
que deux d'entre elles soient sur la même ligne, la même colonne ou la même
diagonale. Le programme cherche un placement, ou compte tous les placements.

Trois approches, chacune écrite en C et en JavaScript (Node.js), avec la même
sortie au caractère près :

| Algorithme    | Principe                                                                  |
|---------------|---------------------------------------------------------------------------|
| `naif`        | backtracking : pour tester une case, on parcourt les caméras déjà posées  |
| `tableaux`    | backtracking : trois tableaux d'occupation (colonnes et deux diagonales)  |
| `minconflits` | réparation d'un placement au hasard (graine fixe), avec compteurs         |

Équipe : Danny (socle et programme principal), hvmedx (min-conflits),
Jathushan Selvarajah (tableaux d'occupation, vérificateur, mesures).

## Prérequis

- un compilateur C et `make` (testé avec Apple clang 17, appelé par `gcc` sur macOS) ;
- Node.js (testé avec la version 22.19) ;
- Python 3 (testé avec la version 3.12) pour les scripts de test et de mesure ;
- matplotlib, seulement pour tracer les graphiques : `python3 -m pip install matplotlib`.

Sous Windows, le plus simple est WSL (voir `docs/kit_README.md`, étape 1).
Selon le système, la commande Python s'appelle `python3` ou `python`.

## Organisation du dépôt

```
c/            sources C, kit (commun.c, commun.h, lanceur_memoire.c, exemple.c), Makefile
javascript/   sources JavaScript (mêmes noms de fichiers et de fonctions qu'en C)
data/         rien à générer pour ce sujet (voir data/README.md)
tests/        cas de test (cas_tests.txt, cas_verificateur.txt) et placements de test
bench/        listes des cas de mesure
scripts/      comparer.py et mesurer.py (fournis), compter_noeuds.py, graphiques.py
results/      mesures (CSV) et graphiques (PNG)
docs/         README du kit, rapport et support d'oral
exemple/      programme d'exemple du kit
```

## 1. Compiler

Depuis le dossier `c/` :

```
make
```

Cela compile `nreines`, `verificateur`, `vide`, `exemple` et `lanceur_memoire`.
Avec clang (macOS), un avertissement sur `exemple.c` peut apparaître : ce fichier
vient du kit, il n'est pas utilisé par le projet.
Sans `make` :

```
gcc -std=c11 -O2 -Wall -Wextra -o nreines nreines.c naif.c tableaux.c minconflits.c hasard.c commun.c
gcc -std=c11 -O2 -Wall -Wextra -o verificateur verificateur.c commun.c
```

## 2. Lancer

Depuis la racine du dépôt :

```
c/nreines <algorithme> <N>            cherche un placement
c/nreines <algorithme> <N> tout       compte tous les placements (naif et tableaux)
node javascript/nreines.js <algorithme> <N> [tout]
```

Exemples :

```
$ c/nreines tableaux 8
SOLUTION 0 4 7 5 2 6 1 3
NOEUDS 113
TEMPS_MS 0.006

$ c/nreines naif 8 tout
SOLUTIONS 92
NOEUDS 2056
TEMPS_MS 0.122
```

- `SOLUTION` : pour chaque ligne, de haut en bas, la colonne de la caméra (numérotées à partir de 0).
  Le backtracking donne le premier placement dans l'ordre lexicographique.
- `AUCUNE_SOLUTION` s'il n'y a pas de placement (N = 2 et N = 3), `SOLUTIONS <nombre>` avec `tout`.
- `NOEUDS` : caméras posées pendant la recherche (backtracking) ou déplacements (min-conflits).
- `TEMPS_MS` (sur stderr) : durée de l'algorithme seul.
- Entrée invalide : `ERREUR <explication>` sur stderr et code de retour 1.
  N doit être un entier entre 1 et 10 000 ; la seule option est `tout` ;
  `minconflits` ne fonctionne pas avec `tout`.

## 3. Vérifier un placement

Le vérificateur contrôle qu'un placement (la sortie de `nreines`, rangée dans un fichier) est valide :

```
c/nreines minconflits 1000 > placement.txt
c/verificateur 1000 placement.txt
node javascript/verificateur.js 1000 placement.txt
```

Il affiche `VALIDE` (code 0) ou `INVALIDE <raison>` (code 1).

## 4. Tester

Les versions C et JavaScript doivent donner la même sortie et le même code de retour :

```
python3 scripts/comparer.py --cmd1 "c/nreines" --cmd2 "node javascript/nreines.js" --cas tests/cas_tests.txt
python3 scripts/comparer.py --cmd1 "c/verificateur" --cmd2 "node javascript/verificateur.js" --cas tests/cas_verificateur.txt
```

Résultat attendu : `57 cas identiques sur 57` et `20 cas identiques sur 20`.

## 5. Mesurer

Protocole : 5 répétitions par cas, médiane ; C compilé en `-O2` ; Node avec
3 exécutions d'échauffement ; limite de 60 s par exécution (DEPASSEMENT au-delà).
La mémoire est mesurée par `c/lanceur_memoire` (Linux, macOS, WSL).
Les mesures ajoutent des lignes aux CSV : supprimez-les avant de tout refaire.

```
# Programme vide (mémoire de base de chaque langage)
python3 scripts/mesurer.py --cmd "c/vide" --langage C --cas bench/cas_vide.txt --sortie results/vide.csv
python3 scripts/mesurer.py --cmd "node javascript/vide.js" --langage JavaScript --echauffement 3 --cas bench/cas_vide.txt --sortie results/vide.csv

# Socle et min-conflits, N = 4 à 32 (environ 15 minutes)
python3 scripts/mesurer.py --cmd "c/nreines" --langage C --cas bench/cas_mesures.txt --sortie results/mesures.csv
python3 scripts/mesurer.py --cmd "node javascript/nreines.js" --langage JavaScript --echauffement 3 --cas bench/cas_mesures.txt --sortie results/mesures.csv

# Nombre de noeuds de chaque cas
python3 scripts/compter_noeuds.py bench/cas_mesures.txt results/noeuds.csv

# Min-conflits, N = 100 à 10 000 (version optimisée)
python3 scripts/mesurer.py --cmd "c/nreines" --langage C --cas bench/cas_minconflits.txt --sortie results/minconflits_apres.csv
python3 scripts/mesurer.py --cmd "node javascript/nreines.js" --langage JavaScript --echauffement 3 --cas bench/cas_minconflits.txt --sortie results/minconflits_apres.csv

# Graphiques (results/graphique_*.png)
python3 scripts/graphiques.py
```

`results/minconflits_avant.csv` a été mesuré sur la version de min-conflits
d'avant l'optimisation (sans compteurs). Pour la remesurer :

```
# 1. reprendre les fichiers de min-conflits du commit 6f0995b (avant l'optimisation)
git checkout 6f0995b -- c/minconflits.c c/minconflits.h javascript/minconflits.js
(cd c && make -B nreines)
python3 scripts/mesurer.py --cmd "c/nreines" --langage C --cas bench/cas_minconflits.txt --sortie results/minconflits_avant.csv
python3 scripts/mesurer.py --cmd "node javascript/nreines.js" --langage JavaScript --echauffement 3 --cas bench/cas_minconflits.txt --sortie results/minconflits_avant.csv
# 2. revenir à la version optimisée
git checkout HEAD -- c/minconflits.c c/minconflits.h javascript/minconflits.js
(cd c && make -B nreines)
```

`make -B` force la recompilation : après un `git checkout`, `make` peut croire
que l'exécutable est à jour.

Machine des mesures de `results/` : Apple M4, macOS 15.5, Apple clang 17.0.0,
Node.js 22.19.0, Python 3.12.0.
