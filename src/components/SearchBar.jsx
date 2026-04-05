function SearchBar({ setSearch }) {
  return (
    <div className="relative w-full">

      {/* Icon */}
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
        🔍
      </span>

      {/* Input */}
      <input
        type="text"
        placeholder="Search for products, brands and more..."
        onChange={(e) => setSearch(e.target.value)}
        className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 
        text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 
        placeholder-gray-400 transition"
      />

    </div>
  );
}

export default SearchBar;