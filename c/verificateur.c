/*
 * verificateur.c - Vérifie qu'un placement de caméras est valide (sujet D)
 *
 * Le placement est lu dans un fichier qui contient la sortie de nreines :
 * la première ligne doit être "SOLUTION c0 c1 ... c(N-1)".
 * Le programme vérifie qu'il y a exactement N colonnes, toutes entre 0 et N - 1,
 * et qu'aucune colonne ni aucune diagonale ne contient deux caméras
 * (une caméra par ligne est garantie par le format : une colonne par ligne).
 *
 * Utile surtout pour min-conflits, dont le placement n'est pas le premier
 * dans l'ordre lexicographique : on ne peut pas le comparer à une valeur connue.
 *
 * Lancement :
 *     ./verificateur <N> <fichier>
 * Exemple :
 *     ./nreines minconflits 1000 > placement.txt
 *     ./verificateur 1000 placement.txt
 *
 * Sortie (stdout) : VALIDE (code 0) ou INVALIDE <raison> (code 1).
 *
 * Compilation :
 *     gcc -std=c11 -O2 -Wall -Wextra -o verificateur verificateur.c commun.c
 */

#include <stdio.h>
#include <stdbool.h>
#include <string.h>

#include "commun.h"
#include "constantes.h"

/* Longueur maximale de la ligne lue : N = 10000 colonnes d'au plus 4 chiffres,
   chacune précédée d'une espace, plus le mot SOLUTION. */
#define TAILLE_LIGNE 60000

/* Tableaux de taille fixe, en static pour ne pas encombrer la pile. */
static char texte_lu[TAILLE_LIGNE];
static char *mots[TAILLE_MAX + 2];
static bool colonne_occupee[TAILLE_MAX];
static bool diagonale_gauche_occupee[2 * TAILLE_MAX - 1];
static bool diagonale_droite_occupee[2 * TAILLE_MAX - 1];

int main(int argc, char *argv[])
{
    long long taille_parking = 0;
    int nombre_mots = 0;
    FILE *fichier;

    /* argv[1] = N, argv[2] = fichier qui contient le placement */
    if (argc != 3) {
        erreur("utilisation : %s <N> <fichier>", argv[0]);
    }
    if (!texte_vers_entier(argv[1], &taille_parking)
        || taille_parking < 1 || taille_parking > TAILLE_MAX) {
        erreur("N doit etre un entier entre 1 et %d : %s", TAILLE_MAX, argv[1]);
    }

    /* On lit la première ligne du fichier. */
    fichier = ouvrir_fichier(argv[2]);
    if (!lire_ligne(fichier, texte_lu, sizeof texte_lu)) {
        fclose(fichier);
        printf("INVALIDE fichier vide\n");
        return 1;
    }
    fclose(fichier);

    /* Elle doit commencer par SOLUTION, suivi d'exactement N colonnes. */
    nombre_mots = decouper(texte_lu, mots, TAILLE_MAX + 2);
    if (nombre_mots == 0 || strcmp(mots[0], "SOLUTION") != 0) {
        printf("INVALIDE la premiere ligne ne commence pas par SOLUTION\n");
        return 1;
    }
    if (nombre_mots - 1 != taille_parking) {
        printf("INVALIDE %d colonnes au lieu de %lld\n", nombre_mots - 1, taille_parking);
        return 1;
    }

    /* On pose les caméras une par une, comme dans tableaux.c. */
    for (int ligne = 0; ligne < taille_parking; ligne++) {
        long long colonne = 0;
        if (!texte_vers_entier(mots[ligne + 1], &colonne)
            || colonne < 0 || colonne >= taille_parking) {
            printf("INVALIDE ligne %d : colonne incorrecte (%s)\n", ligne, mots[ligne + 1]);
            return 1;
        }

        int numero_diagonale_gauche = ligne + (int)colonne;
        int numero_diagonale_droite = ligne - (int)colonne + (int)taille_parking - 1;

        if (colonne_occupee[colonne]) {
            printf("INVALIDE ligne %d : la colonne %lld est deja occupee\n", ligne, colonne);
            return 1;
        }
        if (diagonale_gauche_occupee[numero_diagonale_gauche]
            || diagonale_droite_occupee[numero_diagonale_droite]) {
            printf("INVALIDE ligne %d : une diagonale est deja occupee\n", ligne);
            return 1;
        }
        colonne_occupee[colonne] = true;
        diagonale_gauche_occupee[numero_diagonale_gauche] = true;
        diagonale_droite_occupee[numero_diagonale_droite] = true;
    }

    printf("VALIDE\n");
    return 0;
}
