import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import MovieCard from "./components/MovieCard";
import MovieDetail from "./pages/MovieDetail";
import "./App.css";

function App() {
  const [search, setSearch] = useState("batman");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_KEY = "1d49db04";

  useEffect(() => {
    setLoading(true);

    fetch(`https://www.omdbapi.com/?s=${search}&apikey=${API_KEY}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.Response === "False") {
          setError(data.Error);
          setMovies([]);
        } else {
          setMovies(data.Search);
          setError("");
        }

        setLoading(false);
      })
      .catch(() => {
        setError("Something went wrong");
        setLoading(false);
      });
  }, [search]);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="container">
            <h1>🎬 Movie Search App</h1>

            <input
              type="text"
              placeholder="Search Movie..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {loading && <h2 className="loading">Loading...</h2>}

            {error && <h2 className="error">{error}</h2>}

            <div className="movies">
              {movies.map((movie) => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                />
              ))}
            </div>
          </div>
        }
      />

      <Route path="/movie/:id" element={<MovieDetail />} />
    </Routes>
  );
}

export default App;