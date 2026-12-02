"""
compter_noeuds.py - Relève la ligne NOEUDS de chaque cas de mesure.

mesurer.py ne garde que les temps et la mémoire. Ce script lance une fois
c/nreines sur chaque cas et range le nombre de noeuds dans un fichier CSV
(il ne dépend pas du langage : C et JavaScript affichent les mêmes noeuds).

Lancement (depuis la racine du dépôt, après "make" dans c/) :
    python3 scripts/compter_noeuds.py bench/cas_mesures.txt results/noeuds.csv
"""

import csv
import shlex
import subprocess
import sys

if len(sys.argv) != 3:
    print("utilisation : compter_noeuds.py <fichier_de_cas> <fichier_csv>")
    sys.exit(1)

fichier_cas = sys.argv[1]
fichier_csv = sys.argv[2]

with open(fichier_cas, encoding="utf-8") as fichier:
    liste_cas = [ligne.strip() for ligne in fichier
                 if ligne.strip() and not ligne.startswith("#")]

with open(fichier_csv, "w", encoding="utf-8", newline="\n") as sortie:
    ecrivain = csv.writer(sortie, lineterminator="\n")
    ecrivain.writerow(["cas", "noeuds"])
    for cas in liste_cas:
        resultat = subprocess.run(["c/nreines"] + shlex.split(cas),
                                  capture_output=True, text=True)
        noeuds = ""
        for ligne in resultat.stdout.splitlines():
            if ligne.startswith("NOEUDS "):
                noeuds = ligne.split()[1]
        ecrivain.writerow([cas, noeuds])
        print(f"{cas} : NOEUDS {noeuds}")

print(f"Résultats écrits dans {fichier_csv}")
