'use client';

import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function BookCard({ book }) {
  const router = useRouter();
  const [currentUserId, setCurrentUserId] = useState(null);

  useEffect(() => {
    // Get current logged-in user ID
    const userId = localStorage.getItem('userId');
    setCurrentUserId(userId);
  }, []);

  // Check if the current user borrowed this book
  const isBorrowedByCurrentUser = book.isBorrowed && book.borrowedBy === currentUserId;
  const isBorrowedByOther = book.isBorrowed && book.borrowedBy !== currentUserId;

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

  // Format due date
  const formatDueDate = (dueDate) => {
    if (!dueDate) return null;
    const date = new Date(dueDate);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <Card 
      className="cursor-pointer transition-shadow hover:shadow-lg"
      onClick={() => router.push(`/student/books/${book.id}`)}
    >
      <CardHeader>
        <CardTitle className="text-lg">{book.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-gray-600">Author: {book.author}</p>
        <p className="text-sm text-gray-600">Category: {book.category}</p>
        
        <div className="mt-3 space-y-2">
          {isBorrowedByCurrentUser ? (
            <>
              <span className="inline-block rounded bg-orange-100 px-2 py-1 text-xs text-orange-700 font-semibold">
                Borrowed by You
              </span>
              {book.dueDate && (
                <div className="mt-2">
                  <p className="text-xs text-gray-500">Due Date:</p>
                  <p className={`text-sm font-semibold ${
                    daysUntilDue !== null && daysUntilDue < 3 
                      ? 'text-red-600' 
                      : daysUntilDue !== null && daysUntilDue < 7 
                      ? 'text-orange-600' 
                      : 'text-gray-700'
                  }`}>
                    {formatDueDate(book.dueDate)}
                    {daysUntilDue !== null && (
                      <span className="ml-1 text-xs">
                        ({daysUntilDue > 0 ? `${daysUntilDue} days left` : 'Overdue!'})
                      </span>
                    )}
                  </p>
                </div>
              )}
            </>
          ) : isBorrowedByOther ? (
            <span className="inline-block rounded bg-red-100 px-2 py-1 text-xs text-red-700 font-semibold">
              Borrowed by Others
            </span>
          ) : (
            <span className="inline-block rounded bg-green-100 px-2 py-1 text-xs text-green-700 font-semibold">
              Available
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
