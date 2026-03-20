import { useEffect, useRef } from 'react';

/**
 * MovieDetails — Full-screen modal displaying comprehensive movie information
 * with a cinematic backdrop, cast section, and "Get Recommendations" action.
 *
 * @param {Object} props
 * @param {Object} props.movie - Full movie data object
 * @param {function} props.onClose - Callback to close the modal
 * @param {function} props.onGetRecommendations - Callback to fetch recommendations
 * @param {boolean} props.isFavorite - Whether this movie is a favorite
 * @param {function} props.onToggleFavorite - Callback to toggle favorite status
 */
const MovieDetails = ({ movie, onClose, onGetRecommendations, isFavorite, onToggleFavorite }) => {
  const modalRef = useRef(null);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  // Close when clicking outside modal content
  const handleBackdropClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      onClose();
    }
  };

  if (!movie) return null;

  // Rating badge color
  const getRatingColor = (rating) => {
    if (rating >= 8.5) return 'from-green-400 to-emerald-500';
    if (rating >= 7.5) return 'from-yellow-400 to-amber-500';
    return 'from-orange-400 to-orange-500';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      onClick={handleBackdropClick}
      id="movie-details-modal"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-fade-in-up" style={{ animationDuration: '200ms' }} />

      {/* Modal content */}
      <div
        ref={modalRef}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-bg-secondary border border-border-subtle shadow-2xl animate-fade-in-up"
        style={{ animationDuration: '400ms' }}
      >
        {/* Hero image / backdrop */}
        <div className="relative h-64 md:h-96 overflow-hidden">
          <img
            src={movie.poster}
            alt={movie.title}
            className="w-full h-full object-cover object-top blur-sm scale-110 brightness-40"
            onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/1200x800/1C1D26/9BA0B5?text=' + encodeURIComponent(movie.title); }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-secondary via-bg-secondary/60 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white/80 hover:text-white hover:bg-[#C724B1] backdrop-blur-sm transition-all duration-300 z-10 hover:scale-110 active:scale-95 shadow-lg"
            aria-label="Close details"
            id="modal-close-btn"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Poster + Title overlay */}
          <div className="absolute bottom-0 left-0 right-0 px-6 md:px-8 pb-6 flex gap-6 items-end">
            {/* Mini poster */}
            <div className="hidden md:block w-36 h-52 rounded-xl overflow-hidden shadow-2xl border-2 border-white/10 flex-shrink-0 -mb-16 relative z-10">
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-full object-cover"
                onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x600/1C1D26/9BA0B5?text=No+Poster'; }}
              />
            </div>

            {/* Title and meta */}
            <div className="flex-1 min-w-0">
              <h2 className="font-heading text-2xl md:text-4xl font-bold text-white leading-tight mb-2">
                {movie.title}
              </h2>
              <div className="flex flex-wrap items-center gap-3 text-sm text-white/70">
                <span className="flex items-center gap-1">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {movie.year}
                </span>
                {movie.runtime && (
                  <span className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {movie.runtime}
                  </span>
                )}
                {movie.director && (
                  <span className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    {movie.director}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Content body */}
        <div className="px-6 md:px-8 pt-6 md:pt-20 pb-8 space-y-8">
          {/* Rating + Actions row */}
          <div className="flex flex-wrap items-center gap-4">
            {/* Rating badge */}
            <div className={`flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r ${getRatingColor(movie.rating)} text-white font-bold text-lg shadow-lg`}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {movie.rating.toFixed(1)} / 10
            </div>

            {/* Genre tags */}
            <div className="flex flex-wrap gap-2">
              {movie.genre.map((g) => (
                <span
                  key={g}
                  className="px-3 py-1 text-xs font-medium rounded-full bg-[#C724B1]/15 text-[#E02BD4] border border-[#C724B1]/20 hover:bg-[#C724B1]/30 hover:scale-105 transition-all duration-300 cursor-default shadow-sm"
                >
                  {g}
                </span>
              ))}
            </div>

            {/* Spacer */}
            <div className="flex-1" />

            {/* Favorite button */}
            <button
              onClick={() => onToggleFavorite(movie.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-[0_0_15px_rgba(199,36,177,0.3)] ${
                isFavorite
                  ? 'bg-[#C724B1] text-white shadow-md'
                  : 'bg-bg-input border border-border-subtle text-text-secondary hover:border-[#C724B1]/50 hover:text-white'
              }`}
              id="modal-fav-btn"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill={isFavorite ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              {isFavorite ? 'Favorited' : 'Add to Favorites'}
            </button>
          </div>

          {/* Description */}
          <div>
            <h3 className="font-heading font-semibold text-lg text-text-primary mb-3">Synopsis</h3>
            <p className="text-text-secondary leading-relaxed text-sm md:text-base">
              {movie.description}
            </p>
          </div>

          {/* Cast */}
          {movie.cast && movie.cast.length > 0 && (
            <div>
              <h3 className="font-heading font-semibold text-lg text-text-primary mb-3">Cast</h3>
              <div className="flex flex-wrap gap-3">
                {movie.cast.map((actor) => (
                  <div
                    key={actor}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-bg-input border border-border-subtle text-sm text-text-secondary"
                  >
                    {/* Avatar placeholder */}
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-primary/30 to-accent-secondary/30 flex items-center justify-center text-xs font-bold text-text-primary">
                      {actor.charAt(0)}
                    </div>
                    {actor}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Get Recommendations CTA */}
          <button
            onClick={() => onGetRecommendations(movie)}
            className="w-full py-4 rounded-xl bg-[#C724B1] hover:bg-[#E02BD4] text-white font-heading font-semibold text-base md:text-lg shadow-lg hover:shadow-[0_0_20px_rgba(199,36,177,0.6)] transform hover:-translate-y-1 active:scale-[0.98] transition-all duration-300"
            id="get-recommendations-btn"
          >
            🎬 Get Recommendations Like This
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
