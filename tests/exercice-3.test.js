const { getCommentsByPostId } = require('../03-commentsFilter');

describe('03-commentsFilter - Filtrer des commentaires par postId', () => {
  const mockComments = [
    { id: 1, postId: 1, body: 'Comment 1' },
    { id: 2, postId: 1, body: 'Comment 2' },
    { id: 3, postId: 2, body: 'Comment 3' }
  ];

  beforeEach(() => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(mockComments)
      })
    );
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('filtre les commentaires par postId', async () => {
    const comments = await getCommentsByPostId(1);
    expect(comments).toHaveLength(2);
    expect(comments.every((c) => c.postId === 1)).toBe(true);
  });

  test('retourne un tableau vide si aucun commentaire pour le postId', async () => {
    const comments = await getCommentsByPostId(99);
    expect(comments).toEqual([]);
  });
});
