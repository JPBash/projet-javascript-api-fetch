/**
 * Récupère tous les commentaires et les filtre par postId.
 * @param {number} postId - L'identifiant du post pour filtrer les commentaires
 * @returns {Promise<Array>} Les commentaires du post
 */
async function getCommentsByPostId(postId) {
  const response = await fetch('https://jsonplaceholder.typicode.com/comments');
  const comments = await response.json();
  return comments.filter((comment) => comment.postId === postId);
}

module.exports = { getCommentsByPostId };
