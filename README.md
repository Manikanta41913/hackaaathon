# Library Management System - Frontend

## HCL Hackathon Project

A comprehensive Library Management System built with modern web technologies for managing books, users, and library operations.

**⏰ Time Remaining: 3.5 hours | Status: Frontend Complete ✅**

---

## ⚡ Quick Reference (For New Session)

**What's Built:**

- Complete Library Management System frontend
- Student dashboard: Browse, search, filter books
- **Due date tracking with color-coded warnings** ✅ NEW!
- **Fine payment system for students** ✅ NEW!
- Admin dashboard: Manage books, students, fines
- Role selection page
- Book detail page with status reload
- Redux state management
- Mock data (10 books, 3 users) - works without backend

**To Start:**

```bash
cd hcl_hackathon_frontend_final-master
bun install
bun run dev
```

**To Connect Backend (When Ready):**

1. Set API URL in `.env.local`: `NEXT_PUBLIC_API_URL=http://your-backend-url`
2. Open `src/lib/apiService.js` and change line 4: `const USE_MOCK_DATA = false;`
3. Restart dev server: `bun run dev`

📖 **See `BACKEND_INTEGRATION_COMPLETE.md` for detailed integration guide**
📋 **See `BACKEND_API_REFERENCE.md` for API endpoints reference**

**Key Files:**

- `src/lib/apiService.js` - API calls (toggle mock data here)
- `src/lib/mockData.js` - Mock data (8 books, 4 users)
- `src/store/slices/booksSlice.js` - Books state & filtering
- `src/app/student/page.jsx` - Student dashboard
- `src/app/admin/page.jsx` - Admin dashboard
- `BACKEND_INTEGRATION.md` - Complete API contract

---

## 🚀 Tech Stack

- **Framework**: Next.js 16 (React 19)
- **Language**: JavaScript (JSX)
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Package Manager**: Bun
- **Icons**: Lucide React
- **Development Mode**: Mock Data Enabled (Backend Integration Ready)

---

## 📁 Project Structure

```
src/
├── app/
│   ├── (auth)/              # Authentication routes
│   │   ├── login/           # Login page
│   │   │   └── page.jsx     # Login form with role-based routing
│   │   ├── register/        # Register page
│   │   │   └── page.jsx     # Registration form
│   │   └── layout.jsx       # Auth layout wrapper
│   ├── admin/               # Admin dashboard
│   │   └── page.jsx         # Admin user management page
│   ├── student/             # Student dashboard
│   │   ├── page.jsx         # Student books listing with filters
│   │   └── books/[id]/      # Book detail page
│   │       └── page.jsx     # Dynamic book detail with reload
│   ├── role-select/         # Role selection page
│   │   └── page.jsx         # Student/Admin selection
│   ├── layout.tsx           # Root layout with providers
│   ├── providers.jsx        # Redux provider wrapper
│   └── page.jsx             # Home page (redirects to role-select)
├── components/
│   ├── ui/                  # shadcn/ui components (button, card, input, label)
│   ├── BookCard.jsx         # Book card with smart status (You/Others/Available)
│   ├── Header.jsx           # App header with logo, username, signout
│   └── SearchFilters.jsx    # Search bar + Author/Category filters
├── store/
│   ├── slices/
│   │   ├── authSlice.js     # Authentication state
│   │   ├── booksSlice.js    # Books state & filtering logic
│   │   └── usersSlice.js    # Users state
│   ├── hooks.js             # Redux hooks (useAppDispatch, useAppSelector)
│   └── index.js             # Store configuration
├── lib/
│   ├── api.ts               # Base API fetch utility with JWT
│   ├── apiService.js        # API service layer (with mock data toggle)
│   ├── mockData.js          # Mock data (10 books, 4 users)
│   └── utils.ts             # Utility functions
├── context/
│   └── auth-context.tsx     # Auth context provider
└── types/
    └── auth.ts              # Auth type definitions
```

---

## 🎯 Features

### Authentication System

- **Role Selection**: Choose between Student and Admin roles
- **Login Page**: Username/password authentication with role-based routing
- **Register Page**: New user registration with validation
- **Session Management**: JWT token storage in localStorage
- **Protected Routes**: Automatic redirection based on authentication

### Student Features

- **Browse Books**: View all available books in the library (10 mock books)
- **Smart Status Display**:
  - "Borrowed by You" (orange) - Books you borrowed
  - "Borrowed by Others" (red) - Books borrowed by other users
  - "Available" (green) - Books available to borrow
- **Due Date Tracking** ✅ NEW!:
  - Color-coded countdown (red/orange/gray)
  - Shows "X days left" or "Overdue by X days!"
  - Prominent display on book cards and detail page
- **Fine Payment** ✅ NEW!:
  - Red alert banner when fines exist
  - Payment modal with validation
  - Pay partial or full amounts
  - Real-time balance updates
- **Search & Filter**:
  - Real-time search by book title
  - Filter by author (dropdown)
  - Filter by category (dropdown)
- **Book Details**:
  - View detailed information about each book
  - See current borrow status
  - Reload status button to fetch fresh data from backend
  - Shows who borrowed the book
- **My Borrowed Books**: View only books borrowed by current user
- **Personalized Header**: Shows logged-in username

### Admin Features

- **Books Management**:
  - View all books in table
  - Search books
  - Add new books (with ISBN)
- **User Management**: View all registered users
- **User Details**:
  - See borrowed books count per user
  - View fine amounts
  - **See overdue books** ✅ NEW!
  - **See due dates** ✅ NEW!
  - User email and role information
  - Accept book returns
  - Accept fine payments
- **Dashboard**: Comprehensive overview of library operations
- **Personalized Header**: Shows admin username

### Common Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Real-time Updates**: Dynamic data fetching from backend (or mock data)
- **Clean UI**: Modern, intuitive interface with Tailwind CSS
- **Redux State Management**: Centralized state for books, users, and auth
- **Mock Data Mode**: Works immediately without backend for testing

---

## 🔌 API Endpoints

The frontend expects the following backend API endpoints:

### Books API

```
GET    /api/books                    # Get all books
GET    /api/books/:id                # Get book by ID
GET    /api/books/:id/status         # Get book status
POST   /api/books/:id/borrow         # Borrow a book
POST   /api/books/:id/return         # Return a book
GET    /api/books/categories         # Get all categories
GET    /api/books/authors            # Get all authors
```

### Users API

```
GET    /api/users                    # Get all users (admin)
GET    /api/users/:id/borrowed       # Get user's borrowed books
GET    /api/users/:id/fine           # Get user's fine amount
POST   /api/users/:id/fine/pay       # Pay fine (NEW!)
POST   /api/users/:id/return/:bookId # Accept return (admin)
POST   /api/users/:id/fine/accept    # Accept fine (admin)
```

### Auth API

```
POST   /api/auth/login               # User login
POST   /api/auth/register            # User registration
```

---

## 🛠️ Installation & Setup

### Prerequisites

- Node.js 18+ or Bun installed
- Backend API (optional - mock data works without it!)

### Quick Start (Works Immediately!)

```bash
cd hcl_hackathon_frontend_final-master
bun install
bun run dev
```

**The app will start at `http://localhost:3000` with mock data!**

### Step 1: Install Dependencies

Using Bun (recommended):

```bash
bun install
```

Using npm:

```bash
npm install
```

### Step 2: Run Development Server

```bash
bun run dev
```

**✅ App is now running with mock data - no backend needed for testing!**

### Step 3: Connect to Backend (When Ready)

1. **Update API URL** - Create `.env.local`:

   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000
   ```

2. **Disable Mock Data** - Open `src/lib/apiService.js` and change line 4:

   ```javascript
   const USE_MOCK_DATA = false; // Change from true to false
   ```

3. **Restart the dev server**

That's it! The app will now fetch from your backend.

---

## 📊 Mock Data Reference

### 10 Sample Books:

1. The Great Gatsby (Fiction) - Available
2. To Kill a Mockingbird (Fiction) - Borrowed by user1, Due: Dec 25
3. 1984 (Science Fiction) - Available
4. Pride and Prejudice (Romance) - Available
5. The Catcher in the Rye (Fiction) - Borrowed by user1, Due: Dec 20
6. Harry Potter (Fantasy) - Available
7. The Hobbit (Fantasy) - Available
8. Brave New World (Science Fiction) - Borrowed by user1, Due: Dec 18 (OVERDUE!)
9. The Lord of the Rings (Fantasy) - Borrowed by user2, Due: Dec 22
10. Animal Farm (Fiction) - Available

### 3 Sample Users:

- **user1** / john_doe (student, 3 borrowed books, $15.50 fine, 1 overdue book)
- **user2** / jane_smith (student, 1 borrowed book, $2.00 fine)
- **user3** / bob_wilson (student, no books, no fine)

### Login Testing (Mock Mode):

- Any username/password combination will work
- Example: username: `john`, password: `test123`
- After login, you'll be logged in as user1 (john_doe)
- User1 has 3 borrowed books that will show in "My Borrowed Books"

---

## 🚀 Build for Production

### Build the application:

```bash
bun run build
# or
npm run build
```

### Start production server:

```bash
bun run start
# or
npm run start
```

---

## 📱 Application Flow

1. **Landing Page (/)** → Auto-redirects to Role Selection
2. **Role Selection (/role-select)** → Choose Student or Admin
3. **Login Page (/login?role=student or /login?role=admin)** → Enter credentials
   - Any username/password works in mock mode
   - Stores token, userId, username in localStorage
4. **Student Dashboard (/student)**:
   - View all books with smart status indicators
   - Search by title (real-time)
   - Filter by author or category
   - Click "My Borrowed Books" to see only your books
   - Click any book → Book Detail Page
5. **Book Detail Page (/student/books/[id])**:
   - View book information
   - See status: "Borrowed by You", "Borrowed by Others", or "Available"
   - Click "Reload Status" to fetch fresh data
   - Shows who borrowed the book
6. **Admin Dashboard (/admin)**:
   - View all users
   - See user details, borrowed books count, fines
7. **Register Page (/register?role=student or /register?role=admin)**:
   - Create new account
   - Validates password match
   - Redirects to login after success

---

## 🎨 Key Components

### Redux Store Structure

```javascript
{
  auth: {
    user: { id, username, role },
    token: string
  },
  books: {
    books: [],              // All books from API/mock
    filteredBooks: [],      // Books after search/filter
    selectedBook: null,     // Currently viewed book
    authors: [],            // Unique authors for filter
    categories: [],         // Unique categories for filter
    filters: {
      author: '',           // Selected author filter
      category: '',         // Selected category filter
      search: ''            // Search query
    }
  },
  users: {
    users: []               // All users (admin view)
  }
}
```

### Book Object

```javascript
{
  id: "string",
  title: "string",
  author: "string",
  category: "string",
  isBorrowed: boolean,
  borrowedBy: "string (optional)"
}
```

### User Object

```javascript
{
  id: "string",
  username: "string",
  email: "string",
  role: "student" | "admin",
  borrowedBooks: ["book_id1", "book_id2"],
  fineAmount: number
}
```

### Mock Data Available

**8 Sample Books:**

- The Great Gatsby (Fiction)
- To Kill a Mockingbird (Fiction) - Borrowed
- 1984 (Science Fiction)
- Pride and Prejudice (Romance)
- The Catcher in the Rye (Fiction) - Borrowed
- Harry Potter (Fantasy)
- The Hobbit (Fantasy)
- Brave New World (Science Fiction) - Borrowed

**4 Sample Users:**

- john_doe (student, 2 borrowed books, $5.50 fine)
- jane_smith (student, 1 borrowed book)
- bob_wilson (student, no books)
- admin (admin role)

---

## 🔧 Configuration Files

- `next.config.ts` - Next.js configuration
- `tailwind.config.js` - Tailwind CSS configuration
- `tsconfig.json` - TypeScript configuration
- `components.json` - shadcn/ui configuration

---

## 📝 Development Notes

### State Management

- Redux Toolkit for global state
- Automatic filter updates on search/filter changes
- Optimistic UI updates

### API Integration

- Centralized API service layer
- JWT token authentication
- Error handling with ApiError class

### Styling

- Tailwind CSS utility classes
- shadcn/ui component library
- Responsive design patterns

---

## 🐛 Troubleshooting

### Common Issues

**1. App Not Loading**

- Make sure you ran `bun install` first
- Check if port 3000 is available
- Try clearing cache: `rm -rf .next` then `bun run dev`

**2. Mock Data Not Showing**

- Verify `USE_MOCK_DATA = true` in `src/lib/apiService.js`
- Check browser console for errors
- Refresh the page

**3. Backend Connection Failed (After Integration)**

- Check if backend is running
- Verify `NEXT_PUBLIC_API_URL` in `.env.local`
- Check CORS settings on backend
- Ensure `USE_MOCK_DATA = false` in `src/lib/apiService.js`

**4. Redux State Not Updating**

- Ensure providers are properly wrapped in `layout.tsx`
- Check Redux DevTools for state changes
- Verify actions are being dispatched

**5. Filters Not Working**

- Check Redux DevTools to see if filters state is updating
- Verify `setFilters` action is being called
- Check browser console for errors

**6. React Warning about setState in useEffect**

- Fixed by using lazy initialization in auth-context
- If you see this, make sure you have the latest code
- The auth context uses lazy state initialization to avoid cascading renders

---

## 📦 Dependencies

### Core Dependencies

- `next`: ^16.1.6
- `react`: ^19.2.3
- `@reduxjs/toolkit`: ^2.2.1
- `react-redux`: ^9.1.0
- `tailwindcss`: ^4
- `lucide-react`: ^0.577.0

### UI Components

- `@base-ui/react`: ^1.3.0
- `shadcn`: ^4.0.6
- `class-variance-authority`: ^0.7.1

---

## 👥 Team Information

**Project**: Library Management System  
**Event**: HCL Hackathon  
**Duration**: 4.5 hours  
**Team**: Frontend + Backend Integration

---

## 📄 License

This project was created for the HCL Hackathon.

---

## 🎯 Presentation Points for HCL Team

1. **Modern Tech Stack**: Next.js 16, React 19, Redux Toolkit
2. **Complete Authentication**: Login/Register with role-based access control
3. **Smart Status System**: Shows if YOU borrowed or OTHERS borrowed (not just "borrowed")
4. **Rapid Development**: JavaScript for faster iteration during hackathon
5. **State Management**: Centralized Redux store with slices for books, users, auth
6. **Responsive Design**: Mobile-first approach with Tailwind CSS
7. **Component Architecture**: Reusable components (Header, BookCard, SearchFilters)
8. **API Integration**: Clean service layer with mock data toggle for independent development
9. **User Experience**:
   - Intuitive navigation flow (Role → Login → Dashboard)
   - Real-time search and filtering
   - Instant status updates with reload button
   - Personalized experience (shows username, your borrowed books)
10. **Dual Role System**: Separate dashboards for Students and Admins
11. **Backend Ready**: Easy integration - just flip one flag in apiService.js
12. **Mock Data**: 10 books, 4 users - works immediately without backend
13. **Production Ready**: Build optimization, error handling, clean code structure
14. **Session Management**: JWT token storage, protected routes
15. **Real-time Status**: Reload button fetches fresh data from backend

## ✅ What's Working Right Now

- ✅ Role selection (Student/Admin)
- ✅ Login page with username/password
- ✅ Register page with validation
- ✅ Session management (localStorage)
- ✅ Student dashboard with all books
- ✅ Smart status display (You/Others/Available)
- ✅ **Due date tracking with color-coded warnings** ✅ NEW!
- ✅ **Fine payment system** ✅ NEW!
- ✅ **Overdue book detection** ✅ NEW!
- ✅ Search by book title (real-time)
- ✅ Filter by author (dropdown)
- ✅ Filter by category (dropdown)
- ✅ Book detail page with enhanced status
- ✅ Reload status button (fetches fresh data)
- ✅ Shows who borrowed each book
- ✅ View borrowed books (only yours)
- ✅ Admin dashboard with books & students management
- ✅ Add new books (admin)
- ✅ User details (borrowed count, fines, overdue books)
- ✅ Accept returns (admin)
- ✅ Accept fines (admin)
- ✅ Header with username display
- ✅ Signout functionality
- ✅ Responsive design
- ✅ Mock data working (10 books, 3 users)
- ⏳ Ready for backend integration (2 steps to connect)

---

## 📞 Support

For questions or issues during the hackathon, please contact the team lead.

---

**Built with ❤️ for HCL Hackathon**
