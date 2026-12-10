import { createSlice } from "@reduxjs/toolkit";

const savedSlice = createSlice({
  name: "saved",
  initialState: {
    list: [],
  },
  reducers: {
    saveUser: (state, action) => {
      const newUser = action.payload;

      // check if this user is already saved
      const alreadySaved = state.list.some((user) => user.id === newUser.id);

      // only add if not saved before (no duplicates)
      if (!alreadySaved) {
        state.list.push(newUser);
      }
    },
    removeUser: (state, action) => {
      // action.payload is the id of the user to remove
      state.list = state.list.filter((user) => user.id !== action.payload);
    },
  },
});

export const { saveUser, removeUser } = savedSlice.actions;
export default savedSlice.reducer;
