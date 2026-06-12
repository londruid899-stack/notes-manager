import { useParams, Link } from 'react-router-dom';

export default function NoteDetails({ notes }) {
  const { id } = useParams();

  const note = notes.find((n) => String(n.id) === String(id));

  if (!note) {
    return (
      <div className="page note-details-page fade-in">
        <div className="error-card">
          <h2>⚠️ Немає нотатки</h2>
          <p>Нотатку не знайдено або було видалено</p>
          <Link to="/notes" className="btn btn-primary">
            Повернутися до списку нотаток
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page note-details-page fade-in">
      <div className="details-card">
        <div className="details-header">
          <Link to="/notes" className="back-link">
            ← Повернутися до нотаток
          </Link>
          <span className={`badge ${note.important ? 'badge-important' : 'badge-normal'}`}>
            {note.important ? '⭐ Важлива: Так' : 'Важлива: Ні'}
          </span>
        </div>
        <div className="details-body">
          <h1 className="details-title">{note.title}</h1>
          <hr className="divider" />
          <p className="details-content">{note.content}</p>
        </div>
      </div>
    </div>
  );
}
