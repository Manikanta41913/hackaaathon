'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function FinePaymentModal({ isOpen, onClose, fineAmount, onPayment }) {
  const [paymentAmount, setPaymentAmount] = useState(fineAmount.toFixed(2));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    const amount = parseFloat(paymentAmount);
    
    if (isNaN(amount) || amount <= 0) {
      setError('Please enter a valid amount');
      return;
    }
    
    if (amount > fineAmount) {
      setError(`Amount cannot exceed fine amount of $${fineAmount.toFixed(2)}`);
      return;
    }

    setLoading(true);
    try {
      await onPayment(amount);
      onClose();
    } catch (err) {
      setError('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePayFull = () => {
    setPaymentAmount(fineAmount.toFixed(2));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Pay Fine</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="text-sm text-red-900">Outstanding Fine</p>
          <p className="text-3xl font-bold text-red-600">
            ${fineAmount.toFixed(2)}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="amount">Payment Amount</Label>
            <div className="mt-1 flex gap-2">
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  min="0.01"
                  max={fineAmount}
                  placeholder="0.00"
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  required
                  className="pl-7"
                />
              </div>
              <Button
                type="button"
                variant="outline"
                onClick={handlePayFull}
              >
                Pay Full
              </Button>
            </div>
            <p className="mt-1 text-xs text-gray-500">
              Enter amount to pay (max: ${fineAmount.toFixed(2)})
            </p>
          </div>

          {error && (
            <div className="rounded bg-red-50 p-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <div className="rounded-lg bg-blue-50 p-3 text-sm text-blue-900">
            <p className="font-semibold">Payment Methods:</p>
            <p className="text-xs mt-1">Cash, Credit Card, Debit Card accepted at library counter</p>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="flex-1 bg-green-600 hover:bg-green-700"
            >
              {loading ? 'Processing...' : 'Confirm Payment'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
