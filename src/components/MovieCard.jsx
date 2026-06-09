import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <Link
      to={`/movie/${movie.imdbID}`}
      style={{
        textDecoration: "none",
        color: "inherit",
      }}
    >
      <div className="movie-card">
        <img src={movie.Poster} alt={movie.Title} />

        <div className="movie-info">
          <h3>{movie.Title}</h3>
          <p>{movie.Year}</p>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;