import { createSlice } from "@reduxjs/toolkit";

const getInitialAuthState = () => {
  try {
    const storedAuth = localStorage.getItem("auth");
    if (storedAuth) {
      return JSON.parse(storedAuth);
    }
  } catch (error) {
    console.error("Error reading auth data from localStorage:", error);
  }
  return {
    isLoggedin: false,
    user: null,
  };
};

const authSlice = createSlice({
  name: "auth",
  initialState: getInitialAuthState(),
  reducers: {
    setUser: (state, action) => {
      state.isLoggedin = true;
      state.user = action.payload;

      try {
        localStorage.setItem(
          "auth",
          JSON.stringify({
            isLoggedin: true,
            user: action.payload,
          })
        );
      } catch (error) {
        console.error("Error saving auth data to localStorage:", error);
      }
    },
    logout: (state) => {
      state.user = null;
      state.isLoggedin = false;

      try {
        localStorage.removeItem("auth");
      } catch (error) {
        console.error("Error removing auth data from localStorage:", error);
      }
    },
  },
});

export const { setUser, logout } = authSlice.actions;
export default authSlice.reducer;
