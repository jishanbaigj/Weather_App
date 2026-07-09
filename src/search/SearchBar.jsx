import { useState } from "react";
import { Search } from "lucide-react";

function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");

  const handleSearch = () => {
    if (!city.trim()) return;

    onSearch(city);

    setCity("");
  };

  return (
    <div className="relative">
      <input
        type="text"
        placeholder="Search city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSearch();
        }}
        className="w-full rounded-full border border-white/20 bg-white/15 py-4 pl-12 pr-5 text-white placeholder:text-white/60 outline-none backdrop-blur-xl"
      />

      <Search className="absolute left-4 top-4 text-white" />
    </div>
  );
}

export default SearchBar;