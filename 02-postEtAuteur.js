/**
 * Récupère un post par son ID et son auteur (utilisateur).
 * @param {number} postId - L'identifiant du post
 * @returns {Promise<{post: Object, auteur: Object}>} Le post et son auteur
 */
async function getPostEtAuteur(postId) {
  const [postResponse, usersResponse] = await Promise.all([
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`),
    fetch('https://jsonplaceholder.typicode.com/users')
  ]);

  const post = await postResponse.json();
  const users = await usersResponse.json();
  const auteur = users.find((u) => u.id === post.userId);

  return { post, auteur };
}

module.exports = { getPostEtAuteur };
