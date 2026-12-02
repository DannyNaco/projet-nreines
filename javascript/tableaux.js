/*
 * tableaux.js - Approche 2 du socle : backtracking avec tableaux d'occupation (fiche E2)
 *
 * Même logique et mêmes noms que c/tableaux.c.
 * Même parcours que naif.js, mais trois tableaux de booléens disent si une
 * colonne ou une diagonale est déjà occupée :
 *   - diagonale qui descend vers la gauche : numéro ligne + colonne (diag1 de la fiche) ;
 *   - diagonale qui descend vers la droite : numéro ligne - colonne + N - 1 (diag2 de la fiche).
 */

/* Variables du module, partagées par les fonctions récursives ci-dessous. */
let taille = 0;
let chercher_tout = false;
let colonne_de = [];
let noeuds = 0;
let nombre_solutions = 0;
let solution_trouvee = false;

/* Les trois tableaux d'occupation. */
let colonne_occupee = [];
let diagonale_gauche_occupee = [];
let diagonale_droite_occupee = [];

/* Pose une caméra sur la ligne donnée, puis sur les lignes suivantes. */
function placer(ligne) {
    if (ligne === taille) {
        /* Une caméra sur chaque ligne : un placement est trouvé. */
        nombre_solutions++;
        if (!chercher_tout) {
            solution_trouvee = true;
        }
        return;
    }

    for (let colonne = 0; colonne < taille && !solution_trouvee; colonne++) {
        const numero_diagonale_gauche = ligne + colonne;
        const numero_diagonale_droite = ligne - colonne + taille - 1;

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

/*
 * Paramètres et valeur renvoyée : exactement les mêmes que resoudre_naif (voir naif.js).
 */
function resoudre_tableaux(taille_parking, mode_tout, colonne_de_la_ligne) {
    taille = taille_parking;
    chercher_tout = mode_tout;
    colonne_de = colonne_de_la_ligne;
    noeuds = 0;
    nombre_solutions = 0;
    solution_trouvee = false;

    /* Au départ, aucune colonne et aucune diagonale n'est occupée. */
    colonne_occupee = new Array(taille_parking).fill(false);
    diagonale_gauche_occupee = new Array(2 * taille_parking - 1).fill(false);
    diagonale_droite_occupee = new Array(2 * taille_parking - 1).fill(false);

    placer(0);

    return { nombre_solutions: nombre_solutions, nombre_noeuds: noeuds };
}

module.exports = { resoudre_tableaux: resoudre_tableaux };
