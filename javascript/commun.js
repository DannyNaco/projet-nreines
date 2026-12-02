/*
 * commun.js - Fonctions partagées par nreines.js et verificateur.js
 *
 * Équivalent JavaScript des fonctions du kit c/commun.c que nous utilisons,
 * avec les mêmes règles, pour que C et JavaScript acceptent et refusent
 * exactement les mêmes entrées.
 */

const fs = require("fs");

/* Affiche "ERREUR " suivi du message sur stderr, puis arrête avec le code 1
   (comme erreur() du kit en C). */
function erreur(message) {
    console.error("ERREUR " + message);
    process.exit(1);
}

/* Renvoie true si le caractère est un espace, une tabulation ou un retour à la ligne. */
function est_un_espace(caractere) {
    return caractere === " " || caractere === "\t" || caractere === "\n"
        || caractere === "\v" || caractere === "\f" || caractere === "\r";
}

/* Convertit un texte en entier, avec exactement les mêmes règles que
   texte_vers_entier du kit C : espaces acceptés au début, signe + ou -
   facultatif, puis uniquement des chiffres jusqu'à la fin.
   Renvoie l'entier, ou null si le texte n'est pas un entier valide. */
function texte_vers_entier(texte) {
    let position = 0;
    let signe = 1;
    let valeur = 0;

    while (position < texte.length && est_un_espace(texte[position])) {
        position++;
    }
    if (position < texte.length && (texte[position] === "+" || texte[position] === "-")) {
        if (texte[position] === "-") {
            signe = -1;
        }
        position++;
    }

    const debut_des_chiffres = position;
    while (position < texte.length && texte[position] >= "0" && texte[position] <= "9") {
        valeur = valeur * 10 + Number(texte[position]);
        position++;
    }

    /* Aucun chiffre, ou des caractères après les chiffres : invalide. */
    if (position === debut_des_chiffres || position !== texte.length) {
        return null;
    }
    return signe * valeur;
}

/* Lit la première ligne d'un fichier, sans le retour à la ligne final
   (comme ouvrir_fichier + lire_ligne du kit C).
   Renvoie null si le fichier est vide. */
function lire_premiere_ligne(chemin) {
    if (!fs.existsSync(chemin)) {
        erreur("impossible d'ouvrir le fichier " + chemin);
    }
    /* Un dossier ne se lit pas : en C, lire_ligne ne lit rien, on fait pareil. */
    if (!fs.statSync(chemin).isFile()) {
        return null;
    }
    const contenu = fs.readFileSync(chemin, "utf8");
    if (contenu.length === 0) {
        return null;
    }

    /* On garde ce qui est avant le premier retour à la ligne. */
    let fin = contenu.indexOf("\n");
    if (fin === -1) {
        fin = contenu.length;
    }
    let ligne = contenu.substring(0, fin);

    /* On retire un éventuel '\r' (fichiers créés sous Windows). */
    if (ligne.length > 0 && ligne[ligne.length - 1] === "\r") {
        ligne = ligne.substring(0, ligne.length - 1);
    }
    return ligne;
}

/* Découpe une ligne en mots séparés par des espaces ou des tabulations
   (comme decouper du kit C). Renvoie le tableau des mots. */
function decouper(ligne) {
    const mots = [];
    let position = 0;

    while (position < ligne.length) {
        /* On saute les espaces et tabulations. */
        while (position < ligne.length && (ligne[position] === " " || ligne[position] === "\t")) {
            position++;
        }
        /* S'il reste un mot, on avance jusqu'à sa fin et on le range. */
        if (position < ligne.length) {
            const debut_du_mot = position;
            while (position < ligne.length && ligne[position] !== " " && ligne[position] !== "\t") {
                position++;
            }
            mots.push(ligne.substring(debut_du_mot, position));
        }
    }
    return mots;
}

module.exports = {
    erreur: erreur,
    texte_vers_entier: texte_vers_entier,
    lire_premiere_ligne: lire_premiere_ligne,
    decouper: decouper
};
