# Makefile du kit
#
# Tapez "make" dans le dossier c/ pour compiler le programme d'exemple
# et le lanceur de mesure de la mémoire.
# Tapez "make clean" pour supprimer le programme compilé.
#
# Pour votre projet, copiez la règle "exemple" et remplacez
# "exemple" par le nom de votre fichier.

CC = gcc
CFLAGS = -std=c11 -O2 -Wall -Wextra

tout: nreines verificateur vide exemple lanceur_memoire

# Notre programme : sujet D, placement de caméras
nreines: nreines.c naif.c tableaux.c minconflits.c hasard.c commun.c \
         naif.h tableaux.h minconflits.h hasard.h commun.h constantes.h
	$(CC) $(CFLAGS) -o nreines nreines.c naif.c tableaux.c minconflits.c hasard.c commun.c

# Vérificateur de placement (approfondissement du sujet D)
verificateur: verificateur.c commun.c commun.h constantes.h
	$(CC) $(CFLAGS) -o verificateur verificateur.c commun.c

# Programme vide : mémoire de base du C pour les mesures
vide: vide.c
	$(CC) $(CFLAGS) -o vide vide.c

exemple: exemple.c commun.c commun.h
	$(CC) $(CFLAGS) -o exemple exemple.c commun.c

# Lanceur utilisé par scripts/mesurer.py pour mesurer la mémoire
# (Linux, macOS et WSL uniquement, inutile sous Windows).
lanceur_memoire: lanceur_memoire.c
	$(CC) $(CFLAGS) -o lanceur_memoire lanceur_memoire.c

clean:
	rm -f nreines nreines.exe verificateur verificateur.exe vide vide.exe exemple exemple.exe lanceur_memoire
