import TodoItem from './TodoItem';
import './Todo.css';

function TodoList({ taches, changerEtat, supprimerTache }) {
  return (
    <ul className="todo-list">
      {taches.map((tache) => (
        <TodoItem
          key={tache.id}
          tache={tache}
          changerEtat={changerEtat}
          supprimerTache={supprimerTache}
        />
      ))}
    </ul>
  );
}

export default TodoList;