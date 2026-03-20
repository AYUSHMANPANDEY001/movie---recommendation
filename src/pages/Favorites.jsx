import { useState } from 'react';
import { mockMovies } from '../data/mockMovies';
import MovieCard from '../components/MovieCard';

/**
 * Watchlist Page matching the 2nd screenshot.
 */
const Favorites = ({ favorites, onSelectMovie, onToggleFavorite }) => {
  const favoriteMovies = mockMovies.filter((m) => favorites.has(m.id));
  
  // Pick random recommendations avoiding favorites
  const recommendedMovies = mockMovies.filter((m) => !favorites.has(m.id)).slice(0, 4);
  const featuredRec = recommendedMovies[0];

  return (
    <div className="min-h-screen px-8 pt-10 pb-10 max-w-[1600px] mx-auto bg-[var(--color-bg-main)]">
      
      {/* Header Block  */}
      <div className="flex justify-between items-end mb-8 relative border-b border-[#262836] pb-6">
        <div>
          <h1 className="text-[40px] font-extrabold text-[#FFFFFF] font-heading tracking-tight leading-none mb-3">
            My Watchlist
          </h1>
          <p className="text-[#9BA0B5] text-base font-medium">
            You have {favoriteMovies.length} curated films saved in your collection.
          </p>
        </div>
        
        {/* Top Right Filters */}
        <div className="flex items-center gap-4">
           
           {/* Toggle */}
           <div className="flex gap-1.5 bg-[#16171E] rounded-full p-1.5 border border-[#262836] shadow-inner">
              <button className="px-5 py-2 bg-[#262836] rounded-full text-white text-sm font-bold shadow-md hover:scale-105 hover:bg-[#383A4F] transition-all duration-300 cursor-pointer active:scale-95">To Watch</button>
              <button className="px-5 py-2 text-[#9BA0B5] rounded-full text-sm font-bold hover:text-white hover:bg-[#262836] hover:scale-105 transition-all duration-300 cursor-pointer active:scale-95">Watched</button>
           </div>
           
           {/* Sort Dropdown */}
           <button className="flex items-center gap-2 px-4 py-2 border border-[#262836] rounded-lg text-sm font-medium text-white bg-[#16171E] hover:bg-[#262836] hover:border-[#C724B1]/50 hover:shadow-[0_0_10px_rgba(199,36,177,0.2)] hover:-translate-y-0.5 transition-all duration-300 active:scale-95 group">
             <svg className="w-5 h-5 text-[#6B728E] group-hover:text-[#C724B1] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" /></svg>
             Date Added
           </button>
        </div>
      </div>

      {/* Watchlist Grid */}
      {favoriteMovies.length > 0 ? (
        <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide snap-x">
          {favoriteMovies.map((movie) => (
            <div key={movie.id} className="snap-start shrink-0 w-[200px]">
              <MovieCard
                movie={movie}
                onSelect={onSelectMovie}
                isFavorite={true}
                onToggleFavorite={onToggleFavorite}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="py-20 text-center text-[#9BA0B5]">
          Your watchlist is currently empty.
        </div>
      )}

      {/* Personalized Recommendations Section matching 2nd image */}
      <div className="mt-16 pt-10 border-t border-[#262836]">
        
        <div className="flex justify-between items-center mb-8">
           <h2 className="text-2xl font-bold tracking-tight text-white hover:text-[#C724B1] transition-colors cursor-default">Recommended for You</h2>
           <button className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C724B1] hover:text-[#E02BD4] hover:shadow-[0_4px_10px_rgba(199,36,177,0.3)] hover:-translate-y-0.5 bg-[#C724B1]/10 px-4 py-2 rounded-full transition-all duration-300">Explore All</button>
        </div>

        {recommendedMovies.length > 0 && featuredRec && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Huge Recommended Left Card */}
            <div 
              className="relative rounded-2xl overflow-hidden cursor-pointer w-full h-[400px] border border-[#262836] group shadow-2xl"
              onClick={() => onSelectMovie(featuredRec)}
            >
               <img
                  src={featuredRec.poster}
                  alt={featuredRec.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-[2s]"
                  onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/1200x800/1C1D26/9BA0B5?text=' + encodeURIComponent(featuredRec.title); }}
               />
               <div className="absolute inset-0 bg-gradient-to-t from-[#0E0F14] via-[#0E0F14]/70 to-transparent" />
               
               <div className="absolute bottom-0 left-0 p-8 w-full max-w-lg">
                  <span className="text-[10px] bg-[#C724B1]/20 border border-[#C724B1]/30 text-[#E02BD4] px-3 py-1 font-extrabold uppercase rounded-full shadow-[0_0_15px_rgba(199,36,177,0.4)] mb-4 inline-block hover:bg-[#C724B1]/40 transition-colors cursor-default">
                    Matches your Sci-Fi taste
                  </span>
                  
                  <h3 className="text-3xl font-extrabold text-white mb-2 group-hover:text-[#C724B1] transition-colors">{featuredRec.title}</h3>
                  <p className="text-[#9BA0B5] text-sm mb-6 line-clamp-2 hover:text-white transition-colors">{featuredRec.description}</p>
                  
                  <button 
                     className="bg-white hover:bg-[#C724B1] hover:text-white hover:border-[#C724B1] text-black px-6 py-3 rounded-[12px] text-sm font-bold flex items-center gap-2 active:scale-95 transition-all duration-300 shadow-lg hover:shadow-[0_0_15px_rgba(199,36,177,0.5)] hover:-translate-y-1 group/btn"
                     onClick={(e) => { e.stopPropagation(); onToggleFavorite(featuredRec.id); }}
                  >
                     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-4 h-4 group-hover/btn:rotate-90 transition-transform duration-300"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                     Add to Watchlist
                  </button>
               </div>
            </div>
            
            {/* Small Side Cards */}
            <div className="grid grid-cols-2 grid-rows-2 gap-6">
                
                {recommendedMovies[1] && (
                   <div className="relative rounded-xl overflow-hidden w-full h-[188px] cursor-pointer group shadow-xl" onClick={() => onSelectMovie(recommendedMovies[1])}>
                      <img src={recommendedMovies[1].poster} alt={recommendedMovies[1].title} className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-[2s]" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/1C1D26/9BA0B5?text=' + encodeURIComponent(recommendedMovies[1].title); }} />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex flex-col justify-end p-5">
                         <h4 className="text-white font-bold text-lg leading-tight">{recommendedMovies[1].title}</h4>
                         <span className="text-[#9BA0B5] text-xs font-bold uppercase tracking-wider mt-1">{recommendedMovies[1].genre[0]} &bull; {Math.floor(Math.random() * 20 + 80)}% Match</span>
                      </div>
                   </div>
                )}
                
                {recommendedMovies[2] && (
                   <div className="relative rounded-xl overflow-hidden w-full h-[188px] cursor-pointer group shadow-xl" onClick={() => onSelectMovie(recommendedMovies[2])}>
                      <img src={recommendedMovies[2].poster} alt={recommendedMovies[2].title} className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-[2s]" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/1C1D26/9BA0B5?text=' + encodeURIComponent(recommendedMovies[2].title); }} />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex flex-col justify-end p-5">
                         <h4 className="text-white font-bold text-lg leading-tight">{recommendedMovies[2].title}</h4>
                         <span className="text-[#9BA0B5] text-xs font-bold uppercase tracking-wider mt-1">{recommendedMovies[2].genre[0]} &bull; {Math.floor(Math.random() * 20 + 80)}% Match</span>
                      </div>
                   </div>
                )}
                
                {recommendedMovies[3] && (
                   <div className="relative rounded-xl overflow-hidden col-span-2 w-full h-full min-h-[188px] cursor-pointer group shadow-xl" onClick={() => onSelectMovie(recommendedMovies[3])}>
                      <img src={recommendedMovies[3].poster} alt={recommendedMovies[3].title} className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-[2s]" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x400/1C1D26/9BA0B5?text=' + encodeURIComponent(recommendedMovies[3].title); }} />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col justify-end p-6">
                         <h4 className="text-white font-bold text-xl mb-1">{recommendedMovies[3].title}</h4>
                         <span className="text-[#9BA0B5] text-xs mb-3 font-medium">Because you liked Joker</span>
                         
                         <button 
                           className="self-start px-6 py-2.5 bg-[#262836] hover:bg-[#C724B1] hover:text-white backdrop-blur-md text-white text-xs font-bold rounded-lg transition-all duration-300 border border-white/5 hover:border-[#C724B1] active:scale-95 hover:-translate-y-1 hover:shadow-[0_0_10px_rgba(199,36,177,0.4)]"
                           onClick={(e) => { e.stopPropagation(); onToggleFavorite(recommendedMovies[3].id); }}
                         >
                           Add to List
                         </button>
                      </div>
                   </div>
                )}
                
            </div>
            
          </div>
        )}
      </div>

    </div>
  );
};

export default Favorites;
