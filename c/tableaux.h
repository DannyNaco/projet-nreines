/*
 * tableaux.h - Approche 2 du socle : backtracking avec tableaux d'occupation (fiche E2)
 */

#ifndef TABLEAUX_H
#define TABLEAUX_H

#include <stdbool.h>

/*
 * Même parcours que l'approche naïve, mais trois tableaux de booléens
 * disent immédiatement si une colonne ou une diagonale est déjà occupée.
 *
 * Paramètres et valeur renvoyée : exactement les mêmes que resoudre_naif
 * (voir naif.h).
 */
long long resoudre_tableaux(int taille_parking, bool mode_tout,
                            int colonne_de_la_ligne[], long long *nombre_noeuds);

#endif /* TABLEAUX_H */
