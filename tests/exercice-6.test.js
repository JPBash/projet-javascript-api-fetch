const { transformerPost } = require('../06-transformerPost');

describe('06-transformerPost - Transformer les propriétés d\'un post', () => {
  const mockPost = {
    id: 1,
    userId: 5,
    title: 'Mon titre',
    body: 'Mon contenu'
  };

  beforeEach(() => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(mockPost)
      })
    );
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('transforme title en titre, body en corps, userId en idAuteur', async () => {
    const result = await transformerPost(1);
    expect(result).toEqual({
      id: 1,
      titre: 'Mon titre',
      corps: 'Mon contenu',
      idAuteur: 5
    });
  });
});
