import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchMovies = createAsyncThunk(
  "movies/fetchMovies",
  async (query, { getState, rejectWithValue }) => {
    try {
      const state = getState().movies;

      // Return cached result
      if (state.cache[query]) {
        return state.cache[query];
      }

      const apiKey = import.meta.env.VITE_OMDB_API_KEY;

      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(query)}`,
      );

      if (!response.ok) {
        throw new Error("Network error");
      }

      const data = await response.json();

      if (data.Response === "False") {
        return rejectWithValue(data.Error);
      }

      return data.Search || [];
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
  {
    // Prevent duplicate requests
    condition: (query, { getState }) => {
      const { pendingRequests } = getState().movies;

      // if already loading same query → cancel new request
      if (pendingRequests[query]) {
        return false;
      }
    },
  },
);
