import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function NoteForm({ onAddNote }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [important, setImportant] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const newNote = {
      id: Date.now(), 
      title: title.trim(),
      content: content.trim(),
      important,
    };

    onAddNote(newNote);
    
    setTitle('');
    setContent('');
    setImportant(false);

    navigate(`/notes/${newNote.id}`);
  };

  return (
     <div className="note-form-container">
      <h3>Створити нову нотатку</h3>
      <form onSubmit={handleSubmit} className="note-form">
        <div className="form-group">
          <label htmlFor="title">Тема</label>
          <input
            id="title"
            type="text"
            placeholder="Введіть тему..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="content">Зміст</label>
          <textarea
            id="content"
            placeholder="Введіть зміст нотатки..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="4"
            required
          />
        </div>
        <div className="form-group checkbox-group">
          <label className="checkbox-container">
            <input
              type="checkbox"
              checked={important}
              onChange={(e) => setImportant(e.target.checked)}
            />
            <span className="checkmark"></span>
            ⭐ Зробити важливою
          </label>
        </div>
        <button type="submit" className="btn btn-primary">
          Додати нотатку
        </button>
      </form>
    </div>
  );
}