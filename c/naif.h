/*
 * naif.h - Approche 1 du socle : backtracking naïf (fiche E1)
 */

#ifndef NAIF_H
#define NAIF_H

#include <stdbool.h>

/*
 * Place les caméras ligne par ligne, de haut en bas, en essayant les
 * colonnes de 0 à N - 1. Pour savoir si une case est libre, on parcourt
 * toutes les caméras déjà posées.
 *
 * Paramètres :
 *   taille_parking      : N, le nombre de lignes et de colonnes
 *   mode_tout           : false = s'arrêter au premier placement,
 *                         true  = compter tous les placements
 *   colonne_de_la_ligne : tableau de N cases ; en mode "un placement",
 *                         il contient le placement trouvé
 *   nombre_noeuds       : reçoit le nombre de caméras posées pendant la recherche
 *
 * Renvoie le nombre de placements trouvés (0 ou 1 en mode "un placement").
 */
long long resoudre_naif(int taille_parking, bool mode_tout,
                        int colonne_de_la_ligne[], long long *nombre_noeuds);

#endif /* NAIF_H */
