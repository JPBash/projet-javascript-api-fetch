/**
 * Récupère les todos et compte les tâches complétées et non complétées.
 * @returns {Promise<{completed: number, pending: number}>} Statistiques des todos
 */
async function getTodosStats() {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos');
  const todos = await response.json();

  const completed = todos.filter((todo) => todo.completed === true).length;
  const pending = todos.filter((todo) => todo.completed === false).length;

  return { completed, pending };
}

module.exports = { getTodosStats };
