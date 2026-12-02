/*
 * nreines.c - Programme principal du sujet D (placement de caméras)
 *
 * Le programme place N caméras sur un parking de N x N places, sans que
 * deux caméras soient sur la même ligne, la même colonne ou la même diagonale.
 *
 * Lancement :
 *     ./nreines <algorithme> <N>          cherche un seul placement
 *     ./nreines <algorithme> <N> tout     compte tous les placements
 *
 * Algorithmes : naif, tableaux, minconflits
 *
 * Sortie attendue (sur stdout) :
 *     SOLUTION <colonne de chaque ligne>, ou AUCUNE_SOLUTION, ou SOLUTIONS <nombre>
 *     NOEUDS <nombre>
 *
 * Compilation (depuis le dossier c/) :
 *     gcc -std=c11 -O2 -Wall -Wextra -o nreines nreines.c naif.c tableaux.c minconflits.c hasard.c commun.c
 */

#include <stdio.h>
#include <stdbool.h>
#include <string.h>

#include "commun.h"
#include "constantes.h"
#include "naif.h"
#include "tableaux.h"
#include "minconflits.h"

int main(int argc, char *argv[])
{
    const char *nom_algorithme;
    long long taille_parking = 0;
    bool mode_tout = false;
    int colonne_de_la_ligne[TAILLE_MAX];
    long long nombre_solutions = 0;
    long long nombre_noeuds = 0;
    double debut, duree;

    /* argv[0] = programme, argv[1] = algorithme, argv[2] = N, argv[3] = option (facultative) */
    if (argc != 3 && argc != 4) {
        erreur("utilisation : %s <algorithme> <N> [tout]", argv[0]);
    }

    /* On vérifie que l'algorithme demandé existe. */
    nom_algorithme = argv[1];
    if (strcmp(nom_algorithme, "naif") != 0
        && strcmp(nom_algorithme, "tableaux") != 0
        && strcmp(nom_algorithme, "minconflits") != 0) {
        erreur("algorithme inconnu : %s", nom_algorithme);
    }

    /* On vérifie que N est un entier compris entre 1 et TAILLE_MAX. */
    if (!texte_vers_entier(argv[2], &taille_parking)
        || taille_parking < 1 || taille_parking > TAILLE_MAX) {
        erreur("N doit etre un entier entre 1 et %d : %s", TAILLE_MAX, argv[2]);
    }

    /* La seule option possible est "tout". */
    if (argc == 4) {
        if (strcmp(argv[3], "tout") != 0) {
            erreur("option inconnue : %s (seule l'option tout existe)", argv[3]);
        }
        mode_tout = true;
    }

    /* Min-conflits trouve un placement, mais ne sait pas les compter tous. */
    if (mode_tout && strcmp(nom_algorithme, "minconflits") == 0) {
        erreur("minconflits ne peut pas compter tous les placements");
    }

    /* Le chronomètre entoure UNIQUEMENT l'algorithme. */
    debut = chrono_ms();
    if (strcmp(nom_algorithme, "naif") == 0) {
        nombre_solutions = resoudre_naif((int)taille_parking, mode_tout,
                                         colonne_de_la_ligne, &nombre_noeuds);
    } else if (strcmp(nom_algorithme, "tableaux") == 0) {
        nombre_solutions = resoudre_tableaux((int)taille_parking, mode_tout,
                                             colonne_de_la_ligne, &nombre_noeuds);
    } else {
        /* Seul minconflits reste possible (vérifié plus haut). */
        nombre_solutions = resoudre_minconflits((int)taille_parking,
                                                colonne_de_la_ligne, &nombre_noeuds);
    }
    duree = chrono_ms() - debut;

    /* Le résultat va sur stdout, le temps sur stderr. */
    if (mode_tout) {
        printf("SOLUTIONS %lld\n", nombre_solutions);
    } else if (nombre_solutions > 0) {
        printf("SOLUTION");
        for (int ligne = 0; ligne < taille_parking; ligne++) {
            printf(" %d", colonne_de_la_ligne[ligne]);
        }
        printf("\n");
    } else {
        printf("AUCUNE_SOLUTION\n");
    }
    printf("NOEUDS %lld\n", nombre_noeuds);
    afficher_temps("TEMPS_MS", duree);

    return 0;
}
