import './Todo.css';

function TodoItem({ tache, changerEtat, supprimerTache }) {
  return (
    <li className="todo-item">
      <input
        className="todo-item__checkbox"
        type="checkbox"
        checked={tache.terminee}
        onChange={() => changerEtat(tache.id)}
      />
      <span
        className={`todo-item__text ${
          tache.terminee ? 'todo-item__text--completed' : ''
        }`}
      >
        {tache.texte}
      </span>
      <button
        className="todo-item__delete"
        onClick={() => supprimerTache(tache.id)}
      >
        X
      </button>
    </li>
  );
}

export default TodoItem;