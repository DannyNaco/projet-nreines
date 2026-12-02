/*
 * nreines.js - Programme principal du sujet D (placement de caméras)
 *
 * Même logique, mêmes noms et mêmes sorties que c/nreines.c.
 *
 * Lancement :
 *     node javascript/nreines.js <algorithme> <N>          cherche un seul placement
 *     node javascript/nreines.js <algorithme> <N> tout     compte tous les placements
 *
 * Algorithmes : naif, tableaux, minconflits
 *
 * Sortie attendue (sur stdout) :
 *     SOLUTION <colonne de chaque ligne>, ou AUCUNE_SOLUTION, ou SOLUTIONS <nombre>
 *     NOEUDS <nombre>
 */

const commun = require("./commun.js");
const constantes = require("./constantes.js");
const naif = require("./naif.js");
const tableaux = require("./tableaux.js");
const minconflits = require("./minconflits.js");

function main() {
    /* argv[0] = programme, argv[1] = algorithme, argv[2] = N, argv[3] = option (facultative).
       process.argv commence par "node" : on le retire pour avoir les mêmes indices qu'en C. */
    const argv = process.argv.slice(1);
    const argc = argv.length;
    let mode_tout = false;

    if (argc !== 3 && argc !== 4) {
        commun.erreur("utilisation : nreines.js <algorithme> <N> [tout]");
    }

    /* On vérifie que l'algorithme demandé existe. */
    const nom_algorithme = argv[1];
    if (nom_algorithme !== "naif"
        && nom_algorithme !== "tableaux"
        && nom_algorithme !== "minconflits") {
        commun.erreur("algorithme inconnu : " + nom_algorithme);
    }

    /* On vérifie que N est un entier compris entre 1 et TAILLE_MAX. */
    const taille_parking = commun.texte_vers_entier(argv[2]);
    if (taille_parking === null || taille_parking < 1 || taille_parking > constantes.TAILLE_MAX) {
        commun.erreur("N doit etre un entier entre 1 et " + constantes.TAILLE_MAX + " : " + argv[2]);
    }

    /* La seule option possible est "tout". */
    if (argc === 4) {
        if (argv[3] !== "tout") {
            commun.erreur("option inconnue : " + argv[3] + " (seule l'option tout existe)");
        }
        mode_tout = true;
    }

    /* Min-conflits trouve un placement, mais ne sait pas les compter tous. */
    if (mode_tout && nom_algorithme === "minconflits") {
        commun.erreur("minconflits ne peut pas compter tous les placements");
    }

    const colonne_de_la_ligne = new Array(taille_parking).fill(0);
    let resultat = null;

    /* Le chronomètre entoure UNIQUEMENT l'algorithme. */
    const debut = performance.now();
    try {
        if (nom_algorithme === "naif") {
            resultat = naif.resoudre_naif(taille_parking, mode_tout, colonne_de_la_ligne);
        } else if (nom_algorithme === "tableaux") {
            resultat = tableaux.resoudre_tableaux(taille_parking, mode_tout, colonne_de_la_ligne);
        } else {
            /* Seul minconflits reste possible (vérifié plus haut). */
            resultat = minconflits.resoudre_minconflits(taille_parking, colonne_de_la_ligne);
        }
    } catch (probleme) {
        /* Node limite le nombre d'appels récursifs imbriqués (quelques milliers) :
           au-delà, il lance une RangeError. Le backtracking s'appelle une fois par
           ligne, donc un très grand N peut l'atteindre. On s'arrête proprement. */
        if (probleme instanceof RangeError) {
            commun.erreur("pile d'appels depassee : N trop grand pour le backtracking en JavaScript");
        }
        throw probleme;
    }
    const duree = performance.now() - debut;

    /* Le résultat va sur stdout, le temps sur stderr. */
    if (mode_tout) {
        console.log("SOLUTIONS " + resultat.nombre_solutions);
    } else if (resultat.nombre_solutions > 0) {
        let ligne_solution = "SOLUTION";
        for (let ligne = 0; ligne < taille_parking; ligne++) {
            ligne_solution = ligne_solution + " " + colonne_de_la_ligne[ligne];
        }
        console.log(ligne_solution);
    } else {
        console.log("AUCUNE_SOLUTION");
    }
    console.log("NOEUDS " + resultat.nombre_noeuds);
    console.error("TEMPS_MS " + duree.toFixed(3));
}

main();
