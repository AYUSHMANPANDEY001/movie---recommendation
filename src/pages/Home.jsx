import { useState, useEffect } from 'react';

const Home = ({ onSelectMovie, favorites, onToggleFavorite }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading for smooth entry
    const timer = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <div className="min-h-screen pt-24 pb-16 text-center text-white bg-[#0A0B10]">Loading...</div>;
  }

  const cast = [
    { name: 'Ryan Gosling', role: 'Officer K', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=400&fit=crop' },
    { name: 'Harrison Ford', role: 'Rick Deckard', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop' },
    { name: 'Ana de Armas', role: 'Joi', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=400&fit=crop' },
    { name: 'Jared Leto', role: 'Niander Wallace', image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=300&h=400&fit=crop' },
    { name: 'Sylvia Hoeks', role: 'Luv', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=400&fit=crop' },
  ];

  const moreLikeThis = [
    { title: 'Interstellar', year: '2014', genre: 'Sci-Fi', rating: '8.7', image: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg' },
    { title: 'Inception', year: '2010', genre: 'Sci-Fi', rating: '8.8', image: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg' },
    { title: 'Mad Max: Fury Road', year: '2015', genre: 'Action', rating: '8.1', image: 'https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg' },
    { title: 'The Dark Knight', year: '2008', genre: 'Action', rating: '9.0', image: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911BTUgMe1H3PJj.jpg' },
    { title: 'The Matrix', year: '1999', genre: 'Sci-Fi', rating: '8.7', image: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg' },
  ];

  return (
    <div className="min-h-screen bg-[#0E0F15] text-[#9BA0B5] pb-20 font-sans">
      {/* Hero Section */}
      <div className="relative h-[70vh] md:h-[85vh] w-full mt-[-80px] pt-[80px]"> {/* Negative margin to underlap navbar */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <img 
            src="https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg" 
            alt="Blade Runner 2049 Background" 
            className="w-full h-full object-cover object-center opacity-80 mix-blend-lighten scale-105 blur-[2px]"
            style={{ filter: 'contrast(1.1) brightness(0.6) saturate(1.2)' }}
          />
          {/* Gradient Overlays for smooth blending */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E0F15] via-[#0E0F15]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0E0F15] via-[#0E0F15]/60 to-transparent" />
        </div>

        <div className="relative h-full max-w-[1600px] mx-auto px-8 lg:px-16 flex flex-col justify-center">
          <div className="max-w-3xl animate-fade-in-up mt-20">
            {/* Tags */}
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-[#B733D0]/20 text-[#D26CE3] text-[10px] font-bold px-2 py-1 rounded-[4px] uppercase tracking-wider backdrop-blur-sm">
                Premium
              </span>
              <span className="flex items-center gap-1 text-[#E0E2EC] text-sm font-bold tracking-wider">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                8.0
              </span>
            </div>

            {/* Title */}
            <h1 className="text-5xl md:text-7xl lg:text-[80px] font-extrabold text-white leading-[1.1] tracking-tight mb-4 font-heading drop-shadow-2xl">
              Blade Runner 2049
            </h1>

            {/* Details */}
            <div className="flex items-center gap-4 text-sm font-medium text-[#B2B5C5] mb-6">
              <span>2017</span>
              <span className="w-1 h-1 rounded-full bg-[#3F4259]"></span>
              <span>2h 44m</span>
              <span className="w-1 h-1 rounded-full bg-[#3F4259]"></span>
              <span className="bg-white/10 px-3 py-1 rounded-full backdrop-blur-md border border-white/5">Sci-Fi</span>
              <span className="bg-white/10 px-3 py-1 rounded-full backdrop-blur-md border border-white/5">Drama</span>
            </div>

            {/* Description */}
            <p className="text-[#9BA0B5] text-base md:text-lg max-w-2xl leading-relaxed mb-8 font-medium">
              Young Blade Runner K's discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard, who has been missing for thirty years.
            </p>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 bg-[#B733D0] hover:bg-[#D26CE3] text-white px-8 py-3.5 rounded-full font-bold transition-all duration-300 transform hover:scale-105 shadow-[0_4px_20px_rgba(183,51,208,0.4)]">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                Watch Now
              </button>
              <button 
                onClick={() => onToggleFavorite(1)} // Blade Runner 2049 ID is 1
                className="flex items-center gap-2 bg-[#1C1D26]/80 hover:bg-[#262836] border border-white/10 text-white px-8 py-3.5 rounded-full font-bold transition-all duration-300 backdrop-blur-md transform hover:scale-105"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/></svg>
                Add to Watchlist
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-8 lg:px-16 mt-12 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12">
        
        {/* Left Column: Cast & Crew */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Cast & Crew</h2>
            <a href="#" className="text-[#B733D0] hover:text-[#D26CE3] text-sm font-bold hover:underline transition-all">View All</a>
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-6 scrollbar-hide snap-x">
             {cast.map((person, idx) => (
                <div key={idx} className="flex-shrink-0 w-[140px] snap-start group cursor-pointer">
                  <div className="w-full aspect-[3/4] rounded-xl overflow-hidden mb-3 relative bg-[#1C1D26]">
                    <img 
                      src={person.image} 
                      alt={person.name} 
                      className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:scale-110 group-hover:opacity-100 transition-all duration-500 ease-in-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <h3 className="text-white text-sm font-bold mb-0.5 truncate">{person.name}</h3>
                  <p className="text-xs text-[#6B728E] truncate">{person.role}</p>
                </div>
             ))}
          </div>
        </div>

        {/* Right Column: Information */}
        <div>
          <div className="bg-[#15161E] rounded-2xl p-6 border border-[#262836]">
            <h2 className="text-xl font-bold text-white mb-6">Information</h2>
            
            <div className="space-y-5">
              <div>
                <span className="block text-[10px] font-bold text-[#6B728E] uppercase tracking-wider mb-1">Director</span>
                <span className="text-sm font-semibold text-[#E0E2EC]">Denis Villeneuve</span>
              </div>
              <div>
                <span className="block text-[10px] font-bold text-[#6B728E] uppercase tracking-wider mb-1">Studio</span>
                <span className="text-sm font-semibold text-[#E0E2EC]">Warner Bros. Pictures</span>
              </div>
              <div>
                <span className="block text-[10px] font-bold text-[#6B728E] uppercase tracking-wider mb-1">Box Office</span>
                <span className="text-sm font-semibold text-[#E0E2EC]">$259.3 Million</span>
              </div>
              <div>
                <span className="block text-[10px] font-bold text-[#6B728E] uppercase tracking-wider mb-1">Rating</span>
                <span className="text-sm font-semibold text-[#E0E2EC]">R (Violence, sexuality, nudity)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* More Like This Section */}
      <div className="max-w-[1600px] mx-auto px-8 lg:px-16 mt-16 mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">More Like This</h2>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
          {moreLikeThis.map((movie, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="w-full aspect-[2/3] rounded-xl overflow-hidden relative bg-[#1C1D26] mb-3">
                <img 
                  src={movie.image} 
                  alt={movie.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Rating Tag */}
                <div className="absolute top-3 right-3 bg-[#EE8BCA]/90 backdrop-blur-sm text-black text-[10px] font-bold px-2 py-1 rounded">
                  {movie.rating}
                </div>

                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                   <div className="bg-white/20 backdrop-blur-md p-3 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                     <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                   </div>
                </div>
              </div>
              <h3 className="text-white text-sm font-bold truncate group-hover:text-[#B733D0] transition-colors">{movie.title}</h3>
              <p className="text-xs text-[#6B728E]">{movie.year} • {movie.genre}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Home;
