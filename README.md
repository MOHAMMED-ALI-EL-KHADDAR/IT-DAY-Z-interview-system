# IT DAY'Z 12e édition — Entretiens de Sélection

Application web légère (sans serveur ni compilation) conçue pour gérer, noter et enregistrer les entretiens de sélection des candidats pour la **12e édition d'IT DAY'Z**, avec export automatique des évaluations vers Google Sheets.

## Fonctionnalités

- **Configuration flexible des entretiens :** Sélection du nom du recruteur et de la cellule concernée (*Sponsoring, Media & Design, Logistique, Développement / IT, Communication, Relation Entreprises, Organisation* ou personnalisée).
- **Gestion dynamique du barème :** Ajout manuel de questions, import rapide en bloc (`Question | points`), réorganisation et modification des points maximums.
- **Modèles JSON réutilisables :** Exportation et importation de grilles de questions au format `.json` (un modèle prêt à l'emploi pour la cellule Sponsoring est fourni dans `qst.json`).
- **Notation en temps réel :** Curseur et saisie numérique synchronisés par question, prise de notes par réponse, et calcul automatique du **score brut**, de la **note normalisée sur 20** et du **pourcentage**.
- **Intégration Google Sheets :** Envoi direct des résultats (informations du candidat, détail par question, notes, verdict et remarques) vers une feuille Google Sheets via Google Apps Script.
- **Historique de session :** Panneau latéral affichant les évaluations soumises durant la session en cours.

## Structure du projet

```text
├── index.html            # Application complète (interface Tailwind CSS + logique JavaScript)
├── qst-exemple.json      # Exemple de modèle de questions pour la cellule Sponsoring
├── Code.gs               # code a copier et coller dans app script du google sheet
└── README.md             # Documentation du projet
```

## Démarrage rapide

### 1. En local
Aucune installation n'est requise. Ouvrez simplement `index.html` dans votre navigateur web (Chrome, Edge, Firefox, Safari) ou utilisez l'extension **Live Server** dans VS Code.

### 2. En ligne (GitHub Pages)
Le projet est prêt à être hébergé gratuitement sur **GitHub Pages** :
1. Publiez les fichiers sur un dépôt GitHub public.
2. Allez dans **Settings > Pages**.
3. Sous **Build and deployment**, sélectionnez la branche `main` et le dossier `/ (root)`, puis cliquez sur **Save**.
4. Accédez à l'URL générée : `https://<votre-utilisateur>.github.io/<nom-du-depot>/`.

## Guide d'utilisation

1. **Onglet `1. Questions` :**
   - Renseignez le **Nom du recruteur** et choisissez la **Cellule**.
   - Ajoutez vos questions ou cliquez sur **Importer JSON** pour charger le fichier `qst.json`.
   - Cliquez sur **Enregistrer le modèle** pour sauvegarder la configuration dans le navigateur (`localStorage`).
2. **Onglet `2. Entretien & notation` :**
   - Remplissez les informations du candidat (Nom, Email, Téléphone WhatsApp, Niveau/Filière, Priorité du choix).
   - Évaluez chaque question et ajoutez vos observations.
   - Sélectionnez le **Verdict général** et cliquez sur **Envoyer l'évaluation vers Google Sheets**.
3. **Onglet `3. Paramètres` :**
   - Collez l'URL de votre application web **Google Apps Script** (se terminant par `/exec`).
   - Cliquez sur **Enregistrer**, puis sur **Tester la connexion** pour vérifier l'accès.
## Format du fichier JSON (`qst.json`)

Pour créer ou partager des modèles de questions entre recruteurs, utilisez la structure suivante :

```json
{
  "cellule": "Sponsoring",
  "questions": [
    {
      "text": "Votre question ici",
      "max": 5
    }
  ]
}
```

## Remarques techniques

- **Stockage local :** Les paramètres, le modèle de questions et l'URL Google Apps Script sont sauvegardés localement dans le navigateur de chaque utilisateur (`localStorage`). Chaque recruteur doit donc charger son modèle et vérifier son URL lors de sa première ouverture.
- **Google Apps Script :** L'application utilise `fetch` en mode `no-cors` avec une requête `POST` contenant un corps JSON (`Content-Type: text/plain;charset=utf-8`). Assurez-vous que votre script est déployé avec l'accès réglé sur **Tout le monde** (*Anyone*).