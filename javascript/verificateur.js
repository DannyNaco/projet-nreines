/*
 * verificateur.js - Vérifie qu'un placement de caméras est valide (sujet D)
 *
 * Même logique, mêmes noms et mêmes sorties que c/verificateur.c.
 *
 * Lancement :
 *     node javascript/verificateur.js <N> <fichier>
 *
 * Sortie (stdout) : VALIDE (code 0) ou INVALIDE <raison> (code 1).
 */

const commun = require("./commun.js");
const constantes = require("./constantes.js");

/* Affiche la raison sur stdout et arrête avec le code 1. */
function invalide(raison) {
    console.log("INVALIDE " + raison);
    process.exit(1);
}

function main() {
    /* argv[1] = N, argv[2] = fichier qui contient le placement (mêmes indices qu'en C). */
    const argv = process.argv.slice(1);
    const argc = argv.length;

    if (argc !== 3) {
        commun.erreur("utilisation : verificateur.js <N> <fichier>");
    }
    const taille_parking = commun.texte_vers_entier(argv[1]);
    if (taille_parking === null || taille_parking < 1 || taille_parking > constantes.TAILLE_MAX) {
        commun.erreur("N doit etre un entier entre 1 et " + constantes.TAILLE_MAX + " : " + argv[1]);
    }

    /* On lit la première ligne du fichier. */
    const texte_lu = commun.lire_premiere_ligne(argv[2]);
    if (texte_lu === null) {
        invalide("fichier vide");
    }

    /* Elle doit commencer par SOLUTION, suivi d'exactement N colonnes. */
    const mots = commun.decouper(texte_lu);
    const nombre_mots = mots.length;
    if (nombre_mots === 0 || mots[0] !== "SOLUTION") {
        invalide("la premiere ligne ne commence pas par SOLUTION");
    }
    if (nombre_mots - 1 !== taille_parking) {
        invalide((nombre_mots - 1) + " colonnes au lieu de " + taille_parking);
    }

    /* On pose les caméras une par une, comme dans tableaux.js. */
    const colonne_occupee = new Array(taille_parking).fill(false);
    const diagonale_gauche_occupee = new Array(2 * taille_parking - 1).fill(false);
    const diagonale_droite_occupee = new Array(2 * taille_parking - 1).fill(false);

    for (let ligne = 0; ligne < taille_parking; ligne++) {
        const colonne = commun.texte_vers_entier(mots[ligne + 1]);
        if (colonne === null || colonne < 0 || colonne >= taille_parking) {
            invalide("ligne " + ligne + " : colonne incorrecte (" + mots[ligne + 1] + ")");
        }

        const numero_diagonale_gauche = ligne + colonne;
        const numero_diagonale_droite = ligne - colonne + taille_parking - 1;

        if (colonne_occupee[colonne]) {
            invalide("ligne " + ligne + " : la colonne " + colonne + " est deja occupee");
        }
        if (diagonale_gauche_occupee[numero_diagonale_gauche]
            || diagonale_droite_occupee[numero_diagonale_droite]) {
            invalide("ligne " + ligne + " : une diagonale est deja occupee");
        }
        colonne_occupee[colonne] = true;
        diagonale_gauche_occupee[numero_diagonale_gauche] = true;
        diagonale_droite_occupee[numero_diagonale_droite] = true;
    }

    console.log("VALIDE");
}

main();
