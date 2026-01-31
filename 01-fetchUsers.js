/**
 * Récupère les utilisateurs depuis l'API et retourne leur nombre.
 * @returns {Promise<number>} Le nombre d'utilisateurs
 */
async function fetchUsers() {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  const users = await response.json();
  return users.length;
}

module.exports = { fetchUsers };
