# Exercice 2.5 : Récupérer et afficher des données depuis une API

## Objectifs

- ✅ Utiliser `fetch` pour interroger des APIs HTTP
- ✅ Gérer le code asynchrone avec `async/await`
- ✅ Manipuler et transformer les données JSON (filtrage, comptage, transformation)
- ✅ Afficher des résultats dans la console pour validation
- ✅ Tests unitaires avec mocking de fetch

## Structure du projet

```
projet-javascript-api-fetch/
├── 01-fetchUsers.js      # Récupérer et compter des utilisateurs
├── 02-postEtAuteur.js    # Récupérer un post et son auteur
├── 03-commentsFilter.js  # Filtrer des commentaires par postId
├── 04-usernames.js       # Récupérer et lister les noms d'utilisateur
├── 05-todos.js           # Compter les tâches complétées/non complétées
├── 06-transformerPost.js # Transformer les propriétés d'un post
├── tests/                # Fichiers de test automatisés
├── package.json
└── README.md
```

## API utilisée

[JSONPlaceholder](https://jsonplaceholder.typicode.com/) - API REST factice pour le prototypage.

## Installation

```bash
npm install
```

## Tests

Lancer tous les tests :

```bash
npm test
```

Lancer un test spécifique :

```bash
npm test -- tests/exercice-1.test.js
npm test -- tests/exercice-2.test.js
npm test -- tests/exercice-3.test.js
# etc.
```
