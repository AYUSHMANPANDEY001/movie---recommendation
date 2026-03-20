import { useState, useEffect } from 'react';
import SidebarFilters from '../components/SidebarFilters';
import MovieCard from '../components/MovieCard';
import FeaturedCard from '../components/FeaturedCard';
import { fetchMovies } from '../data/mockMovies';

/**
 * Browsing / Search Results Page aligned to the exact design.
 */
const Browse = ({ searchQuery, onSelectMovie, onToggleFavorite, favorites }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeGenre, setActiveGenre] = useState('');

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const data = await fetchMovies(300);
      setMovies(data);
      setLoading(false);
    };
    loadData();
  }, []);

  // Use the search query to filter
  const filteredMovies = movies.filter(m => {
    const matchSearch = !searchQuery || m.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchGenre = !activeGenre || m.genre.includes(activeGenre);
    return matchSearch && matchGenre;
  });

  const featuredMovie = filteredMovies.find(m => m.title === 'Interstellar') || filteredMovies[0];
  const gridMovies = filteredMovies.filter(m => m.id !== featuredMovie?.id);

  if (loading) {
    return <div className="min-h-screen pt-24 pb-16 text-center text-white">Loading...</div>;
  }

  return (
    <div className="min-h-screen max-w-[1600px] mx-auto px-8 pt-10 pb-20 flex gap-20 text-[#9BA0B5] bg-[var(--color-bg-main)] animate-fade-in">
      
      {/* Left Sidebar */}
      <SidebarFilters activeGenre={activeGenre} setActiveGenre={setActiveGenre} />

      {/* Main Content Area */}
      <main className="flex-1 w-full min-w-0">
        
        {/* Header Block */}
        <div className="flex justify-between items-end mb-8 relative">
          <div>
            <h1 className="text-[32px] md:text-4xl font-extrabold text-[#FFFFFF] mb-2 font-heading tracking-tight leading-none">
              {searchQuery ? `Results for "${searchQuery}"` : activeGenre ? `${activeGenre} Movies` : 'Trending Now'}
            </h1>
            <p className="text-sm font-medium">Found {filteredMovies.length} titles matching your search</p>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6B728E]">Sort By:</span>
            <button className="flex items-center gap-2 px-3 py-1.5 bg-[#16171E] hover:bg-[#1C1D26] border border-[#262836] rounded-lg text-sm font-medium text-white transition-colors group">
              Relevance
              <svg className="w-4 h-4 text-[#6B728E] group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>
          </div>
        </div>

        {/* Featured Top Card */}
        {featuredMovie && (
           <FeaturedCard movie={featuredMovie} onSelect={onSelectMovie} />
        )}

        {/* Masonry / Auto columns Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 gap-y-10">
          {gridMovies.map((movie) => (
            <MovieCard 
              key={movie.id} 
              movie={movie} 
              onSelect={onSelectMovie} 
              isFavorite={favorites.has(movie.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>

        {/* Load More Button matching design */}
        {gridMovies.length > 0 && (
          <div className="flex justify-center mt-12 w-full">
            <button className="bg-[#1C1D26] hover:bg-[#C724B1] hover:text-white border border-[#262836] hover:border-[#C724B1] text-white px-8 py-3 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-md hover:shadow-[0_0_15px_rgba(199,36,177,0.4)] hover:-translate-y-1 active:scale-95">
              Load More Results
            </button>
          </div>
        )}
      </main>

    </div>
  );
};

export default Browse;
