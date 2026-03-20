import { useState, useEffect, useRef } from 'react';

/**
 * SearchBar component with debounced input, animated focus states,
 * and a clear button. Provides a premium search experience.
 *
 * @param {Object} props
 * @param {string} props.searchQuery - Current search query value
 * @param {function} props.onSearch - Callback when search value changes (debounced)
 */
const SearchBar = ({ searchQuery, onSearch }) => {
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef(null);
  const debounceRef = useRef(null);

  // Sync local state when parent query changes (e.g., reset)
  useEffect(() => {
    setLocalQuery(searchQuery);
  }, [searchQuery]);

  // Debounce the search callback by 350ms
  const handleChange = (e) => {
    const value = e.target.value;
    setLocalQuery(value);

    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      onSearch(value);
    }, 350);
  };

  // Clear the search input
  const handleClear = () => {
    setLocalQuery('');
    onSearch('');
    inputRef.current?.focus();
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto group" id="search-bar">
      {/* Glow effect behind the input on focus */}
      <div
        className={`absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-tertiary opacity-0 blur-md transition-opacity duration-500 ${
          isFocused ? 'opacity-40' : 'group-hover:opacity-20'
        }`}
      />

      <div className="relative flex items-center">
        {/* Search icon */}
        <div className="absolute left-4 text-text-muted transition-colors duration-300 group-hover:text-text-secondary">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        {/* Input field */}
        <input
          ref={inputRef}
          id="search-input"
          type="text"
          value={localQuery}
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Search movies by title, genre, or cast..."
          className="w-full pl-12 pr-12 py-4 bg-bg-secondary border border-border-subtle rounded-2xl text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-primary/50 transition-all duration-300 text-sm md:text-base"
          autoComplete="off"
        />

        {/* Clear button — only visible when there's text */}
        {localQuery && (
          <button
            onClick={handleClear}
            className="absolute right-4 p-1 text-text-muted hover:text-accent-primary transition-colors duration-200 rounded-full hover:bg-bg-input"
            aria-label="Clear search"
            id="search-clear-btn"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
