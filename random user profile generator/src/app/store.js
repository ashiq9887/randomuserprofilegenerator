import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "../features/usersSlice";
import savedReducer from "../features/savedSlice";

// The store has 2 parts:
// 1. users -> all the generated users (shown on Home page)
// 2. saved -> the users we saved (shown on Saved page)
export const store = configureStore({
  reducer: {
    users: usersReducer,
    saved: savedReducer,
  },
});
