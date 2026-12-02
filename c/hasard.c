/*
 * hasard.c - Générateur de nombres pseudo-aléatoires à graine fixe
 *
 * Générateur de Lehmer (Park et Miller) :  x <- (x * 48271) mod 2147483647
 *
 * Avec la même graine, il donne toujours la même suite de nombres, sur tous
 * les ordinateurs, et exactement la même qu'en JavaScript (javascript/hasard.js).
 * On ne prend pas rand() : sa formule change d'un système à l'autre.
 *
 * Le plus grand produit vaut environ 1,04 x 10^14 : il tient dans un long long.
 */

#include "hasard.h"

#define MULTIPLICATEUR 48271
#define MODULE 2147483647

/* Dernier nombre de la suite. */
static long long etat = 1;

void initialiser_hasard(long long graine)
{
    etat = graine;
}

int entier_au_hasard(int borne)
{
    /* Nombre suivant de la suite (toujours entre 1 et MODULE - 1). */
    etat = (etat * MULTIPLICATEUR) % MODULE;
    /* Le reste de la division par borne est entre 0 et borne - 1. */
    return (int)(etat % borne);
}
