/**
 * GenreFilter — Horizontally scrollable pill-style genre filter buttons.
 * Supports both click filtering and keyboard navigation.
 *
 * @param {Object} props
 * @param {Array<string>} props.genres - List of genre names including 'All'
 * @param {string} props.activeGenre - Currently active genre
 * @param {function} props.onGenreChange - Callback when a genre is selected
 */
const GenreFilter = ({ genres, activeGenre, onGenreChange }) => {
  return (
    <div className="w-full overflow-x-auto scrollbar-hide" id="genre-filter">
      <div className="flex items-center gap-2 pb-2 min-w-max">
        {genres.map((genre) => {
          const isActive = activeGenre === genre;

          return (
            <button
              key={genre}
              onClick={() => onGenreChange(genre)}
              className={`relative px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                isActive
                  ? 'bg-accent-primary text-white shadow-lg shadow-accent-primary/25 scale-105'
                  : 'bg-bg-input border border-border-subtle text-text-secondary hover:text-text-primary hover:border-border-hover hover:bg-bg-card'
              }`}
              id={`genre-btn-${genre.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {genre}
              {/* Active indicator dot */}
              {isActive && (
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-accent-tertiary animate-pulse" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default GenreFilter;
