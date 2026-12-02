/*
 * hasard.js - Générateur de nombres pseudo-aléatoires à graine fixe
 *
 * Même générateur que c/hasard.c (Lehmer, Park et Miller) :
 *     x <- (x * 48271) mod 2147483647
 * On ne prend pas Math.random : on ne peut pas lui donner de graine.
 *
 * Le plus grand produit vaut environ 1,04 x 10^14, en dessous de 2^53 :
 * le calcul est exact avec les nombres JavaScript, donc la suite est
 * exactement la même qu'en C.
 */

const MULTIPLICATEUR = 48271;
const MODULE = 2147483647;

/* Dernier nombre de la suite. */
let etat = 1;

/* Fixe le point de départ de la suite (graine entre 1 et 2147483646). */
function initialiser_hasard(graine) {
    etat = graine;
}

/* Renvoie un entier "au hasard" entre 0 et borne - 1 (borne >= 1). */
function entier_au_hasard(borne) {
    /* Nombre suivant de la suite (toujours entre 1 et MODULE - 1). */
    etat = (etat * MULTIPLICATEUR) % MODULE;
    /* Le reste de la division par borne est entre 0 et borne - 1. */
    return etat % borne;
}

module.exports = {
    initialiser_hasard: initialiser_hasard,
    entier_au_hasard: entier_au_hasard
};
