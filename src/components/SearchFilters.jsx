'use client';

import { Input } from './ui/input';
import { Label } from './ui/label';

export default function SearchFilters({
  search,
  author,
  category,
  authors,
  categories,
  onSearchChange,
  onAuthorChange,
  onCategoryChange,
}) {
  return (
    <div className="rounded-lg border bg-white p-6">
      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <Label htmlFor="search">Search Books</Label>
          <Input
            id="search"
            type="text"
            placeholder="Search by title..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="mt-1"
          />
        </div>
        
        <div>
          <Label htmlFor="author">Filter by Author</Label>
          <select
            id="author"
            value={author}
            onChange={(e) => onAuthorChange(e.target.value)}
            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="">All Authors</option>
            {authors.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>
        
        <div>
          <Label htmlFor="category">Filter by Category</Label>
          <select
            id="category"
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
