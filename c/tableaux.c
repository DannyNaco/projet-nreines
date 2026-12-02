/*
 * tableaux.c - Approche 2 du socle : backtracking avec tableaux d'occupation (fiche E2)
 *
 * Même parcours que naif.c : une caméra par ligne, colonnes essayées de 0 à N - 1.
 * La différence : au lieu de parcourir les caméras déjà posées, on regarde
 * trois tableaux de booléens qui disent si une colonne ou une diagonale
 * est déjà occupée.
 *
 * Toutes les cases d'une même diagonale ont :
 *   - la même valeur de ligne + colonne pour la diagonale qui descend vers la gauche
 *     (diag1 dans la fiche E2) ;
 *   - la même valeur de ligne - colonne pour la diagonale qui descend vers la droite
 *     (diag2 dans la fiche E2). On ajoute N - 1 pour que l'indice ne soit jamais négatif.
 * Chaque tableau de diagonales a donc 2N - 1 cases (de 0 à 2N - 2).
 */

#include <stdbool.h>

#include "constantes.h"
#include "tableaux.h"

/* Variables du module, partagées par les fonctions récursives ci-dessous. */
static int taille;
static bool chercher_tout;
static int *colonne_de;
static long long noeuds;
static long long nombre_solutions;
static bool solution_trouvee;

/* Les trois tableaux d'occupation. */
static bool colonne_occupee[TAILLE_MAX];
static bool diagonale_gauche_occupee[2 * TAILLE_MAX - 1];
static bool diagonale_droite_occupee[2 * TAILLE_MAX - 1];

/* Pose une caméra sur la ligne donnée, puis sur les lignes suivantes. */
static void placer(int ligne)
{
    if (ligne == taille) {
        /* Une caméra sur chaque ligne : un placement est trouvé. */
        nombre_solutions++;
        if (!chercher_tout) {
            solution_trouvee = true;
        }
        return;
    }

    for (int colonne = 0; colonne < taille && !solution_trouvee; colonne++) {
        int numero_diagonale_gauche = ligne + colonne;
        int numero_diagonale_droite = ligne - colonne + taille - 1;

        if (!colonne_occupee[colonne]
            && !diagonale_gauche_occupee[numero_diagonale_gauche]
            && !diagonale_droite_occupee[numero_diagonale_droite]) {
            /* On pose la caméra : sa colonne et ses deux diagonales sont occupées. */
            colonne_occupee[colonne] = true;
            diagonale_gauche_occupee[numero_diagonale_gauche] = true;
            diagonale_droite_occupee[numero_diagonale_droite] = true;
            colonne_de[ligne] = colonne;
            noeuds++;

            placer(ligne + 1);

            /* On retire la caméra pour essayer la colonne suivante. */
            colonne_occupee[colonne] = false;
            diagonale_gauche_occupee[numero_diagonale_gauche] = false;
            diagonale_droite_occupee[numero_diagonale_droite] = false;
        }
    }
}

long long resoudre_tableaux(int taille_parking, bool mode_tout,
                            int colonne_de_la_ligne[], long long *nombre_noeuds)
{
    taille = taille_parking;
    chercher_tout = mode_tout;
    colonne_de = colonne_de_la_ligne;
    noeuds = 0;
    nombre_solutions = 0;
    solution_trouvee = false;

    /* Au départ, aucune colonne et aucune diagonale n'est occupée. */
    for (int i = 0; i < taille; i++) {
        colonne_occupee[i] = false;
    }
    for (int i = 0; i < 2 * taille - 1; i++) {
        diagonale_gauche_occupee[i] = false;
        diagonale_droite_occupee[i] = false;
    }

    placer(0);

    *nombre_noeuds = noeuds;
    return nombre_solutions;
}
