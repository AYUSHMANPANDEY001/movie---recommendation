/**
 * MovieCard — Component aligned to the new design
 * A standard poster, embedded badge in the top right,
 * no constant overlays, text displayed below.
 */
const MovieCard = ({ movie, onSelect, onToggleFavorite }) => {
  return (
    <div 
      className="group cursor-pointer flex flex-col gap-3 max-w-[200px] transition-transform duration-300 hover:-translate-y-2"
      onClick={() => onSelect(movie)}
    >
      <div className="relative rounded-2xl overflow-hidden aspect-[2/3] bg-[#16171E] shadow-lg shadow-black/20 border-2 border-transparent hover:border-[#383A4F] transition-all duration-300">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/400x600/1C1D26/9BA0B5?text=' + encodeURIComponent(movie.title);
          }}
        />
        
        {/* Rating Badge Overlay */}
        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-[6px] flex items-center gap-1 shadow-md z-10 border border-white/5">
          <span className="text-[#E02BD4] text-[10px] leading-none">★</span>
          <span className="text-white text-xs font-bold leading-none">{movie.rating.toFixed(1)}</span>
        </div>
        
        {/* Optional Add List Hover state */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none z-0">
           {/* Add button can go here if needed */}
        </div>
      </div>

      <div className="px-1 flex flex-col items-start text-left">
        <h3 className="text-white font-bold text-base leading-tight truncate w-full group-hover:text-[#E02BD4] transition-colors">{movie.title}</h3>
        <p className="text-[#9BA0B5] text-xs font-medium mt-1">
          {movie.year} &bull; {movie.genre[0]}
          {movie.genre.length > 1 ? ` / ${movie.genre[1]}` : ''}
        </p>
      </div>
    </div>
  );
};

export default MovieCard;
