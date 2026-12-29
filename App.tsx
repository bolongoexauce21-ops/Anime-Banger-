import { useState } from 'react';
import './App.css';

const animeList = [
  { id: 1, title: 'Demon Slayer', genre: 'Action • Fantaisie', year: 2019, emoji: '⚔️', color: 'red', rating: '9.2' },
  { id: 2, title: 'Solo Leveling', genre: 'Action • Aventure', year: 2024, emoji: '🌑', color: 'purple', rating: '9.5' },
  { id: 3, title: 'Attack on Titan', genre: 'Action • Drame', year: 2013, emoji: '🛡️', color: 'blue', rating: '9.8' },
  { id: 4, title: 'Jujutsu Kaisen', genre: 'Action • Surnaturel', year: 2020, emoji: '👹', color: 'pink', rating: '9.1' },
  { id: 5, title: 'One Piece', genre: 'Aventure • Fantaisie', year: 1999, emoji: '🏴‍☠️', color: 'orange', rating: '9.7' },
  { id: 6, title: 'Naruto', genre: 'Action • Ninja', year: 2002, emoji: '🍥', color: 'yellow', rating: '9.3' },
  { id: 7, title: 'Death Note', genre: 'Thriller • Mystère', year: 2006, emoji: '📓', color: 'dark', rating: '9.4' },
  { id: 8, title: 'Dragon Ball', genre: 'Action • Combat', year: 1986, emoji: '🐉', color: 'gold', rating: '9.6' },
];

function App() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('Accueil');
  const [favorites, setFavorites] = useState<number[]>([]);
  const [selectedAnime, setSelectedAnime] = useState<number | null>(null);

  const filteredAnime = animeList.filter((anime) => {
    const matchesSearch = anime.title.toLowerCase().includes(search.toLowerCase());
    const matchesTab = activeTab !== 'Favoris' || favorites.includes(anime.id);
    return matchesSearch && matchesTab;
  });

  const toggleFavorite = (id: number) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const selected = animeList.find((anime) => anime.id === selectedAnime);

  return (
    <div className="app">
      <header className="topbar">
        <div className="logo">
          <span className="logo-icon">A</span>
          <span>ANIME <strong>BANGER</strong></span>
        </div>
        <span className="status">● ONLINE</span>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">✦ THE ANIME UNIVERSE</span>
            <h1>Entre dans<br />l'univers <span>Anime.</span></h1>
            <p>Découvre, explore et retrouve tes animes préférés dans un seul univers.</p>
            <button className="hero-button" onClick={() => {
              setActiveTab('Explorer');
              setSelectedAnime(null);
            }}>
              Explorer les animes <span>→</span>
            </button>
          </div>
          <div className="hero-art">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="hero-symbol">ア</div>
            <span className="floating-star">✦</span>
          </div>
        </section>

        <section className="catalogue">
          <div className="section-heading">
            <div>
              <span className="eyebrow">TON UNIVERS</span>
              <h2>{activeTab === 'Favoris' ? 'Mes favoris' : 'Découvre les animes'}</h2>
            </div>
            <span className="count">{filteredAnime.length} ANIMES</span>
          </div>

          <div className="search-box">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Rechercher un anime..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="anime-grid">
            {filteredAnime.map((anime) => (
              <article className="anime-card" key={anime.id}>
                <button
                  className={`poster ${anime.color}`}
                  onClick={() => setSelectedAnime(anime.id)}
                  aria-label={`Voir ${anime.title}`}
                >
                  <span className="poster-emoji">{anime.emoji}</span>
                  <span className="poster-year">{anime.year}</span>
                  <span className="poster-rating">★ {anime.rating}</span>
                </button>
                <div className="card-info">
                  <div>
                    <h3>{anime.title}</h3>
                    <p>{anime.genre}</p>
                  </div>
                  <button
                    className={`favorite ${favorites.includes(anime.id) ? 'active' : ''}`}
                    onClick={() => toggleFavorite(anime.id)}
                    aria-label="Ajouter aux favoris"
                  >
                    {favorites.includes(anime.id) ? '♥' : '♡'}
                  </button>
                </div>
                <button className="details-button" onClick={() => setSelectedAnime(anime.id)}>
                  Voir les détails →
                </button>
              </article>
            ))}
          </div>

          {filteredAnime.length === 0 && (
            <div className="empty">
              <span>🔎</span>
              <h3>Aucun anime trouvé</h3>
              <p>Essaie un autre nom ou consulte tes favoris.</p>
            </div>
          )}
        </section>

        {selected && (
          <div className="modal-backdrop" onClick={() => setSelectedAnime(null)}>
            <div className="detail-modal" onClick={(event) => event.stopPropagation()}>
              <button className="close-button" onClick={() => setSelectedAnime(null)}>✕</button>
              <div className={`modal-poster ${selected.color}`}>{selected.emoji}</div>
              <span className="eyebrow">FICHE ANIME</span>
              <h2>{selected.title}</h2>
              <p>{selected.genre} • {selected.year}</p>
              <p className="modal-rating">★ {selected.rating}/10</p>
              <button className="hero-button" onClick={() => toggleFavorite(selected.id)}>
                {favorites.includes(selected.id) ? 'Retirer des favoris' : 'Ajouter aux favoris'}
              </button>
              <p className="disclaimer">Fiche de démonstration. Informations détaillées à venir.</p>
            </div>
          </div>
        )}
      </main>

      <nav className="bottom-nav">
        {[
          { name: 'Accueil', icon: '⌂' },
          { name: 'Explorer', icon: '◈' },
          { name: 'Favoris', icon: '♡' },
        ].map((tab) => (
          <button
            key={tab.name}
            className={activeTab === tab.name ? 'nav-item selected' : 'nav-item'}
            onClick={() => {
              setActiveTab(tab.name);
              setSelectedAnime(null);
            }}
          >
            <span>{tab.icon}</span>
            {tab.name}
          </button>
        ))}
      </nav>

      <footer>
        <div className="logo"><span className="logo-icon">A</span> ANIME <strong>BANGER</strong></div>
        <p>© 2026 Anime Banger. Tous droits réservés.</p>
        <p>Ton univers, ton anime, ta passion.</p>
      </footer>
    </div>
  );
}

export default App;
