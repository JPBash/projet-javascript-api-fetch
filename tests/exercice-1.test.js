const { fetchUsers } = require('../01-fetchUsers');

describe('01-fetchUsers - Récupérer et compter des utilisateurs', () => {
  const mockUsers = [
    { id: 1, name: 'User 1', username: 'user1' },
    { id: 2, name: 'User 2', username: 'user2' },
    { id: 3, name: 'User 3', username: 'user3' }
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

  test('utilise fetch pour récupérer les utilisateurs', async () => {
    await fetchUsers();
    expect(fetch).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users');
  });

  test('retourne le nombre correct d\'utilisateurs', async () => {
    const count = await fetchUsers();
    expect(count).toBe(3);
  });
});
