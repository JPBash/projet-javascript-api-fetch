const { getTodosStats } = require('../05-todos');

describe('05-todos - Compter les tâches complétées/non complétées', () => {
  const mockTodos = [
    { id: 1, completed: true },
    { id: 2, completed: true },
    { id: 3, completed: false },
    { id: 4, completed: false },
    { id: 5, completed: false }
  ];

  beforeEach(() => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(mockTodos)
      })
    );
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('retourne le bon nombre de tâches complétées et en attente', async () => {
    const stats = await getTodosStats();
    expect(stats).toEqual({ completed: 2, pending: 3 });
  });
});
