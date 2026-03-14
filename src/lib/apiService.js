import { apiFetch } from "./api";
import { mockBooks, mockUsers, ADMIN_CREDENTIALS } from "./mockData";

// Flag to use mock data (set to false when backend is ready)
const USE_MOCK_DATA = true;

// Re-export mutable references
let localMockBooks = [...mockBooks];
let localMockUsers = [...mockUsers];

export const bookService = {
  getAllBooks: async () => {
    if (USE_MOCK_DATA) {
      return Promise.resolve([...localMockBooks]);
    }
    return apiFetch("/api/books");
  },

  getBookById: async (id) => {
    if (USE_MOCK_DATA) {
      return Promise.resolve(localMockBooks.find((b) => b.id === id));
    }
    return apiFetch(`/api/books/${id}`);
  },

  getBookStatus: async (id) => {
    if (USE_MOCK_DATA) {
      const book = localMockBooks.find((b) => b.id === id);
      return Promise.resolve({ isBorrowed: book?.isBorrowed || false });
    }
    return apiFetch(`/api/books/${id}/status`);
  },

  borrowBook: async (id) => {
    if (USE_MOCK_DATA) {
      return Promise.resolve({ message: "Book borrowed successfully" });
    }
    return apiFetch(`/api/books/${id}/borrow`, { method: "POST" });
  },

  returnBook: async (bookId, userId) => {
    if (USE_MOCK_DATA) {
      const userIndex = localMockUsers.findIndex((u) => u.id === userId);
      const bookIndex = localMockBooks.findIndex((b) => b.id === bookId);

      if (userIndex !== -1 && bookIndex !== -1) {
        // Update user's borrowed books
        localMockUsers[userIndex] = {
          ...localMockUsers[userIndex],
          borrowedBooks: localMockUsers[userIndex].borrowedBooks.filter(
            (id) => id !== bookId,
          ),
          overdueBooks: localMockUsers[userIndex].overdueBooks.filter(
            (id) => id !== bookId,
          ),
        };

        // Update book status - create new object
        localMockBooks[bookIndex] = {
          ...localMockBooks[bookIndex],
          isBorrowed: false,
          borrowedBy: null,
          dueDate: null,
        };
      }

      return Promise.resolve({ message: "Book returned successfully" });
    }
    return apiFetch(`/api/books/${bookId}/return`, {
      method: "POST",
      body: JSON.stringify({ userId }),
    });
  },

  getCategories: async () => {
    if (USE_MOCK_DATA) {
      return Promise.resolve([
        ...new Set(localMockBooks.map((b) => b.category)),
      ]);
    }
    return apiFetch("/api/books/categories");
  },

  getAuthors: async () => {
    if (USE_MOCK_DATA) {
      return Promise.resolve([...new Set(localMockBooks.map((b) => b.author))]);
    }
    return apiFetch("/api/books/authors");
  },

  addBook: async (bookData) => {
    if (USE_MOCK_DATA) {
      // Create new book with unique ID
      const newBook = {
        id: String(Date.now()), // Use timestamp for unique ID
        title: bookData.title,
        author: bookData.author,
        category: bookData.category,
        isbn: bookData.isbn || "",
        isBorrowed: false,
        borrowedBy: null,
      };

      // Add to local mock books array
      localMockBooks.push(newBook);

      return Promise.resolve(newBook);
    }
    return apiFetch("/api/books", {
      method: "POST",
      body: JSON.stringify(bookData),
    });
  },
};

export const userService = {
  getAllUsers: async () => {
    if (USE_MOCK_DATA) {
      return Promise.resolve([...localMockUsers]);
    }
    return apiFetch("/api/users");
  },

  getUserBorrowedBooks: async (userId) => {
    if (USE_MOCK_DATA) {
      const user = localMockUsers.find((u) => u.id === userId);
      console.log("User found:", user);
      console.log("User borrowed book IDs:", user?.borrowedBooks);
      const borrowedBooks = localMockBooks.filter((b) =>
        user?.borrowedBooks.includes(b.id),
      );
      console.log("Filtered borrowed books:", borrowedBooks);
      return Promise.resolve(borrowedBooks);
    }
    return apiFetch(`/api/users/${userId}/borrowed`);
  },

  getUserFine: async (userId) => {
    if (USE_MOCK_DATA) {
      const user = localMockUsers.find((u) => u.id === userId);
      return Promise.resolve({
        fineAmount: user?.fineAmount || 0,
        overdueBooks: user?.overdueBooks || [],
      });
    }
    return apiFetch(`/api/users/${userId}/fine`);
  },

  payFine: async (userId, amount, bookId = null) => {
    if (USE_MOCK_DATA) {
      const userIndex = localMockUsers.findIndex((u) => u.id === userId);
      if (userIndex !== -1) {
        const currentUser = localMockUsers[userIndex];
        const newFineAmount = Math.max(0, currentUser.fineAmount - amount);

        // Create new user object with updated values
        let newOverdueBooks = [...currentUser.overdueBooks];

        // If paying fine for a specific book, remove from overdue books
        if (bookId && newOverdueBooks.includes(bookId)) {
          newOverdueBooks = newOverdueBooks.filter((id) => id !== bookId);
        }

        localMockUsers[userIndex] = {
          ...currentUser,
          fineAmount: newFineAmount,
          overdueBooks: newOverdueBooks,
        };

        return Promise.resolve({
          message: "Fine payment successful",
          remainingFine: newFineAmount,
        });
      }
      return Promise.resolve({
        message: "Fine payment successful",
        remainingFine: 0,
      });
    }
    return apiFetch(`/api/users/${userId}/fine/pay`, {
      method: "POST",
      body: JSON.stringify({ amount, bookId }),
    });
  },

  acceptReturn: async (userId, bookId) => {
    if (USE_MOCK_DATA) {
      const userIndex = localMockUsers.findIndex((u) => u.id === userId);
      const bookIndex = localMockBooks.findIndex((b) => b.id === bookId);

      if (userIndex !== -1 && bookIndex !== -1) {
        // Update user's borrowed books - create new object
        localMockUsers[userIndex] = {
          ...localMockUsers[userIndex],
          borrowedBooks: localMockUsers[userIndex].borrowedBooks.filter(
            (id) => id !== bookId,
          ),
        };

        // Update book status - create new object
        localMockBooks[bookIndex] = {
          ...localMockBooks[bookIndex],
          isBorrowed: false,
          borrowedBy: null,
          dueDate: null,
        };
      }

      return Promise.resolve({ message: "Return accepted successfully" });
    }
    return apiFetch(`/api/users/${userId}/return/${bookId}`, {
      method: "POST",
    });
  },

  acceptFinePayment: async (userId) => {
    if (USE_MOCK_DATA) {
      const userIndex = localMockUsers.findIndex((u) => u.id === userId);
      if (userIndex !== -1) {
        localMockUsers[userIndex] = {
          ...localMockUsers[userIndex],
          fineAmount: 0,
        };
      }
      return Promise.resolve({ message: "Fine payment accepted" });
    }
    return apiFetch(`/api/users/${userId}/fine/accept`, {
      method: "POST",
    });
  },
};

export const authService = {
  login: async (credentials) => {
    if (USE_MOCK_DATA) {
      // Mock login - check if admin credentials
      if (credentials.role === "admin") {
        // Validate admin credentials (hardcoded)
        if (
          credentials.username === ADMIN_CREDENTIALS.username &&
          credentials.password === ADMIN_CREDENTIALS.password
        ) {
          return Promise.resolve({
            token: "mock-admin-token-123",
            user: {
              id: "admin1",
              username: ADMIN_CREDENTIALS.username,
              role: "admin",
            },
          });
        } else {
          throw new Error(
            "Invalid admin credentials. Please check username and password.",
          );
        }
      }
      // For students, accept any credentials
      return Promise.resolve({
        token: "mock-token-123",
        user: {
          id: "user1",
          username: credentials.username,
          role: credentials.role || "student",
        },
      });
    }
    return apiFetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    });
  },

  register: async (data) => {
    if (USE_MOCK_DATA) {
      // Admin cannot register - only login
      if (data.role === "admin") {
        throw new Error(
          "Admin registration is not allowed. Please contact system administrator.",
        );
      }
      return Promise.resolve({ message: "Registration successful" });
    }
    return apiFetch("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },
};
