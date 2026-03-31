import { useSelector } from "react-redux";
import MovieCard from "./MovieCard";
import MovieSkeleton from "./MovieSkeleton";

const MovieList = () => {
  const { movies, loading, error } = useSelector((state) => state.movies);

  // Loading state with skeleton
  if (loading) {
    return (
      <div className="movie-grid">
        {Array.from({ length: 8 }).map((_, index) => (
          <MovieSkeleton key={index} />
        ))}
      </div>
    );
  }

  // Error state
  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  // 📭 Empty state
  if (!movies?.length) {
    return <p>No movies found. Try searching something else.</p>;
  }

  // Success state
  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
};

export default MovieList;
