/*
 * hasard.h - Générateur de nombres pseudo-aléatoires à graine fixe
 */

#ifndef HASARD_H
#define HASARD_H

/* Fixe le point de départ de la suite. La graine doit être comprise
   entre 1 et 2147483646 (jamais 0, sinon la suite reste bloquée à 0). */
void initialiser_hasard(long long graine);

/* Renvoie un entier "au hasard" entre 0 et borne - 1 (borne >= 1). */
int entier_au_hasard(int borne);

#endif /* HASARD_H */
