import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">📝</span> Менеджер<span>нотаток</span>
        </Link>
        <ul className="nav-links">
          <li>
            <Link to="/">Головна</Link>
          </li>
          <li>
            <Link to="/notes">Нотатки</Link>
          </li>
          <li>
            <Link to="/about">Про нас</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
