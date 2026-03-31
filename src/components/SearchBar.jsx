import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchMovies } from "../features/movies/movieThunk";

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();

  useEffect(() => {
    // wait 1000ms
    const timer = setTimeout(() => {
      if (query.trim()) {
        dispatch(fetchMovies(query));
      }
    }, 1000);

    // cleanup previous timer
    return () => clearTimeout(timer);
  }, [query, dispatch]);

  return (
    <input
      className="search-input"
      type="text"
      placeholder="Search movies..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  );
};

export default SearchBar;
