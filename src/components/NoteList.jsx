import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function NoteList({ notes, onDeleteNote, onToggleImportant }) {
  const [filterType, setFilterType] = useState('all'); 


  const filteredNotes = filterType === 'important'
    ? notes.filter(note => note.important)
    : notes;

  return (
    <div className="note-list-container">
      <div className="list-header">
        <h3>Ваші нотатки ({notes.length})</h3>
        <div className="filter-buttons">
          <button
            type="button"
            onClick={() => setFilterType('all')}
            className={`btn-filter ${filterType === 'all' ? 'active' : ''}`}
          >
            Всі
          </button>
          <button
            type="button"
            onClick={() => setFilterType('important')}
            className={`btn-filter ${filterType === 'important' ? 'active' : ''}`}
          >
            ⭐ Важливі
          </button>
        </div>
      </div>

      {filteredNotes.length === 0 ? (
        <div className="empty-state">
          <p>
            {filterType === 'important'
              ? "Немає важливих нотаток"
              : "Немає нотаток, почніть створювати"}
          </p>
        </div>
      ) : (
        <div className="notes-grid">

          {filteredNotes.map((note) => (
            <div
              key={note.id}
              className={`note-card ${note.important ? 'is-important' : ''}`}
            >
              <div className="note-card-body">
                <div className="note-card-header">
                  <h4 className="note-title">{note.title}</h4>
                  {note.important && <span className="star-badge">⭐</span>}
                </div>
                <p className="note-excerpt">
                  {note.content.length > 100
                    ? `${note.content.substring(0, 100)}...`
                    : note.content}
                </p>
              </div>
              <div className="note-card-footer">
                <Link to={`/notes/${note.id}`} className="btn-details">
                  Детальніше →
                </Link>
                <div className="action-buttons">
                  <button
                    type="button"
                    onClick={() => onToggleImportant(note.id)}
                    className={`btn-action btn-star ${note.important ? 'active' : ''}`}
                    title={note.important ? 'Видалити з важливих' : 'Позначити як важливу'}
                  >
                    ⭐
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteNote(note.id)}
                    className="btn-action btn-delete"
                    title="Видалити нотатку"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
