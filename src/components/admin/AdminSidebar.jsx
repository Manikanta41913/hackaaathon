'use client';

import { Button } from '@/components/ui/button';

export default function AdminSidebar({ activeTab, setActiveTab, username, onSignOut }) {
  return (
    <div className="flex h-screen w-64 flex-col border-r bg-white relative z-10">
      <div className="p-6">
        <h1 className="text-2xl font-bold">Admin Portal</h1>
      </div>

      <nav className="flex-1 space-y-2 px-6 py-4">
        <button
          onClick={() => setActiveTab('books')}
          className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition-colors ${
            activeTab === 'books'
              ? 'bg-blue-50 text-blue-600 font-semibold'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <span className="text-xl">📚</span>
          <span>Books</span>
        </button>

        <button
          onClick={() => setActiveTab('students')}
          className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition-colors ${
            activeTab === 'students'
              ? 'bg-blue-50 text-blue-600 font-semibold'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <span className="text-xl">👥</span>
          <span>Students</span>
        </button>
      </nav>

      <div className="border-t p-6">
        <div className="mb-4 rounded-lg bg-gray-100 p-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-white text-sm font-semibold">
              {username ? username.charAt(0).toUpperCase() : 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{username || 'Admin'}</p>
              <p className="text-xs text-gray-500">Administrator</p>
            </div>
          </div>
        </div>
        <Button 
          variant="outline" 
          className="w-full"
          onClick={onSignOut}
        >
          <span className="mr-2">🚪</span>
          Logout
        </Button>
      </div>
    </div>
  );
}
