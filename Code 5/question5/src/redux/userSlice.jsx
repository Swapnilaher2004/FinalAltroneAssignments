import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    user: null,
    status: "guest"
  },
  reducers: {
    login(state, action) {
      state.user = { name: action.payload };
      state.status = "authenticated";
    },
    logout(state) {
      state.user = null;
      state.status = "guest";
    }
  }
});

export const { login, logout } = userSlice.actions;
export default userSlice.reducer;
