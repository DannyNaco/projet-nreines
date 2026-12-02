"""
graphiques.py - Trace les graphiques du rapport à partir des CSV de results/.

Fichiers lus (produits par mesurer.py et compter_noeuds.py) :
    results/mesures.csv, results/noeuds.csv,
    results/minconflits_avant.csv, results/minconflits_apres.csv
Fichiers écrits : results/graphique_*.png

Lancement (depuis la racine du dépôt) :
    python3 scripts/graphiques.py
Nécessite matplotlib :  python3 -m pip install matplotlib
"""

import csv

import matplotlib
matplotlib.use("Agg")  # pas de fenêtre : on écrit directement des fichiers PNG
import matplotlib.pyplot as plt

DOSSIER = "results/"

# Au-delà de 60 s, mesurer.py arrête le programme et note DEPASSEMENT.
LIMITE_MS = 60000

# Une couleur par algorithme, un type de trait par langage.
COULEURS = {"naif": "#257de0", "tableaux": "#f47230", "minconflits": "#00b894",
            "avant": "#f47230", "apres": "#257de0"}
MARQUES = {"naif": "o", "tableaux": "s", "minconflits": "^", "avant": "s", "apres": "o"}
TRAITS = {"C": "-", "JavaScript": "--"}
GRIS_TEXTE = "#666666"


def lire_csv(nom):
    """Renvoie les lignes d'un fichier CSV de results/ (une ligne = un dictionnaire)."""
    with open(DOSSIER + nom, encoding="utf-8") as fichier:
        return list(csv.DictReader(fichier))


def decouper_cas(cas):
    """'naif 8 tout' -> ('naif', 8, True)."""
    mots = cas.split()
    return mots[0], int(mots[1]), len(mots) == 3


def temps(lignes, langage, algorithme, mode_tout):
    """Renvoie la liste des N et la liste des temps médians (None si DEPASSEMENT)."""
    tailles = []
    durees = []
    for ligne in lignes:
        if ligne["langage"] != langage:
            continue
        nom, n, tout = decouper_cas(ligne["cas"])
        if nom == algorithme and tout == mode_tout:
            tailles.append(n)
            if ligne["statut"] == "OK":
                durees.append(float(ligne["mediane_ms"]))
            else:
                durees.append(None)
    return tailles, durees


def noeuds(lignes, algorithme, mode_tout):
    """Renvoie la liste des N et la liste des NOEUDS (fichier noeuds.csv)."""
    tailles = []
    valeurs = []
    for ligne in lignes:
        nom, n, tout = decouper_cas(ligne["cas"])
        if nom == algorithme and tout == mode_tout:
            tailles.append(n)
            valeurs.append(int(ligne["noeuds"]))
    return tailles, valeurs


def tracer(axe, tailles, durees, cle, langage, etiquette):
    """Trace une courbe ; les dépassements sont posés sur la ligne des 60 s avec une croix."""
    x_mesures = [tailles[i] for i in range(len(tailles)) if durees[i] is not None]
    y_mesures = [d for d in durees if d is not None]
    axe.plot(x_mesures, y_mesures, TRAITS[langage], color=COULEURS[cle],
             marker=MARQUES[cle], markersize=6, linewidth=2, label=etiquette)
    x_depassements = [tailles[i] for i in range(len(tailles)) if durees[i] is None]
    if x_depassements:
        axe.plot(x_depassements, [LIMITE_MS] * len(x_depassements), "x",
                 color=COULEURS[cle], markersize=9, markeredgewidth=2)


def mettre_en_forme(axe, titre, legende_x, legende_y):
    """Style sobre : grille discrète, pas de cadre en haut ni à droite."""
    axe.set_title(titre, loc="left", fontsize=11)
    axe.set_xlabel(legende_x, color=GRIS_TEXTE)
    axe.set_ylabel(legende_y, color=GRIS_TEXTE)
    axe.grid(True, which="major", color="#e5e5e5", linewidth=0.8)
    axe.spines["top"].set_visible(False)
    axe.spines["right"].set_visible(False)
    axe.tick_params(colors=GRIS_TEXTE)


def ligne_horizontale(axe, valeur, texte):
    """Trace une ligne de repère pointillée avec son texte."""
    axe.axhline(valeur, color="#999999", linestyle=":", linewidth=1.2)
    axe.text(axe.get_xlim()[0], valeur * 1.15, " " + texte, color=GRIS_TEXTE, fontsize=8)


def enregistrer(figure, nom):
    figure.tight_layout()
    figure.savefig(DOSSIER + nom, dpi=150)
    plt.close(figure)
    print("Écrit :", DOSSIER + nom)


mesures = lire_csv("mesures.csv")
liste_noeuds = lire_csv("noeuds.csv")

# 1. Nombre de noeuds en fonction de N (question 1 du sujet).
figure, (gauche, droite) = plt.subplots(1, 2, figsize=(10, 4))
n, v = noeuds(liste_noeuds, "naif", False)
gauche.plot(n, v, "-", color=COULEURS["naif"], marker="o", linewidth=2,
            label="backtracking (naif = tableaux)")
n, v = noeuds(liste_noeuds, "minconflits", False)
gauche.plot(n, v, "-", color=COULEURS["minconflits"], marker="^", linewidth=2,
            label="min-conflits (déplacements)")
gauche.set_yscale("log")
mettre_en_forme(gauche, "Un placement", "N", "NOEUDS (échelle log)")
gauche.legend(frameon=False, fontsize=8)
n, v = noeuds(liste_noeuds, "naif", True)
droite.plot(n, v, "-", color=COULEURS["naif"], marker="o", linewidth=2,
            label="backtracking (naif = tableaux)")
droite.set_yscale("log")
mettre_en_forme(droite, "Tous les placements", "N", "NOEUDS (échelle log)")
droite.legend(frameon=False, fontsize=8)
enregistrer(figure, "graphique_noeuds.png")

# 2. Temps pour un placement (questions 3 et 6).
figure, axe = plt.subplots(figsize=(8, 4.5))
for algorithme in ["naif", "tableaux", "minconflits"]:
    for langage in ["C", "JavaScript"]:
        n, d = temps(mesures, langage, algorithme, False)
        tracer(axe, n, d, algorithme, langage, algorithme + " (" + langage + ")")
axe.set_yscale("log")
mettre_en_forme(axe, "Temps pour trouver un placement (médiane de 5 mesures)",
                "N", "temps en ms (échelle log)")
ligne_horizontale(axe, 1000, "limite du client : 1 s")
axe.legend(frameon=False, fontsize=8, ncol=3)
enregistrer(figure, "graphique_temps_un_placement.png")

# 3. Temps pour compter tous les placements.
figure, axe = plt.subplots(figsize=(8, 4.5))
for algorithme in ["naif", "tableaux"]:
    for langage in ["C", "JavaScript"]:
        n, d = temps(mesures, langage, algorithme, True)
        tracer(axe, n, d, algorithme, langage, algorithme + " (" + langage + ")")
axe.set_yscale("log")
mettre_en_forme(axe, "Temps pour compter tous les placements (médiane de 5 mesures)",
                "N", "temps en ms (échelle log)")
axe.legend(frameon=False, fontsize=8, ncol=2)
enregistrer(figure, "graphique_temps_tout.png")

# 4. Temps par noeud en mode tout (question 2 : même nombre de noeuds, coût différent).
figure, axe = plt.subplots(figsize=(8, 4.5))
n_noeuds, v_noeuds = noeuds(liste_noeuds, "naif", True)
for algorithme in ["naif", "tableaux"]:
    for langage in ["C", "JavaScript"]:
        n, d = temps(mesures, langage, algorithme, True)
        x = []
        y = []
        for i in range(len(n)):
            # On garde N >= 8 : en dessous, le temps total est trop court pour être fiable.
            if n[i] >= 8 and d[i] is not None:
                x.append(n[i])
                y.append(d[i] * 1000000 / v_noeuds[n_noeuds.index(n[i])])
        axe.plot(x, y, TRAITS[langage], color=COULEURS[algorithme],
                 marker=MARQUES[algorithme], linewidth=2,
                 label=algorithme + " (" + langage + ")")
axe.set_ylim(bottom=0)
mettre_en_forme(axe, "Temps moyen par noeud, tous les placements",
                "N", "nanosecondes par noeud")
axe.legend(frameon=False, fontsize=8, ncol=2)
enregistrer(figure, "graphique_temps_par_noeud.png")

# 5. Optimisation de min-conflits : avant / après (partie 5 du rapport).
avant = lire_csv("minconflits_avant.csv")
apres = lire_csv("minconflits_apres.csv")
figure, axe = plt.subplots(figsize=(8, 4.5))
for langage in ["C", "JavaScript"]:
    n, d = temps(avant, langage, "minconflits", False)
    tracer(axe, n, d, "avant", langage, "avant, sans compteurs (" + langage + ")")
    n, d = temps(apres, langage, "minconflits", False)
    tracer(axe, n, d, "apres", langage, "après, avec compteurs (" + langage + ")")
axe.set_xscale("log")
axe.set_yscale("log")
mettre_en_forme(axe, "Min-conflits avant et après l'optimisation (médiane de 5 mesures)",
                "N (échelle log)", "temps en ms (échelle log)")
ligne_horizontale(axe, LIMITE_MS, "dépassement (60 s) : croix")
ligne_horizontale(axe, 1000, "limite du client : 1 s")
axe.legend(frameon=False, fontsize=8, ncol=2)
enregistrer(figure, "graphique_optimisation_minconflits.png")
