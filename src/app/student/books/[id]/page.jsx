'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { bookService, userService } from '@/lib/apiService';
import Header from '@/components/Header';
import SearchFilters from '@/components/SearchFilters';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { setFilters } from '@/store/slices/booksSlice';

export default function BookDetail() {
  const params = useParams();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { filters, authors, categories } = useAppSelector((state) => state.books);
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reloading, setReloading] = useState(false);
  const [username, setUsername] = useState('Student');
  const [currentUserId, setCurrentUserId] = useState(null);
  const [userFine, setUserFine] = useState(0);
  const [overdueBooks, setOverdueBooks] = useState([]);
  const [showFinePayment, setShowFinePayment] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentError, setPaymentError] = useState('');
  const [returning, setReturning] = useState(false);

  useEffect(() => {
    // Get username and userId from localStorage
    const storedUsername = localStorage.getItem('username');
    const userId = localStorage.getItem('userId');
    if (storedUsername) {
      setUsername(storedUsername);
    }
    if (userId) {
      setCurrentUserId(userId);
      loadUserFine(userId);
    }
    loadBook();
  }, [params.id]);

  const loadBook = async () => {
    try {
      const data = await bookService.getBookById(params.id);
      setBook(data);
    } catch (error) {
      console.error('Failed to load book:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadUserFine = async (userId) => {
    try {
      const fineData = await userService.getUserFine(userId);
      setUserFine(fineData.fineAmount || 0);
      setOverdueBooks(fineData.overdueBooks || []);
    } catch (error) {
      console.error('Failed to load fine:', error);
    }
  };

  const handleReloadStatus = async () => {
    setReloading(true);
    try {
      // Fetch fresh book data from backend
      const freshBookData = await bookService.getBookById(params.id);
      
      // Update the book with fresh data
      setBook(freshBookData);
      
      // Reload user fine
      if (currentUserId) {
        await loadUserFine(currentUserId);
      }
      
      console.log('Book status reloaded:', freshBookData);
    } catch (error) {
      console.error('Failed to reload status:', error);
    } finally {
      setReloading(false);
    }
  };

  const handleSignOut = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userId');
    localStorage.removeItem('username');
    router.push('/role-select');
  };

  const calculateBookFine = (dueDate) => {
    if (!dueDate) return 0;
    const due = new Date(dueDate);
    const today = new Date();
    const diffTime = today - due;
    const daysOverdue = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (daysOverdue <= 0) return 0;
    
    // $0.50 per day, max $10 per book
    const finePerDay = 0.5;
    const maxFine = 10.0;
    return Math.min(daysOverdue * finePerDay, maxFine);
  };

  const handlePayFine = async () => {
    const amount = parseFloat(paymentAmount);
    const bookFine = calculateBookFine(book.dueDate);

    if (isNaN(amount) || amount <= 0) {
      setPaymentError('Please enter a valid amount');
      return;
    }

    if (amount > bookFine) {
      setPaymentError(`Amount cannot exceed fine amount of $${bookFine.toFixed(2)}`);
      return;
    }

    try {
      // Pay the fine for this specific book
      await userService.payFine(currentUserId, amount, book.id);
      
      // Reload user fine data
      await loadUserFine(currentUserId);
      
      // Reload book data to get updated status
      await loadBook();
      
      setShowFinePayment(false);
      setPaymentAmount('');
      setPaymentError('');
      alert('Fine paid successfully! You can now return the book.');
    } catch (error) {
      console.error('Failed to pay fine:', error);
      setPaymentError('Failed to process payment');
    }
  };

  const handleReturnBook = async () => {
    if (!currentUserId || !book) return;

    // Check if book has unpaid fine
    if (hasUnpaidFine && bookFine > 0) {
      alert('Please pay the fine before returning this book.');
      setShowFinePayment(true);
      return;
    }

    setReturning(true);
    try {
      await bookService.returnBook(book.id, currentUserId);
      alert('Book returned successfully!');
      router.push('/student');
    } catch (error) {
      console.error('Failed to return book:', error);
      alert('Failed to return book. Please try again.');
    } finally {
      setReturning(false);
    }
  };

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center">Loading...</div>;
  }

  if (!book) {
    return <div className="flex min-h-screen items-center justify-center">Book not found</div>;
  }

  // Determine status display
  const isBorrowedByCurrentUser = book.isBorrowed && book.borrowedBy === currentUserId;
  const isBorrowedByOther = book.isBorrowed && book.borrowedBy !== currentUserId;

  let statusText = 'Available';
  let statusColor = 'bg-green-100 text-green-700';
  
  if (isBorrowedByCurrentUser) {
    statusText = 'Borrowed by You';
    statusColor = 'bg-orange-100 text-orange-700';
  } else if (isBorrowedByOther) {
    statusText = 'Borrowed by Others';
    statusColor = 'bg-red-100 text-red-700';
  }

  // Calculate days until due
  const getDaysUntilDue = (dueDate) => {
    if (!dueDate) return null;
    const due = new Date(dueDate);
    const today = new Date();
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysUntilDue = isBorrowedByCurrentUser && book.dueDate ? getDaysUntilDue(book.dueDate) : null;
  const isOverdue = daysUntilDue !== null && daysUntilDue < 0;
  
  // Check if this book is in the overdue list (has unpaid fine)
  const hasUnpaidFine = overdueBooks.includes(book.id);
  const bookFine = hasUnpaidFine ? calculateBookFine(book.dueDate) : 0;

  // Format due date
  const formatDueDate = (dueDate) => {
    if (!dueDate) return null;
    const date = new Date(dueDate);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short',
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header username={username} onSignOut={handleSignOut} />
      
      <div className="mx-auto max-w-7xl p-6">
        <Button variant="outline" onClick={() => router.back()} className="mb-6">
          ← Back to Books
        </Button>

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

        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-2xl">{book.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              <div>
                <p className="text-sm text-gray-600">Author</p>
                <p className="text-lg font-semibold">{book.author}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600">Category</p>
                <p className="text-lg font-semibold">{book.category}</p>
              </div>
              
              <div className="flex items-center gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-2">Status</p>
                  <span className={`inline-block rounded px-3 py-1 text-sm font-semibold ${statusColor}`}>
                    {statusText}
                  </span>
                </div>
                
                <Button 
                  variant="outline" 
                  onClick={handleReloadStatus}
                  disabled={reloading}
                  className="mt-6"
                >
                  {reloading ? 'Reloading...' : '🔄 Reload Status'}
                </Button>
              </div>

              {isBorrowedByCurrentUser && book.dueDate && (
                <div className={`mt-4 rounded-lg border p-4 ${
                  isOverdue 
                    ? 'border-red-200 bg-red-50' 
                    : 'border-orange-200 bg-orange-50'
                }`}>
                  <p className={`text-sm font-semibold mb-1 ${
                    isOverdue ? 'text-red-900' : 'text-orange-900'
                  }`}>Due Date</p>
                  <p className={`text-lg font-bold ${
                    daysUntilDue !== null && daysUntilDue < 3 
                      ? 'text-red-600' 
                      : daysUntilDue !== null && daysUntilDue < 7 
                      ? 'text-orange-600' 
                      : 'text-gray-900'
                  }`}>
                    {formatDueDate(book.dueDate)}
                  </p>
                  {daysUntilDue !== null && (
                    <p className={`text-sm mt-1 ${
                      daysUntilDue < 0 
                        ? 'text-red-600 font-semibold' 
                        : daysUntilDue < 3 
                        ? 'text-red-600' 
                        : daysUntilDue < 7 
                        ? 'text-orange-600' 
                        : 'text-gray-600'
                    }`}>
                      {daysUntilDue < 0 
                        ? `⚠️ Overdue by ${Math.abs(daysUntilDue)} day${Math.abs(daysUntilDue) !== 1 ? 's' : ''}!` 
                        : daysUntilDue === 0 
                        ? '⚠️ Due today!' 
                        : `${daysUntilDue} day${daysUntilDue !== 1 ? 's' : ''} remaining`
                      }
                    </p>
                  )}
                  
                  {hasUnpaidFine && bookFine > 0 && (
                    <div className="mt-3 pt-3 border-t border-red-200">
                      <p className="text-sm font-semibold text-red-900">Fine Amount</p>
                      <p className="text-2xl font-bold text-red-600">${bookFine.toFixed(2)}</p>
                      <p className="text-xs text-red-700 mt-1">
                        You must pay this fine before returning the book
                      </p>
                    </div>
                  )}
                  
                  {isOverdue && !hasUnpaidFine && (
                    <div className="mt-3 pt-3 border-t border-green-200 bg-green-50 -mx-4 -mb-4 px-4 py-3 rounded-b-lg">
                      <p className="text-sm font-semibold text-green-900">✅ Fine Paid</p>
                      <p className="text-xs text-green-700 mt-1">
                        You can now return this book
                      </p>
                    </div>
                  )}
                </div>
              )}

              {isBorrowedByCurrentUser && (
                <div className="mt-4 flex gap-3">
                  {hasUnpaidFine && bookFine > 0 && (
                    <Button 
                      onClick={() => setShowFinePayment(!showFinePayment)}
                      className="bg-red-600 hover:bg-red-700"
                    >
                      💰 Pay Fine (${bookFine.toFixed(2)})
                    </Button>
                  )}
                  
                  <Button 
                    onClick={handleReturnBook}
                    disabled={returning || hasUnpaidFine}
                    variant={hasUnpaidFine ? "outline" : "default"}
                    className={hasUnpaidFine ? "opacity-50 cursor-not-allowed" : ""}
                  >
                    {returning ? 'Returning...' : '📚 Return Book'}
                  </Button>
                </div>
              )}

              {showFinePayment && hasUnpaidFine && bookFine > 0 && (
                <Card className="mt-4 border-red-200">
                  <CardHeader>
                    <CardTitle className="text-lg">Pay Fine</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Outstanding Fine</p>
                        <p className="text-3xl font-bold text-red-600">${bookFine.toFixed(2)}</p>
                      </div>
                      
                      <div>
                        <label className="text-sm font-medium mb-2 block">Payment Amount</label>
                        <div className="flex gap-2">
                          <div className="relative flex-1">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                            <input
                              type="number"
                              step="0.01"
                              min="0"
                              max={bookFine}
                              value={paymentAmount}
                              onChange={(e) => {
                                setPaymentAmount(e.target.value);
                                setPaymentError('');
                              }}
                              className="w-full pl-7 pr-3 py-2 border rounded-md"
                              placeholder="0.00"
                            />
                          </div>
                          <Button
                            variant="outline"
                            onClick={() => setPaymentAmount(bookFine.toFixed(2))}
                          >
                            Pay Full
                          </Button>
                        </div>
                        {paymentError && (
                          <p className="text-sm text-red-600 mt-1">{paymentError}</p>
                        )}
                        <p className="text-xs text-gray-500 mt-1">
                          Enter amount to pay (max: ${bookFine.toFixed(2)})
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <Button onClick={handlePayFine} className="flex-1">
                          Confirm Payment
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => {
                            setShowFinePayment(false);
                            setPaymentAmount('');
                            setPaymentError('');
                          }}
                        >
                          Cancel
                        </Button>
                      </div>

                      <div className="text-xs text-gray-500 bg-gray-50 p-3 rounded">
                        <p className="font-semibold mb-1">Payment Methods:</p>
                        <p>Cash, Credit Card, Debit Card accepted at library counter</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {book.borrowedBy && (
                <div className="mt-2 text-sm text-gray-500">
                  <p>Borrowed by: {book.borrowedBy === currentUserId ? 'You' : `User ${book.borrowedBy}`}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
