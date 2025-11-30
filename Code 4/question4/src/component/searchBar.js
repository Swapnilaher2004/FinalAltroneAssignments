import React, { useState, useEffect, useRef } from "react";
import { searchApi } from "../api/Searchapi.js";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const debounceRef = useRef(null);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (!query.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }

    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      const data = await searchApi(query);
      setResults(data);
      setLoading(false);
    }, 500);
  }, [query]);

  return (
    <div style={styles.wrapper}>
      <input
        style={styles.input}
        placeholder="Search here…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {loading && <div style={styles.loading}>Searching...</div>}

      {!loading && results.length === 0 && query.trim() && (
        <div style={styles.empty}>No results found.</div>
      )}

      <div style={styles.results}>
        {results.map((item, i) => (
          <div key={i} style={styles.resultItem}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    marginTop: "20px"
  },
  input: {
    width: "100%",
    padding: "12px",
    fontSize: "1rem",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    outline: "none"
  },
  loading: {
    marginTop: "10px",
    fontSize: "0.95rem",
    color: "#4b5563",
  },
  empty: {
    marginTop: "10px",
    fontSize: "0.95rem",
    color: "#9ca3af",
  },
  results: {
    marginTop: "16px",
  },
  resultItem: {
    padding: "10px",
    marginBottom: "8px",
    background: "#eef2ff",
    borderRadius: "6px",
  }
};
