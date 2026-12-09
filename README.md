# Mi-TurnoTren

Gestion moderne des quarts, heures et compensations pour le personnel ferroviaire. L’interface de l’application est en espagnol et le projet est distribué sous licence MIT.

## État du projet

L’application web complète est fournie dans `index.html`, avec les icônes et les fichiers PWA à la racine. Elle reprend l’application TrenTurnos v5 du dépôt source CALENDARIO. Les modifications futures doivent préserver ses fonctions métier et son fonctionnement mobile.

## Déploiement sur GitHub Pages

1. Dans GitHub, ouvrez **Settings → Pages**.
2. Dans **Build and deployment**, choisissez **Deploy from a branch**.
3. Choisissez la branche `main` et le dossier `/ (root)`, puis enregistrez.
4. Attendez la publication et ouvrez l’URL affichée dans les paramètres Pages.
5. Vérifiez que la page d’accueil, `manifest.json`, les icônes et `sw.js` sont accessibles en HTTPS. Le service worker et l’installation PWA nécessitent un contexte sécurisé (HTTPS, ou localhost pour les essais locaux).

Le dépôt ne nécessite actuellement ni étape de compilation ni serveur applicatif. Pour un essai local, servez la racine avec un serveur HTTP local; l’ouverture directe du fichier HTML ne permet pas de tester correctement le service worker.

## Fonctionnalités et données

- Calendrier de quarts, heures et compensations, avec saisie et consultation des données.
- Interface responsive et installation PWA.
- Traitement local de fichiers de planning mentionné par l’application (PDF et images); certaines fonctions s’appuient sur des bibliothèques chargées depuis des CDN.
- Les données métier ordinaires sont conservées dans le stockage du navigateur. Exportez régulièrement une sauvegarde et vérifiez-en la restauration; effacer les données du navigateur peut supprimer les informations locales.

## Dépendances et confidentialité

L’application est un fichier HTML autonome, mais elle charge des bibliothèques et ressources externes (notamment PDF.js, Tesseract.js, XLSX, Supabase JS et des polices web). Ces ressources nécessitent une connexion et impliquent des requêtes vers leurs fournisseurs. Le code comporte également des fonctions d’administration liées à Supabase. Par conséquent, ne considérez pas automatiquement que toutes les interactions sont hors ligne ou qu’aucune requête tierce n’est émise.

Avant une mise en production, vérifiez `privacidad.html` par rapport aux requêtes réellement effectuées dans `index.html` : en particulier les fonctionnalités d’administration, les notifications push et les services externes. Ne placez jamais de clé privée, de mot de passe ou de secret serveur dans le HTML public; une clé publique client ne remplace pas les règles d’accès côté service.

## Structure

- `index.html` — application principale.
- `manifest.json` — métadonnées et icônes de l’application installable.
- `sw.js` — cache hors ligne et gestion des événements de notification push.
- `icon-192.png`, `icon-512.png` — icônes PWA.
- `privacidad.html` — politique de confidentialité à maintenir en cohérence avec le code et les services activés.
- `.well-known/assetlinks.json` — association Android/TWA; valider package et empreinte de signature pour le domaine de déploiement réel.

## Vérifications conseillées après déploiement

- Tester l’application sur mobile et ordinateur, en ligne et hors ligne.
- Contrôler dans les outils de développement du navigateur les erreurs JavaScript, les ressources manquantes, l’installation PWA et le comportement de la mise à jour du service worker.
- Vérifier l’export puis l’import d’une sauvegarde, sans données personnelles réelles.
- Vérifier le manifeste, les icônes, le domaine Pages et `assetlinks.json` avant de distribuer une application Android.

## Licence

MIT — voir [`LICENSE`](LICENSE).
