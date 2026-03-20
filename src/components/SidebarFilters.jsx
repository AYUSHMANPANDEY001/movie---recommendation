/**
 * SidebarFilters — Custom filter column matching the provided design.
 */
const SidebarFilters = ({ activeGenre, setActiveGenre }) => {
  const genres = ['Sci-Fi', 'Drama', 'Action', 'Thriller', 'Mystery'];
  
  return (
    <aside className="w-64 flex-shrink-0 sticky top-24 self-start">
      <h2 className="text-lg font-bold text-white mb-6">Search Filters</h2>
      
      {/* Genre Section */}
      <div className="mb-8">
        <h3 className="text-xs font-bold text-[#6B728E] uppercase tracking-wider mb-4">Genre</h3>
        <div className="flex flex-wrap gap-2">
          {genres.map((g) => (
            <button
              key={g}
              onClick={() => setActiveGenre(g)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_10px_rgba(199,36,177,0.2)] active:scale-95 ${
                activeGenre === g 
                  ? 'bg-[#C724B1] text-white shadow-md shadow-[#C724B1]/40' 
                  : 'bg-[#1C1D26] text-[#9BA0B5] hover:bg-[#262836] hover:text-white'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Release Year Section */}
      <div className="mb-8">
        <h3 className="text-xs font-bold text-[#6B728E] uppercase tracking-wider mb-4">Release Year</h3>
        <div className="space-y-3">
          {['2010 - 2020', '2021 - Present', '2000 - 2009'].map((yr, i) => (
            <label key={yr} className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-5 h-5 rounded-[4px] border ${
                  i === 0 ? 'bg-[#C724B1] border-[#C724B1]' : 'border-[#262836] bg-[#16171E] group-hover:border-[#C724B1]/50'
                } flex items-center justify-center transition-colors`}
              >
                {i === 0 && <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
              </div>
              <span className={`text-sm font-medium ${i === 0 ? 'text-white' : 'text-[#9BA0B5] group-hover:text-white transition-colors'}`}>
                {yr}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Rating Section */}
      <div className="mb-8">
        <h3 className="text-xs font-bold text-[#6B728E] uppercase tracking-wider mb-4">Rating</h3>
        <div className="flex items-center gap-2">
          {/* Static stars for UI matching */}
          {[1,2,3,4].map(star => (
            <span key={star} className="text-[#C724B1] text-lg">★</span>
          ))}
          <span className="text-[#6B728E] text-lg">★</span>
          <span className="text-[#9BA0B5] text-sm ml-2 font-medium">8.0+</span>
        </div>
      </div>

      {/* Streaming Section */}
      <div className="mb-8">
        <h3 className="text-xs font-bold text-[#6B728E] uppercase tracking-wider mb-4">Streaming Service</h3>
        <div className="grid grid-cols-2 gap-3">
          {[
            { id: 'NET', color: 'bg-white', labelColor: 'text-black' },
            { id: 'PRM', color: 'bg-blue-500', labelColor: 'text-white' },
            { id: 'HBO', color: 'bg-purple-900', labelColor: 'text-white border-b-2 border-red-500' },
            { id: 'DIS+', color: 'bg-blue-800', labelColor: 'text-white' }
          ].map(service => (
            <button key={service.id} className="h-12 rounded-xl bg-[#1C1D26] hover:bg-[#262836] border border-[#262836] hover:border-[#C724B1]/50 hover:shadow-[0_0_12px_rgba(199,36,177,0.3)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center active:scale-95 group">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-[10px] ${service.color} ${service.labelColor} shadow-inner group-hover:scale-110 transition-transform duration-300`}>
                {service.id}
              </div>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default SidebarFilters;
