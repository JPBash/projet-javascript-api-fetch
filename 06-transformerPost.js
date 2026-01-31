/**
 * Récupère un post par son ID et transforme ses propriétés.
 * Transformation : titre (title), corps (body), idAuteur (userId)
 * @param {number} postId - L'identifiant du post
 * @returns {Promise<Object>} Le post avec les propriétés transformées
 */
async function transformerPost(postId) {
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
  const post = await response.json();

  return {
    id: post.id,
    titre: post.title,
    corps: post.body,
    idAuteur: post.userId
  };
}

module.exports = { transformerPost };
