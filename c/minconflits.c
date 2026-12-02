/*
 * minconflits.c - Approfondissement : min-conflits (fiche E3)
 *
 * 1. On pose une caméra au hasard sur chaque ligne.
 * 2. Tant qu'il reste des lignes en conflit :
 *      - on choisit l'une d'elles au hasard ;
 *      - on compte, pour chaque colonne, les conflits qu'aurait sa caméra ;
 *      - on la déplace vers la colonne qui en a le moins
 *        (en cas d'égalité, au hasard parmi les meilleures).
 * 3. Après N x DEPLACEMENTS_PAR_LIGNE déplacements sans succès, on recommence
 *    avec un nouveau placement au hasard (au plus NOMBRE_MAX_ESSAIS fois).
 *
 * Pour compter les conflits d'une case, on parcourt toutes les autres
 * caméras (coût N). Un déplacement coûte donc de l'ordre de N x N opérations.
 */

#include "constantes.h"
#include "hasard.h"
#include "minconflits.h"

/* Variables du module. */
static int taille;
static int *colonne_de;
static int lignes_en_conflit[TAILLE_MAX];
static int meilleures_colonnes[TAILLE_MAX];

/* Valeur absolue, écrite à la main. */
static int valeur_absolue(int nombre)
{
    if (nombre < 0) {
        return -nombre;
    }
    return nombre;
}

/* Nombre de caméras des AUTRES lignes qui attaquent la case (ligne, colonne). */
static int compter_conflits(int ligne, int colonne)
{
    int conflits = 0;
    for (int l = 0; l < taille; l++) {
        if (l != ligne) {
            int c = colonne_de[l];
            if (c == colonne || valeur_absolue(c - colonne) == valeur_absolue(l - ligne)) {
                conflits++;
            }
        }
    }
    return conflits;
}

/* Range dans lignes_en_conflit les lignes dont la caméra est attaquée,
   et renvoie leur nombre. */
static int chercher_lignes_en_conflit(void)
{
    int nombre = 0;
    for (int ligne = 0; ligne < taille; ligne++) {
        if (compter_conflits(ligne, colonne_de[ligne]) > 0) {
            lignes_en_conflit[nombre] = ligne;
            nombre++;
        }
    }
    return nombre;
}

/* Déplace la caméra de la ligne vers une colonne qui a le moins de conflits. */
static void deplacer_vers_meilleure_colonne(int ligne)
{
    int minimum = taille;
    int nombre_meilleures = 0;

    for (int colonne = 0; colonne < taille; colonne++) {
        int conflits = compter_conflits(ligne, colonne);
        if (conflits < minimum) {
            /* Nouveau minimum : on oublie les meilleures colonnes trouvées avant. */
            minimum = conflits;
            nombre_meilleures = 0;
        }
        if (conflits == minimum) {
            meilleures_colonnes[nombre_meilleures] = colonne;
            nombre_meilleures++;
        }
    }

    /* Égalité : on tire au hasard une des meilleures colonnes. */
    colonne_de[ligne] = meilleures_colonnes[entier_au_hasard(nombre_meilleures)];
}

long long resoudre_minconflits(int taille_parking, int colonne_de_la_ligne[],
                               long long *nombre_noeuds)
{
    long long deplacements = 0;
    int deplacements_max = DEPLACEMENTS_PAR_LIGNE * taille_parking;

    taille = taille_parking;
    colonne_de = colonne_de_la_ligne;
    initialiser_hasard(GRAINE);

    for (int essai = 0; essai < NOMBRE_MAX_ESSAIS; essai++) {
        /* Placement complet au hasard : une caméra par ligne. */
        for (int ligne = 0; ligne < taille; ligne++) {
            colonne_de[ligne] = entier_au_hasard(taille);
        }

        /* Réparation, tant qu'il reste des conflits et des déplacements autorisés. */
        int deplacements_de_l_essai = 0;
        int nombre_en_conflit = chercher_lignes_en_conflit();
        while (nombre_en_conflit > 0 && deplacements_de_l_essai < deplacements_max) {
            int ligne = lignes_en_conflit[entier_au_hasard(nombre_en_conflit)];
            deplacer_vers_meilleure_colonne(ligne);
            deplacements++;
            deplacements_de_l_essai++;
            nombre_en_conflit = chercher_lignes_en_conflit();
        }

        if (nombre_en_conflit == 0) {
            *nombre_noeuds = deplacements;
            return 1;
        }
    }

    /* Aucun placement trouvé après NOMBRE_MAX_ESSAIS essais. */
    *nombre_noeuds = deplacements;
    return 0;
}
