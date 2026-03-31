import { useSelector, useDispatch } from "react-redux";
import { removeFavorite } from "../features/favorites/favoritesSlice";

const Favorites = () => {
  const favorites = useSelector((state) => state.favorites.items);
  const dispatch = useDispatch();

  if (!favorites.length) {
    return (
      <div style={{ marginTop: "40px" }}>
        <h2 className="section-title">⭐ Favorites</h2>
        <p>No favorites added yet.</p>
      </div>
    );
  }

  return (
    <div style={{ marginTop: "40px" }}>
      <h2 className="section-title">⭐ Favorites</h2>

      <div className="movie-grid favorites-grid"></div>
      {favorites.map((movie) => (
        <div key={movie.imdbID} className="movie-card">
          <div className="favorite-badge">⭐</div>

          <img src={movie.Poster} alt={movie.Title} />
          <div className="movie-info">
            <h4>{movie.Title}</h4>
            <button
              className="btn"
              onClick={() => dispatch(removeFavorite(movie.imdbID))}
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Favorites;
