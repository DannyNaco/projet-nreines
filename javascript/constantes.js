/*
 * constantes.js - Constantes partagées par tous les fichiers du programme
 *
 * Mêmes valeurs que c/constantes.h.
 */

/* Taille maximale du parking acceptée par le programme. */
const TAILLE_MAX = 10000;

/* Min-conflits : graine fixe du générateur pseudo-aléatoire. */
const GRAINE = 42;

/* Min-conflits : nombre maximal de déplacements par essai = N fois cette valeur.
   Au-delà, on recommence avec un nouveau placement au hasard. */
const DEPLACEMENTS_PAR_LIGNE = 10;

/* Min-conflits : nombre maximal d'essais. Au-delà, on abandonne
   (c'est le cas pour N = 2 et N = 3, qui n'ont aucun placement). */
const NOMBRE_MAX_ESSAIS = 100;

module.exports = {
    TAILLE_MAX: TAILLE_MAX,
    GRAINE: GRAINE,
    DEPLACEMENTS_PAR_LIGNE: DEPLACEMENTS_PAR_LIGNE,
    NOMBRE_MAX_ESSAIS: NOMBRE_MAX_ESSAIS
};
