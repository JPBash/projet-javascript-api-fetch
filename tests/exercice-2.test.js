const { getPostEtAuteur } = require('../02-postEtAuteur');

describe('02-postEtAuteur - Récupérer un post et son auteur', () => {
  const mockPost = {
    userId: 1,
    id: 1,
    title: 'Test Post',
    body: 'Body of the post'
  };

  const mockUsers = [
    { id: 1, name: 'Jean Dupont', username: 'jdupont' }
  ];

  beforeEach(() => {
    global.fetch = jest.fn((url) => {
      if (url.includes('/posts/1')) {
        return Promise.resolve({ json: () => Promise.resolve(mockPost) });
      }
      if (url.includes('/users')) {
        return Promise.resolve({ json: () => Promise.resolve(mockUsers) });
      }
      return Promise.reject(new Error('URL inconnue'));
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('retourne le post et son auteur', async () => {
    const result = await getPostEtAuteur(1);
    expect(result).toHaveProperty('post');
    expect(result).toHaveProperty('auteur');
    expect(result.post).toEqual(mockPost);
    expect(result.auteur).toEqual(mockUsers[0]);
  });
});
