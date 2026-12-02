/*
 * naif.c - Approche 1 du socle : backtracking naïf (fiche E1)
 *
 * On place une caméra par ligne, de haut en bas. Sur chaque ligne, on essaie
 * les colonnes de gauche à droite. Si la case n'est attaquée par aucune caméra
 * déjà posée, on y pose une caméra et on passe à la ligne suivante.
 * Si aucune colonne ne convient, on revient à la ligne précédente.
 */

#include <stdbool.h>

#include "naif.h"

/* Variables du module, partagées par les fonctions récursives ci-dessous. */
static int taille;
static bool chercher_tout;
static int *colonne_de;
static long long noeuds;
static long long nombre_solutions;
static bool solution_trouvee;

/* Renvoie true si une caméra déjà posée (lignes 0 à ligne - 1)
   attaque la case (ligne, colonne). */
static bool attaquee(int ligne, int colonne)
{
    for (int l = 0; l < ligne; l++) {
        int c = colonne_de[l];

        /* Écart entre les colonnes, en valeur absolue. */
        int ecart_colonnes = c - colonne;
        if (ecart_colonnes < 0) {
            ecart_colonnes = -ecart_colonnes;
        }

        /* Même colonne, ou même diagonale (écart de colonnes = écart de lignes). */
        if (c == colonne || ecart_colonnes == ligne - l) {
            return true;
        }
    }
    return false;
}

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
        if (!attaquee(ligne, colonne)) {
            colonne_de[ligne] = colonne;
            noeuds++;
            placer(ligne + 1);
        }
    }
}

long long resoudre_naif(int taille_parking, bool mode_tout,
                        int colonne_de_la_ligne[], long long *nombre_noeuds)
{
    taille = taille_parking;
    chercher_tout = mode_tout;
    colonne_de = colonne_de_la_ligne;
    noeuds = 0;
    nombre_solutions = 0;
    solution_trouvee = false;

    placer(0);

    *nombre_noeuds = noeuds;
    return nombre_solutions;
}
