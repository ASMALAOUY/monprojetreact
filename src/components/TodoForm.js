import { useState } from 'react';
import './Todo.css';   // ou le chemin de ton fichier CSS

function TodoForm({ ajouterTache }) {
  const [texte, setTexte] = useState('');

  const soumettreFormulaire = (e) => {
    e.preventDefault();
    if (texte.trim() === '') return;
    ajouterTache(texte);
    setTexte('');
  };

  return (
    <form className="todo-form" onSubmit={soumettreFormulaire}>
      <input
        className="todo-form__input"
        type="text"
        value={texte}
        onChange={(e) => setTexte(e.target.value)}
        placeholder="Nouvelle tâche..."
        required
      />
      <button className="todo-form__button" type="submit">
        Ajouter
      </button>
    </form>
  );
}

export default TodoForm;