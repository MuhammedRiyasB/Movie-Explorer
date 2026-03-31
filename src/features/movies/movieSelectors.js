export const selectFilteredMovies = (state) => {
  let movies = state.movies.items;

  if (state.movies.sortBy === "A-Z") {
    movies = [...movies].sort((a, b) => a.Title.localeCompare(b.Title));
  }

  return movies;
};
