import { configureStore } from "@reduxjs/toolkit";
import booksReducer from "./slices/booksSlice";
import usersReducer from "./slices/usersSlice";
import authReducer from "./slices/authSlice";

export const store = configureStore({
  reducer: {
    books: booksReducer,
    users: usersReducer,
    auth: authReducer,
  },
});
