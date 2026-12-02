/*
 * minconflits.js - Approfondissement : min-conflits (fiche E3)
 *
 * Même logique et mêmes noms que c/minconflits.c.
 * 1. On pose une caméra au hasard sur chaque ligne.
 * 2. Tant qu'il reste des lignes en conflit, on en choisit une au hasard et on
 *    déplace sa caméra vers la colonne qui a le moins de conflits
 *    (en cas d'égalité, au hasard parmi les meilleures).
 * 3. Après N x DEPLACEMENTS_PAR_LIGNE déplacements sans succès, on recommence
 *    avec un nouveau placement au hasard (au plus NOMBRE_MAX_ESSAIS fois).
 */

const constantes = require("./constantes.js");
const hasard = require("./hasard.js");

/* Variables du module. */
let taille = 0;
let colonne_de = [];
let lignes_en_conflit = [];
let meilleures_colonnes = [];

/* Valeur absolue, écrite à la main. */
function valeur_absolue(nombre) {
    if (nombre < 0) {
        return -nombre;
    }
    return nombre;
}

/* Nombre de caméras des AUTRES lignes qui attaquent la case (ligne, colonne). */
function compter_conflits(ligne, colonne) {
    let conflits = 0;
    for (let l = 0; l < taille; l++) {
        if (l !== ligne) {
            const c = colonne_de[l];
            if (c === colonne || valeur_absolue(c - colonne) === valeur_absolue(l - ligne)) {
                conflits++;
            }
        }
    }
    return conflits;
}

/* Range dans lignes_en_conflit les lignes dont la caméra est attaquée,
   et renvoie leur nombre. */
function chercher_lignes_en_conflit() {
    let nombre = 0;
    for (let ligne = 0; ligne < taille; ligne++) {
        if (compter_conflits(ligne, colonne_de[ligne]) > 0) {
            lignes_en_conflit[nombre] = ligne;
            nombre++;
        }
    }
    return nombre;
}

/* Déplace la caméra de la ligne vers une colonne qui a le moins de conflits. */
function deplacer_vers_meilleure_colonne(ligne) {
    let minimum = taille;
    let nombre_meilleures = 0;

    for (let colonne = 0; colonne < taille; colonne++) {
        const conflits = compter_conflits(ligne, colonne);
        if (conflits < minimum) {
            /* Nouveau minimum : on oublie les meilleures colonnes trouvées avant. */
            minimum = conflits;
            nombre_meilleures = 0;
        }
        if (conflits === minimum) {
            meilleures_colonnes[nombre_meilleures] = colonne;
            nombre_meilleures++;
        }
    }

    /* Égalité : on tire au hasard une des meilleures colonnes. */
    colonne_de[ligne] = meilleures_colonnes[hasard.entier_au_hasard(nombre_meilleures)];
}

/*
 * Paramètres : taille_parking (N), colonne_de_la_ligne (tableau de N cases,
 * rempli avec le placement trouvé). Pas de mode_tout : min-conflits ne sait
 * pas compter tous les placements.
 * Renvoie un objet { nombre_solutions, nombre_noeuds } (1 ou 0 placement,
 * nombre de déplacements tous essais confondus).
 */
function resoudre_minconflits(taille_parking, colonne_de_la_ligne) {
    let deplacements = 0;
    const deplacements_max = constantes.DEPLACEMENTS_PAR_LIGNE * taille_parking;

    taille = taille_parking;
    colonne_de = colonne_de_la_ligne;
    lignes_en_conflit = new Array(taille_parking).fill(0);
    meilleures_colonnes = new Array(taille_parking).fill(0);
    hasard.initialiser_hasard(constantes.GRAINE);

    for (let essai = 0; essai < constantes.NOMBRE_MAX_ESSAIS; essai++) {
        /* Placement complet au hasard : une caméra par ligne. */
        for (let ligne = 0; ligne < taille; ligne++) {
            colonne_de[ligne] = hasard.entier_au_hasard(taille);
        }

        /* Réparation, tant qu'il reste des conflits et des déplacements autorisés. */
        let deplacements_de_l_essai = 0;
        let nombre_en_conflit = chercher_lignes_en_conflit();
        while (nombre_en_conflit > 0 && deplacements_de_l_essai < deplacements_max) {
            const ligne = lignes_en_conflit[hasard.entier_au_hasard(nombre_en_conflit)];
            deplacer_vers_meilleure_colonne(ligne);
            deplacements++;
            deplacements_de_l_essai++;
            nombre_en_conflit = chercher_lignes_en_conflit();
        }

        if (nombre_en_conflit === 0) {
            return { nombre_solutions: 1, nombre_noeuds: deplacements };
        }
    }

    /* Aucun placement trouvé après NOMBRE_MAX_ESSAIS essais. */
    return { nombre_solutions: 0, nombre_noeuds: deplacements };
}

module.exports = { resoudre_minconflits: resoudre_minconflits };
