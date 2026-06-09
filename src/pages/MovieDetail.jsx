import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function getMovie() {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=1d49db04&i=${id}`
      );

      const data = await response.json();

      console.log(data);

      setMovie(data);
    }

    getMovie();
  }, [id]);

  if (!movie) {
    return <h1>Loading...</h1>;
  }

  return (
    <div
      style={{
        display: "flex",
        gap: "30px",
        padding: "40px",
        color: "white",
      }}
    >
      <img
        src={movie.Poster}
        alt={movie.Title}
        style={{
          width: "300px",
          borderRadius: "10px",
        }}
      />

      <div>
        <h1>{movie.Title}</h1>

        <p><strong>Year:</strong> {movie.Year}</p>
        <p><strong>Genre:</strong> {movie.Genre}</p>
        <p><strong>Director:</strong> {movie.Director}</p>
        <p><strong>Actors:</strong> {movie.Actors}</p>
        <p><strong>IMDb Rating:</strong> ⭐ {movie.imdbRating}</p>
        <p><strong>Plot:</strong> {movie.Plot}</p>
      </div>
    </div>
  );
}

export default MovieDetail;