import { useState } from "react";
import "./SearchPage.css";

function SearchPage({ onClose }) {
  const [query, setQuery] = useState("");

  return (
    <div className="search-page">
      <div className="search-top">
        <button className="search-icon-btn" onClick={onClose} aria-label="Back">
          ←
        </button>

        <div className="search-box">
          <span className="search-lens">🔍</span>
          <input
            autoFocus
            type="text"
            placeholder="Search teams, players, matches..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              className="search-clear"
              onClick={() => setQuery("")}
              aria-label="Clear"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      <div className="search-body">
        {query === "" ? (
          <p className="search-hint">Type to search</p>
        ) : (
          <p className="search-hint">Searching for "{query}"...</p>
        )}
      </div>
    </div>
  );
}

export default SearchPage;