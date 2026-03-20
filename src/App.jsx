import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Browse from './pages/Browse';
import Favorites from './pages/Favorites';
import MovieDetails from './components/MovieDetails';
import './index.css';

function App() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('cinematch-watchlist');
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null);

  const handleToggleFavorite = (movieId) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(movieId)) {
        next.delete(movieId);
      } else {
        next.add(movieId);
      }
      localStorage.setItem('cinematch-watchlist', JSON.stringify([...next]));
      return next;
    });
  };

  return (
    <Router>
      <div className="min-h-screen bg-[var(--color-bg-main)]">
        <Navbar onSearch={setSearchQuery} />

        <Routes>
          <Route
            path="/"
            element={
              <Home
                searchQuery={searchQuery}
                onSelectMovie={setSelectedMovie}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route
            path="/browse"
            element={
              <Browse
                searchQuery={searchQuery}
                onSelectMovie={setSelectedMovie}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route
            path="/watchlist"
            element={
              <Favorites
                favorites={favorites}
                onSelectMovie={setSelectedMovie}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
        </Routes>

        {selectedMovie && (
          <MovieDetails
            movie={selectedMovie}
            onClose={() => setSelectedMovie(null)}
            isFavorite={favorites.has(selectedMovie.id)}
            onToggleFavorite={handleToggleFavorite}
            onGetRecommendations={() => setSelectedMovie(null)}
          />
        )}
      </div>
    </Router>
  );
}

export default App;
