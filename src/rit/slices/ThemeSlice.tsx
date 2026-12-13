import { createSlice, PayloadAction } from "@reduxjs/toolkit";
export type ThemeMode = "dark" | "light";
interface ThemeState {
  theme: ThemeMode;
}
const initialState: ThemeState = {
  theme: "dark",
};
const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === "dark" ? "light" : "dark";
    },
    setTheme: (state, action: PayloadAction<ThemeMode>) => {
      state.theme = action.payload;
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
