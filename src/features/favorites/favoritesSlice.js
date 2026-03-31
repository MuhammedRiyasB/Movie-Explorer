import { createSlice } from "@reduxjs/toolkit";

//Load from localStorage
const loadFavorites = () => {
  try {
    const data = localStorage.getItem("favorites");
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error loading favorites from localStorage:", error);
    return [];
  }
};

const saveFavorites = (favorites) => {
  try {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  } catch (error) {
    console.error("Error saving favorites to localStorage:", error);
  }
};
const initialState = {
  items: loadFavorites(),
};

const favoriteSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    addFavorite(state, action) {
      const exists = state.items.some(
        (i) => i.imdbID === action.payload.imdbID,
      );

      if (!exists) {
        state.items.push(action.payload);
        saveFavorites(state.items); // Persist to localStorage
      }
    },
    removeFavorite(state, action) {
      state.items = state.items.filter((i) => i.imdbID !== action.payload);
      saveFavorites(state.items); // Persist to localStorage
    },
    syncFavorites(state, action) {
      state.items = action.payload;
      saveFavorites(state.items); // Persist to localStorage
    },
  },
});

export const { addFavorite, removeFavorite, syncFavorites } =
  favoriteSlice.actions;
export default favoriteSlice.reducer;
