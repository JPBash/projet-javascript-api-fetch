const { getUsernames } = require('../04-usernames');

describe('04-usernames - Récupérer et lister les noms d\'utilisateur', () => {
  const mockUsers = [
    { id: 1, username: 'Bret' },
    { id: 2, username: 'Antonette' },
    { id: 3, username: 'Samantha' }
  ];

  beforeEach(() => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(mockUsers)
      })
    );
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('retourne la liste des usernames', async () => {
    const usernames = await getUsernames();
    expect(usernames).toEqual(['Bret', 'Antonette', 'Samantha']);
  });
});
