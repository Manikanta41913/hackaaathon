import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  books: [],
  filteredBooks: [],
  selectedBook: null,
  authors: [],
  categories: [],
  filters: {
    author: "",
    category: "",
    search: "",
  },
};

const booksSlice = createSlice({
  name: "books",
  initialState,
  reducers: {
    setBooks: (state, action) => {
      state.books = action.payload;
      state.filteredBooks = action.payload;
      state.authors = [...new Set(action.payload.map((b) => b.author))];
      state.categories = [...new Set(action.payload.map((b) => b.category))];
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };

      let filtered = state.books;

      if (state.filters.search) {
        filtered = filtered.filter((b) =>
          b.title.toLowerCase().includes(state.filters.search.toLowerCase()),
        );
      }

      if (state.filters.author) {
        filtered = filtered.filter((b) => b.author === state.filters.author);
      }

      if (state.filters.category) {
        filtered = filtered.filter(
          (b) => b.category === state.filters.category,
        );
      }

      state.filteredBooks = filtered;
    },
    setSelectedBook: (state, action) => {
      state.selectedBook = action.payload;
    },
    updateBookStatus: (state, action) => {
      const book = state.books.find((b) => b.id === action.payload.id);
      if (book) {
        book.isBorrowed = action.payload.isBorrowed;
      }
      if (state.selectedBook?.id === action.payload.id) {
        state.selectedBook.isBorrowed = action.payload.isBorrowed;
      }
    },
  },
});

export const { setBooks, setFilters, setSelectedBook, updateBookStatus } =
  booksSlice.actions;
export default booksSlice.reducer;
