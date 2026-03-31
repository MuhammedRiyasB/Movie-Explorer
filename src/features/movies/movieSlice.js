import { createSlice } from "@reduxjs/toolkit";
import { fetchMovies } from "./movieThunk";

const initialState = {
  movies: [],
  loading: false,
  error: null,

  cache: {}, // { query: results }
  pendingRequests: {}, // { query: true }
};

const movieSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state, action) => {
        const query = action.meta.arg;

        state.loading = true;
        state.error = null;

        state.pendingRequests[query] = true;
      })

      .addCase(fetchMovies.fulfilled, (state, action) => {
        const query = action.meta.arg;

        state.loading = false;
        state.movies = action.payload;

        // cache result
        state.cache[query] = action.payload;

        delete state.pendingRequests[query];
      })

      .addCase(fetchMovies.rejected, (state, action) => {
        const query = action.meta.arg;

        state.loading = false;
        state.error = action.payload;

        delete state.pendingRequests[query];
      });
  },
});

export default movieSlice.reducer;
