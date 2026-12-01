bienvenue au casino le liens du ctf  https://vbenji23.github.io/royal-flush-ctf/

# ♠ Opération Royal Flush — CTF narratif

Un CTF en **6 chapitres** où tu joues le hacker d'une équipe qui braque le casino fictif *Le Grand Azur*. Chaque flag débloque le chapitre suivant de l'histoire.

| # | Chapitre | Catégorie | Difficulté |
|---|----------|-----------|------------|
| 1 | Le croupier bavard | OSINT, ingénierie sociale | Facile |
| 2 | Le planning | Web, IDOR | Facile |
| 3 | Le badge maître | RFID, format binaire, XOR | Moyen |
| 4 | Les caméras | Web, DevTools, Base64 | Moyen |
| 5 | Le coffre | Cryptographie classique (Vigenère) | Moyen |
| 6 | La sortie | Manipulation de jeton de session | Difficile |

Format des flags : `RFLUSH{...}`

## Jouer

- En ligne : activer GitHub Pages sur la branche `main` (dossier racine), puis ouvrir `https://<utilisateur>.github.io/<depot>/`
- En local : ouvrir `index.html`, ou lancer `python3 -m http.server` dans le dossier

Aucun outil à installer : un navigateur et ses outils de développement (F12) suffisent.

## Comment c'est construit

- 100 % statique (HTML, CSS, JavaScript), aucun backend
- Les flags ne sont **jamais stockés en clair** : chacun est chiffré (XOR avec un flux dérivé de SHA-256) avec la bonne réponse du défi comme clé. Lire le code source ne suffit pas à les trouver.
- La validation sur la page d'accueil compare le hachage SHA-256 du flag proposé.
- La progression est sauvegardée dans le navigateur (`localStorage`).

## Avertissement

Projet pédagogique. Le casino, les personnes et les systèmes sont inventés. N'utilise ces techniques que sur des cibles que tu as l'autorisation de tester.
