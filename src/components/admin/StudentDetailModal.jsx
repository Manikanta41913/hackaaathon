'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { bookService } from '@/lib/apiService';

export default function StudentDetailModal({ student, onClose, onAcceptReturn, onAcceptFine, onRefresh }) {
  const [borrowedBooks, setBorrowedBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBorrowedBooks();
  }, [student]);

  const loadBorrowedBooks = async () => {
    try {
      const allBooks = await bookService.getAllBooks();
      const studentBooks = allBooks.filter(book => 
        student.borrowedBooks?.includes(book.id)
      );
      setBorrowedBooks(studentBooks);
    } catch (error) {
      console.error('Failed to load borrowed books:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptReturn = async (bookId) => {
    await onAcceptReturn(student.id, bookId);
    onRefresh();
    loadBorrowedBooks();
  };

  const handleAcceptFine = async () => {
    await onAcceptFine(student.id);
    onRefresh();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="w-full max-w-2xl rounded-lg bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Student Details</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        <div className="mb-6 rounded-lg bg-gray-50 p-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Name</p>
              <p className="font-semibold">{student.username}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="font-semibold">{student.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Borrowed Books</p>
              <p className="font-semibold">{student.borrowedBooks?.length || 0}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Fine Amount</p>
              <p className={`font-semibold ${student.fineAmount > 0 ? 'text-red-600' : 'text-green-600'}`}>
                ${student.fineAmount?.toFixed(2) || '0.00'}
              </p>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <h3 className="mb-3 text-lg font-semibold">Borrowed Books</h3>
          {loading ? (
            <p className="text-gray-500">Loading books...</p>
          ) : borrowedBooks.length > 0 ? (
            <div className="space-y-3">
              {borrowedBooks.map((book) => (
                <div key={book.id} className="flex items-center justify-between rounded-lg border p-4">
                  <div>
                    <p className="font-semibold">{book.title}</p>
                    <p className="text-sm text-gray-600">by {book.author}</p>
                    <p className="text-xs text-gray-500">{book.category}</p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleAcceptReturn(book.id)}
                    className="text-green-600 hover:bg-green-50"
                  >
                    Accept Return
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No borrowed books</p>
          )}
        </div>

        {student.fineAmount > 0 && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-red-900">Outstanding Fine</p>
                <p className="text-2xl font-bold text-red-600">
                  ${student.fineAmount.toFixed(2)}
                </p>
              </div>
              <Button
                onClick={handleAcceptFine}
                className="bg-green-600 hover:bg-green-700"
              >
                Accept Payment
              </Button>
            </div>
          </div>
        )}

        <div className="flex justify-end pt-4">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
