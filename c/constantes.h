/*
 * constantes.h - Constantes partagées par tous les fichiers du programme
 */

#ifndef CONSTANTES_H
#define CONSTANTES_H

/* Taille maximale du parking acceptée par le programme. */
#define TAILLE_MAX 10000

/* Min-conflits : graine fixe du générateur pseudo-aléatoire. */
#define GRAINE 42

/* Min-conflits : nombre maximal de déplacements par essai = N fois cette valeur.
   Au-delà, on recommence avec un nouveau placement au hasard. */
#define DEPLACEMENTS_PAR_LIGNE 10

/* Min-conflits : nombre maximal d'essais. Au-delà, on abandonne
   (c'est le cas pour N = 2 et N = 3, qui n'ont aucun placement). */
#define NOMBRE_MAX_ESSAIS 100

#endif /* CONSTANTES_H */
