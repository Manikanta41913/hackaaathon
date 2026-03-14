'use client';

import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setBooks, setFilters } from '@/store/slices/booksSlice';
import { bookService, userService } from '@/lib/apiService';
import Header from '@/components/Header';
import SearchFilters from '@/components/SearchFilters';
import BookCard from '@/components/BookCard';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import FinePaymentModal from '@/components/student/FinePaymentModal';

export default function StudentDashboard() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { filteredBooks, filters, authors, categories } = useAppSelector((state) => state.books);
  const [showBorrowed, setShowBorrowed] = useState(false);
  const [borrowedBooks, setBorrowedBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState('Student');
  const [fineAmount, setFineAmount] = useState(0);
  const [showFineModal, setShowFineModal] = useState(false);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    // Get username from localStorage
    const storedUsername = localStorage.getItem('username');
    const storedUserId = localStorage.getItem('userId') || 'user1';
    if (storedUsername) {
      setUsername(storedUsername);
    }
    setUserId(storedUserId);
    loadBooks();
    loadUserFine(storedUserId);
  }, []);

  const loadBooks = async () => {
    try {
      const books = await bookService.getAllBooks();
      dispatch(setBooks(books));
    } catch (error) {
      console.error('Failed to load books:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadUserFine = async (userId) => {
    try {
      const fineData = await userService.getUserFine(userId);
      setFineAmount(fineData.fineAmount || 0);
    } catch (error) {
      console.error('Failed to load fine:', error);
    }
  };

  const loadBorrowedBooks = async () => {
    try {
      // Get userId from localStorage (set during login)
      const userId = localStorage.getItem('userId') || 'user1';
      const books = await userService.getUserBorrowedBooks(userId);
      setBorrowedBooks(books);
      setShowBorrowed(true);
    } catch (error) {
      console.error('Failed to load borrowed books:', error);
    }
  };

  const handlePayFine = async (amount) => {
    try {
      await userService.payFine(userId, amount);
      await loadUserFine(userId);
      setShowFineModal(false);
    } catch (error) {
      console.error('Failed to pay fine:', error);
      throw error;
    }
  };

  const handleSignOut = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    router.push('/role-select');
  };

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header username={username} onSignOut={handleSignOut} />
      
      <div className="mx-auto max-w-7xl p-6">
        {fineAmount > 0 && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-red-900">⚠️ Outstanding Fine</p>
                <p className="text-2xl font-bold text-red-600">
                  ${fineAmount.toFixed(2)}
                </p>
                <p className="text-xs text-red-700 mt-1">
                  You have overdue books. Please pay your fine to continue borrowing.
                </p>
              </div>
              <Button
                onClick={() => setShowFineModal(true)}
                className="bg-red-600 hover:bg-red-700"
              >
                Pay Fine
              </Button>
            </div>
          </div>
        )}

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Library Books</h2>
          <Button onClick={loadBorrowedBooks}>
            My Borrowed Books
          </Button>
        </div>

        {showBorrowed ? (
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xl font-semibold">My Borrowed Books</h3>
              <Button variant="outline" onClick={() => setShowBorrowed(false)}>
                Back to All Books
              </Button>
            </div>
            <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
              {borrowedBooks.length > 0 ? (
                borrowedBooks.map((book) => (
                  <BookCard key={book.id} book={book} />
                ))
              ) : (
                <p className="col-span-full text-center text-gray-500">No borrowed books</p>
              )}
            </div>
          </div>
        ) : (
          <>
            <SearchFilters
              search={filters.search}
              author={filters.author}
              category={filters.category}
              authors={authors}
              categories={categories}
              onSearchChange={(value) => dispatch(setFilters({ search: value }))}
              onAuthorChange={(value) => dispatch(setFilters({ author: value }))}
              onCategoryChange={(value) => dispatch(setFilters({ category: value }))}
            />

            <div className="mt-6 grid gap-4 md:grid-cols-3 lg:grid-cols-4">
              {filteredBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </>
        )}
      </div>

      <FinePaymentModal
        isOpen={showFineModal}
        onClose={() => setShowFineModal(false)}
        fineAmount={fineAmount}
        onPayment={handlePayFine}
      />
    </div>
  );
}
