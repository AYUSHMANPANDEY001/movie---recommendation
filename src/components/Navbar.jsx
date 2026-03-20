import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const location = useLocation();

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(query);
  };

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Browse', path: '/browse' },
    { label: 'Watchlist', path: '/watchlist' },
  ];

  const isHome = location.pathname === '/';

  return (
    <nav 
      className={`w-full left-0 right-0 z-50 px-8 flex justify-center transition-all duration-300 ${
        isHome 
          ? 'absolute top-0 bg-transparent py-6' 
          : 'sticky top-0 bg-[#0E0F15]/90 backdrop-blur-xl border-b border-[#262836] py-4 shadow-xl'
      }`}
    >
      <div className="max-w-[1600px] w-full flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-tight flex items-center gap-1 group">
          <span className="text-[#D26CE3] group-hover:brightness-125 transition-all">Cine</span>
          <span className="text-white group-hover:text-[#D26CE3] transition-all">Match</span>
        </Link>
        
        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.label}
                to={link.path}
                className={`text-sm tracking-wide font-medium transition-colors hover:text-white ${
                  isActive
                    ? 'text-white'
                    : 'text-[#6B728E]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Right Actions & Search */}
        <div className="flex items-center gap-6">
          
          {/* Only show search on browse and watchlist pages */}
          {location.pathname !== '/' && (
            <form onSubmit={handleSearch} className="relative hidden md:block">
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[#6B728E]"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search movies..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (onSearch) onSearch(e.target.value);
                }}
                className="bg-[#1C1D26] text-white text-sm rounded-full pl-12 pr-4 py-2.5 w-64 focus:outline-none focus:ring-1 focus:ring-[#C724B1] border border-[#262836] transition-all"
              />
            </form>
          )}

          <button className="text-[#6B728E] hover:text-white transition-all duration-300">
            {/* Bell Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path fillRule="evenodd" d="M5.25 9a6.75 6.75 0 0113.5 0v.75c0 2.123.8 4.057 2.118 5.52a.75.75 0 01-.297 1.206c-1.544.57-3.16.99-4.831 1.243a3.75 3.75 0 11-7.48 0 24.585 24.585 0 01-4.831-1.244.75.75 0 01-.298-1.205A8.217 8.217 0 005.25 9.75V9zm4.502 8.9a2.25 2.25 0 104.496 0 25.057 25.057 0 01-4.496 0z" clipRule="evenodd" />
            </svg>
          </button>
          
          <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-transparent hover:border-[#D26CE3] transition-all cursor-pointer">
            <img src="https://ui-avatars.com/api/?name=User&background=D26CE3&color=fff" alt="User Avatar" className="w-full h-full object-cover" />
          </div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
