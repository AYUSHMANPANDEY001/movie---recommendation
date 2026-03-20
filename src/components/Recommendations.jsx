import MovieCard from './MovieCard';

/**
 * Recommendations — Displays a grid of recommended movies
 * with loading skeleton states and an animated section header.
 *
 * @param {Object} props
 * @param {Array} props.recommendations - Array of recommended movie objects
 * @param {boolean} props.loading - Whether recommendations are being fetched
 * @param {Object|null} props.basedOn - The movie/context recommendations are based on
 * @param {function} props.onSelectMovie - Callback when a recommendation card is clicked
 * @param {Set} props.favorites - Set of favorite movie IDs
 * @param {function} props.onToggleFavorite - Callback to toggle a movie's favorite status
 */
const Recommendations = ({
  recommendations,
  loading,
  basedOn,
  onSelectMovie,
  favorites,
  onToggleFavorite,
}) => {
  // Don't render if there's nothing to show and not loading
  if (!loading && recommendations.length === 0 && !basedOn) return null;

  return (
    <section className="w-full" id="recommendations-section">
      {/* Section header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-1 h-8 rounded-full bg-gradient-to-b from-accent-tertiary to-accent-secondary" />
        <div>
          <h2 className="font-heading text-xl md:text-2xl font-bold text-text-primary">
            Recommended For You
          </h2>
          {basedOn && (
            <p className="text-sm text-text-muted mt-0.5">
              Based on{' '}
              <span className="text-accent-primary font-medium">
                {typeof basedOn === 'string' ? basedOn : basedOn.title}
              </span>
            </p>
          )}
        </div>
      </div>

      {/* Loading skeleton grid */}
      {loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="animate-fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
              <div className="aspect-[2/3] skeleton rounded-xl" />
              <div className="mt-3 space-y-2">
                <div className="h-3 skeleton rounded-md w-3/4" />
                <div className="h-3 skeleton rounded-md w-1/2" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Recommendations grid */}
      {!loading && recommendations.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-5">
          {recommendations.map((movie, index) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onSelect={onSelectMovie}
              isFavorite={favorites.has(movie.id)}
              onToggleFavorite={onToggleFavorite}
              index={index}
            />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!loading && recommendations.length === 0 && basedOn && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-16 h-16 rounded-full bg-bg-input flex items-center justify-center mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-text-muted"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <p className="text-text-muted text-sm">No recommendations found. Try a different movie!</p>
        </div>
      )}
    </section>
  );
};

export default Recommendations;
