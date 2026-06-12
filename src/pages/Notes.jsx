import NoteForm from '../components/NoteForm';
import NoteList from '../components/NoteList';

export default function Notes({ notes, onAddNote, onDeleteNote, onToggleImportant }) {
  return (
    <div className="page notes-page fade-in">
      <h2 className="page-title">Ваші нотатки</h2>
      <div className="notes-container-grid">
        <aside className="notes-sidebar">
          <NoteForm onAddNote={onAddNote} />
        </aside>
        <main className="notes-main">
          <NoteList
            notes={notes}
            onDeleteNote={onDeleteNote}
            onToggleImportant={onToggleImportant}
          />
        </main>
      </div>
    </div>
  );
}
