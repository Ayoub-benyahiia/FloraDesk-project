🌿 FloraDesk — Gestion d'Inventaire & Météo Agricole

Application web 100 % Vanilla JavaScript conçue pour digitaliser la gestion quotidienne de l'inventaire de la pépinière FloraDesk (plantes ornementales, aromatiques, fruitières, d'intérieur, succulentes) et suivre la météo locale en temps réel pour orienter l'arrosage et l'entretien des cultures.

🔗 Démo en ligne : https://floradesk-project.vercel.app/

📋 Contexte du projet

Le suivi manuel sur papier entraînait des erreurs de comptage, des ruptures de stock imprévues et une difficulté à anticiper l'arrosage selon le climat. FloraDesk centralise le pilotage de la pépinière sans aucun framework Front-End :

Chargement des données initiales depuis un fichier local plants.json.

Gestion complète du stock (CRUD) avec alertes visuelles de stock critique.

Calcul en temps réel des indicateurs clés de performance (KPIs).

Consultation de la météo par ville via l'API publique Open-Meteo avec conseils d'entretien.

✨ Fonctionnalités

1. Tableau de bord & KPIs dynamiques

Calculés dynamiquement en JavaScript (reduce et filter) à chaque mise à jour de l'inventaire :

Nombre total de références (espèces en stock).

Quantité globale d'unités disponibles.

Valeur financière totale de l'inventaire (en DH).

2. Météo agricole par ville (API Open-Meteo)

Sélection ou recherche d'une ville marocaine (ex. : Agadir, Casablanca, Marrakech, Rabat, Youssoufia, Safi, Nador, Meknès…).

Récupération des données météo actuelles sans clé API via Open-Meteo (fetch / async / await).

Affichage de la température (°C), de la vitesse du vent (km/h), des précipitations (mm) et d'un conseil d'entretien adapté (réduction de l'arrosage en cas de pluie, surveillance de l'hydratation en cas de forte chaleur).

3. Gestion de l'inventaire (CRUD) & Stock critique

Chargement initial depuis plants.json et affichage en grille responsive sans rechargement de page.

Alerte Stock critique : affichage automatique d'un badge visuel dès que la quantité d'une plante est inférieure ou égale à 5 ($\text{quantité} \le 5$).

Ajout & Modification : formulaires accessibles avec pré-remplissage en édition et mise à jour immédiate de l'état et du DOM.

Suppression : retrait d'une plante après confirmation préalable.

4. Recherche, filtrage & tri multi-critères

Recherche textuelle dynamique par nom commun ou nom scientifique.

Filtrage par catégorie (Aromatique, Plante d'intérieur, Arbre fruitier, Succulente, Plante ornementale).

Tri multi-critères : par nom (A-Z / Z-A), par prix (croissant / décroissant) et par quantité en stock.

🧠 Règles métier & architecture JS

Validation par Regex : contrôle strict des entrées utilisateur (noms, nombres positifs, URL d'image optionnelle) avec retour visuel immédiat.

Gestion des états d'interface (UI States) :

Chargement (loader) lors des appels asynchrones.

État vide (empty state) lorsque l'inventaire est vide ou qu'aucune plante ne correspond aux filtres.

Gestion d'erreurs (try / catch) en cas d'échec réseau ou de ville introuvable, sans erreur non gérée en console.

Organisation modulaire : séparation entre la gestion des données/state, les appels API (fetch / async / await), le calcul des KPIs (filter / reduce) et le rendu DOM.

🗂️ Structure du projet

floradesk-project/
├── index.html          # Structure sémantique et accessible de l'application
├── style.css           # Styles responsives (Mobile, Tablette, Desktop)
├── script.js           # Logique métier, CRUD, Regex, KPIs, rendu DOM et API météo
├── plants.json         # Jeu de données initial des plantes de la pépinière
├── images/             # Visuels et logos de la pépinière
└── README.md           # Documentation du projet


▶️ Installation & lancement en local

Comme l'application charge plants.json via fetch, utilisez un serveur HTTP local (éviter l'ouverture directe en file://) :

Cloner le dépôt

git clone https://github.com/ayoub-benyahiia/floradesk-project.git
cd floradesk-project


Lancer un serveur local

Avec VS Code : ouvrir le dossier et cliquer sur Go Live (Live Server).

Avec Python :

python -m http.server 5500


Accéder à l'application sur http://localhost:5500.

🛠️ Technologies & Méthodologie

Front-End : HTML5, CSS3 (Responsive Design), JavaScript ES6+ (Vanilla JS).

API Externe : Open-Meteo.

Déploiement : Vercel.

Versioning & Gestion de projet : Git & GitHub avec commits conventionnels (feat:, fix:, style:, refactor:, docs:) et suivi Agile.

👤 Auteur

Ayoub Ben Yahia — Projet Front-End Vanilla JS (FloraDesk).