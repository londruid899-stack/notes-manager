import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="page home-page fade-in">
      <div className="hero-section">
        <h1 className="hero-title">Вітаємо в Менеджері нотаток</h1>
        <p className="hero-subtitle">
          Організовуйте свої думки, завдання та ідеї у красивий і структурований спосіб. З легкістю стежте за тим, що дійсно важливо.
        </p>
        <div className="hero-actions">
          <Link to="/notes" className="btn btn-primary btn-large">
            давайте почнемо 🚀
          </Link>
          <Link to="/about" className="btn btn-secondary btn-large">
            Про нас
          </Link>
        </div>
      </div>

      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">📝</div>
          <h3>Швидка нотатка</h3>
          <p>Створюйте нотатки миттєво та зберігайте їх у безпеці. Додавайте заголовки й деталі, щоб зафіксувати кожну ідею.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">⭐</div>
          <h3>Позначай важливі замітки</h3>
          <p>Позначайте критично важливі елементи як «Важливі», щоб фільтрувати та знаходити їх в один клік.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">⚡</div>
          <h3>Швидкий перехід</h3>
          <p>Миттєво переглядайте деталі кожної нотатки або повертайтеся до панелі керування завдяки плавній маршрутизації.</p>
        </div>
      </div>
    </div>
  );
}
