"use client";
import { useState } from "react";

export default function Home() {
  const [anime, setAnime] = useState(null);
  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");

  // Fetch anime by ID
  const fetchAnime = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/anime/1");
      const data = await res.json();

      if (!res.ok) {
        setError("Failed to load anime");
        return;
      }

      setAnime(data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Server error");
    }
  };

  // Search anime by name
  const searchAnime = async () => {
    if (!search.trim()) {
      setError("Please enter a search term");
      setResults([]);
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:5000/api/anime/search?name=${search}`
      );

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "No results found");
        setResults([]);
        return;
      }

      setResults(data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Server error");
      setResults([]);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Anime App</h1>

      {/* Load single anime */}
      <button onClick={fetchAnime}>Load Anime</button>

      {anime && (
        <div style={{ marginTop: "20px" }}>
          <h2>{anime.title.romaji}</h2>
          <p dangerouslySetInnerHTML={{ __html: anime.description }} />
          <img src={anime.coverImage.large} width="200" />
        </div>
      )}

      <hr />

      {/* Search Section */}
      <h2>Search Anime</h2>
      <input
        type="text"
        placeholder="Enter anime name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginRight: "10px", padding: "5px" }}
      />
      <button onClick={searchAnime}>Search</button>

      {/* Error message */}
      {error && (
        <p style={{ color: "red", marginTop: "10px" }}>{error}</p>
      )}

      {/* Results */}
      <div style={{ marginTop: "20px" }}>
        {Array.isArray(results) &&
          results.map((item) => (
            <div key={item.id} style={{ marginBottom: "20px" }}>
              <h3>{item.title.romaji}</h3>
              <img src={item.coverImage.large} width="150" />
            </div>
          ))}
      </div>
    </div>
  );
}