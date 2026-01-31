/**
 * Récupère tous les utilisateurs et retourne la liste des noms d'utilisateur.
 * @returns {Promise<string[]>} Liste des usernames
 */
async function getUsernames() {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  const users = await response.json();
  return users.map((user) => user.username);
}

module.exports = { getUsernames };
