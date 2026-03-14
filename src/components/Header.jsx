'use client';

import { Button } from './ui/button';

export default function Header({ username, onSignOut }) {
  return (
    <header className="border-b bg-white px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="text-2xl font-bold text-blue-600">📚</div>
          <h1 className="text-xl font-semibold">Library Management</h1>
        </div>
        
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">Welcome, {username}</span>
          <Button variant="outline" size="sm" onClick={onSignOut}>
            Sign Out
          </Button>
        </div>
      </div>
    </header>
  );
}
