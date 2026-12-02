# Données

Ce dossier est prévu pour le générateur de données. Le sujet D n'en a pas besoin :

- le programme ne lit aucun fichier d'entrée : la seule donnée est la taille N,
  donnée sur la ligne de commande (`c/nreines tableaux 8`) ;
- les cas de mesure sont donc de simples listes d'arguments, dans `bench/` ;
- le seul élément aléatoire, le placement de départ de min-conflits, vient de
  notre propre générateur à graine fixe (`c/hasard.c`, `javascript/hasard.js`,
  graine `GRAINE` dans `c/constantes.h`) : les mesures sont reproductibles
  et les versions C et JavaScript tirent exactement les mêmes nombres.
