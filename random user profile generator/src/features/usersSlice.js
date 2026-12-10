import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// This function calls the API. createAsyncThunk handles
// the loading / success / error states for us.
export const fetchUser = createAsyncThunk("users/fetchUser", async () => {
  const response = await fetch("https://randomuser.me/api/");

  if (!response.ok) {
    throw new Error("Could not fetch user");
  }

  const data = await response.json();
  const u = data.results[0];

  // We only keep the things we need from the big API response
  return {
    id: u.login.uuid, // unique id, we use this to stop duplicates
    name: u.name.first + " " + u.name.last,
    email: u.email,
    gender: u.gender,
    country: u.location.country,
    picture: u.picture.large,
  };
});

const usersSlice = createSlice({
  name: "users",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {
    // removes all generated users
    clearUsers: (state) => {
      state.list = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false;
        state.list.push(action.payload); // append new card at the end
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearUsers } = usersSlice.actions;
export default usersSlice.reducer;
