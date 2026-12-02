/*
 * minconflits.h - Approfondissement : min-conflits (fiche E3)
 */

#ifndef MINCONFLITS_H
#define MINCONFLITS_H

/*
 * Part d'un placement complet au hasard (une caméra par ligne), puis le répare :
 * on choisit au hasard une ligne en conflit et on déplace sa caméra vers la
 * colonne qui a le moins de conflits. Des compteurs par colonne et par
 * diagonale donnent le nombre de conflits d'une case en temps constant.
 *
 * Pas de paramètre mode_tout : min-conflits ne sait pas compter tous les placements.
 *
 * Paramètres :
 *   taille_parking      : N
 *   colonne_de_la_ligne : tableau de N cases, qui contient le placement trouvé
 *   nombre_noeuds       : reçoit le nombre de déplacements (tous essais confondus)
 *
 * Renvoie 1 si un placement est trouvé, 0 sinon.
 */
long long resoudre_minconflits(int taille_parking, int colonne_de_la_ligne[],
                               long long *nombre_noeuds);

#endif /* MINCONFLITS_H */
