import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { initialNotes } from './data/notes';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Notes from './pages/Notes';
import NoteDetails from './pages/NoteDetails';
import About from './pages/About';

export default function App() {
  const [notes, setNotes] = useState(initialNotes);

  const handleAddNote = (newNote) => {
    setNotes((prevNotes) => [newNote, ...prevNotes]);
  };

  const handleDeleteNote = (id) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
  };

  const handleToggleImportant = (id) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === id ? { ...note, important: !note.important } : note
      )
    );
  };

  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="content-wrapper">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/notes"
              element={
                <Notes
                  notes={notes}
                  onAddNote={handleAddNote}
                  onDeleteNote={handleDeleteNote}
                  onToggleImportant={handleToggleImportant}
                />
              }
            />
            <Route path="/notes/:id" element={<NoteDetails notes={notes} />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>© {new Date().getFullYear()} Менеджер нотаток. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}
