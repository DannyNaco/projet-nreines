/*
 * naif.js - Approche 1 du socle : backtracking naïf (fiche E1)
 *
 * Même logique et mêmes noms que c/naif.c.
 * On place une caméra par ligne, de haut en bas. Sur chaque ligne, on essaie
 * les colonnes de gauche à droite. Si la case n'est attaquée par aucune caméra
 * déjà posée, on y pose une caméra et on passe à la ligne suivante.
 * Si aucune colonne ne convient, on revient à la ligne précédente.
 */

/* Variables du module, partagées par les fonctions récursives ci-dessous. */
let taille = 0;
let chercher_tout = false;
let colonne_de = [];
let noeuds = 0;
let nombre_solutions = 0;
let solution_trouvee = false;

/* Renvoie true si une caméra déjà posée (lignes 0 à ligne - 1)
   attaque la case (ligne, colonne). */
function attaquee(ligne, colonne) {
    for (let l = 0; l < ligne; l++) {
        const c = colonne_de[l];

        /* Écart entre les colonnes, en valeur absolue. */
        let ecart_colonnes = c - colonne;
        if (ecart_colonnes < 0) {
            ecart_colonnes = -ecart_colonnes;
        }

        /* Même colonne, ou même diagonale (écart de colonnes = écart de lignes). */
        if (c === colonne || ecart_colonnes === ligne - l) {
            return true;
        }
    }
    return false;
}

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
        if (!attaquee(ligne, colonne)) {
            colonne_de[ligne] = colonne;
            noeuds++;
            placer(ligne + 1);
        }
    }
}

/*
 * Paramètres : taille_parking (N), mode_tout (true = compter tous les placements),
 * colonne_de_la_ligne (tableau de N cases, rempli avec le placement trouvé).
 * Renvoie un objet { nombre_solutions, nombre_noeuds }.
 */
function resoudre_naif(taille_parking, mode_tout, colonne_de_la_ligne) {
    taille = taille_parking;
    chercher_tout = mode_tout;
    colonne_de = colonne_de_la_ligne;
    noeuds = 0;
    nombre_solutions = 0;
    solution_trouvee = false;

    placer(0);

    return { nombre_solutions: nombre_solutions, nombre_noeuds: noeuds };
}

module.exports = { resoudre_naif: resoudre_naif };
