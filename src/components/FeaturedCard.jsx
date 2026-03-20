import { useState } from 'react';

/**
 * FeaturedCard — Wide featured layout for top result matching the design.
 */
const FeaturedCard = ({ movie, onSelect }) => {
  if (!movie) return null;

  return (
    <div 
      className="relative w-full h-[320px] rounded-2xl overflow-hidden cursor-pointer group mb-8 shadow-2xl shadow-black/40 border border-[#262836] hover:border-[#C724B1]/50 transition-colors"
      onClick={() => onSelect(movie)}
    >
      {/* Background Graphic */}
      <img
        src={movie.poster}
        alt={movie.title}
        className="absolute inset-0 w-full h-full object-cover object-center opacity-40 group-hover:scale-105 transition-transform duration-[2s]"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = 'https://placehold.co/1200x600/1C1D26/9BA0B5?text=' + encodeURIComponent(movie.title);
        }}
      />
      
      {/* Dark Gradient Overlay to ensure text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0E0F14] via-[#0E0F14]/80 to-transparent z-0" />

      {/* Content */}
      <div className="relative z-10 p-10 flex flex-col justify-center h-full max-w-xl">
        {/* Top Info line: Rating badge + Metadata */}
        <div className="flex items-center gap-4 mb-4">
          <span className="flex items-center gap-1 bg-[#FDF1F8] text-[#C724B1] text-xs font-bold px-3 py-1 rounded-full shadow-[0_0_10px_rgba(199,36,177,0.3)] hover:scale-105 hover:bg-[#C724B1] hover:text-white transition-all cursor-default">
             {movie.rating} Rating
          </span>
          <span className="text-white/70 text-sm font-medium hover:text-white transition-colors cursor-default">
            {movie.year} &bull; {movie.genre[0]} &bull; {movie.runtime || '2h 10m'}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-extrabold text-white mb-4 tracking-tight leading-none group-hover:text-[#E02BD4] transition-colors line-clamp-2">
          {movie.title}
        </h1>

        {/* Description */}
        <p className="text-[#9BA0B5] text-sm md:text-base mb-8 line-clamp-3 max-w-lg leading-relaxed font-medium">
          {movie.description}
        </p>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          <button 
            className="bg-gradient-to-r from-[#C724B1] to-[#8C1DCF] hover:from-[#E02BD4] hover:to-[#A724F5] text-white px-8 py-3 rounded-[14px] font-bold text-sm tracking-wide shadow-lg shadow-[#C724B1]/40 hover:shadow-[0_0_20px_rgba(199,36,177,0.6)] hover:-translate-y-1 transition-all duration-300 active:scale-95"
            onClick={(e) => { e.stopPropagation(); console.log('Watch Now'); }}
          >
            Watch Now
          </button>
          
          <button 
            className="w-12 h-12 flex items-center justify-center rounded-full bg-[#1C1D26]/80 backdrop-blur-md border border-[#262836] text-white hover:bg-white hover:text-black hover:border-white transition-all duration-300 shadow-lg hover:rotate-90 hover:scale-110 active:scale-95"
            onClick={(e) => { e.stopPropagation(); console.log('Add to List'); }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeaturedCard;
