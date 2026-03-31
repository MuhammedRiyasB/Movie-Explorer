import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import Favorites from "./components/Favorites";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { syncFavorites } from "./features/favorites/favoritesSlice";

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const handleStorageChange = () => {
      const data = localStorage.getItem("favorites");
      if (data) {
        dispatch(syncFavorites(JSON.parse(data)));
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => window.removeEventListener("storage", handleStorageChange);
  }, [dispatch]);

  return (
    <div className="container">
      <h1 className="title">Movie Explorer</h1>
      <SearchBar />
      <MovieList />
      <Favorites />
    </div>
  );
};

export default App;
