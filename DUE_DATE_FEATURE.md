# 📅 Due Date Feature Documentation

## ✅ Feature Added: Due Date Display

The student dashboard now displays due dates for borrowed books with smart color-coding and countdown.

---

## 🎯 What's Implemented

### Student Book Card

- ✅ Shows due date for books borrowed by current user
- ✅ Color-coded warnings:
  - **Red**: Overdue or less than 3 days remaining
  - **Orange**: 3-7 days remaining
  - **Gray**: More than 7 days remaining
- ✅ Countdown display: "X days left" or "Overdue!"

### Book Detail Page

- ✅ Prominent due date display in highlighted box
- ✅ Color-coded warnings
- ✅ Detailed countdown with warnings:
  - "Overdue by X days!"
  - "Due today!"
  - "X days remaining"

---

## 📊 Mock Data

### Sample Due Dates

```javascript
{
  id: "2",
  title: "To Kill a Mockingbird",
  borrowedBy: "user1",
  dueDate: "2024-12-25"  // Christmas
},
{
  id: "5",
  title: "The Catcher in the Rye",
  borrowedBy: "user1",
  dueDate: "2024-12-20"  // 5 days before Christmas
},
{
  id: "8",
  title: "Brave New World",
  borrowedBy: "user1",
  dueDate: "2024-12-18"  // 7 days before Christmas
}
```

---

## 🔌 Backend Integration

### Book Object Format

The backend should return books with this structure:

```json
{
  "id": "string",
  "title": "string",
  "author": "string",
  "category": "string",
  "isbn": "string",
  "isBorrowed": boolean,
  "borrowedBy": "string | null",
  "dueDate": "string | null"
}
```

### Due Date Format

**Format**: ISO 8601 date string
**Example**: `"2024-12-25"` (YYYY-MM-DD)

```json
{
  "id": "2",
  "title": "To Kill a Mockingbird",
  "author": "Harper Lee",
  "category": "Fiction",
  "isbn": "9780061120084",
  "isBorrowed": true,
  "borrowedBy": "user1",
  "dueDate": "2024-12-25"
}
```

### Rules

1. **Available books**: `dueDate` should be `null`
2. **Borrowed books**: `dueDate` should be ISO date string
3. **Date calculation**: Backend calculates due date (e.g., borrow date + 14 days)
4. **Overdue handling**: Frontend automatically detects overdue books

---

## 🎨 UI Features

### Book Card Display

**For borrowed books (by current user):**

```
┌─────────────────────────┐
│ The Catcher in the Rye  │
│ Author: J.D. Salinger   │
│ Category: Fiction       │
│                         │
│ [Borrowed by You]       │
│ Due Date:               │
│ Dec 20, 2024            │
│ (5 days left)           │
└─────────────────────────┘
```

**Color Coding:**

- 🔴 Red text: < 3 days or overdue
- 🟠 Orange text: 3-7 days
- ⚫ Gray text: > 7 days

### Book Detail Page

**For borrowed books (by current user):**

```
┌─────────────────────────────────┐
│ Status: [Borrowed by You]       │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ Due Date                    │ │
│ │ Thu, Dec 20, 2024          │ │
│ │ 5 days remaining           │ │
│ └─────────────────────────────┘ │
└─────────────────────────────────┘
```

**Warning States:**

- 🔴 Overdue: "⚠️ Overdue by X days!"
- 🟠 Due today: "⚠️ Due today!"
- 🟢 Normal: "X days remaining"

---

## 💻 Code Implementation

### Calculate Days Until Due

```javascript
const getDaysUntilDue = (dueDate) => {
  if (!dueDate) return null;
  const due = new Date(dueDate);
  const today = new Date();
  const diffTime = due - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};
```

### Format Due Date

```javascript
const formatDueDate = (dueDate) => {
  if (!dueDate) return null;
  const date = new Date(dueDate);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};
```

### Color Logic

```javascript
const getColorClass = (daysUntilDue) => {
  if (daysUntilDue === null) return "text-gray-700";
  if (daysUntilDue < 3) return "text-red-600";
  if (daysUntilDue < 7) return "text-orange-600";
  return "text-gray-700";
};
```

---

## 🔄 Automatic Updates from Backend

When backend is connected, due dates will automatically update:

### On Book Borrow

```
Student borrows book
   ↓
Backend: POST /api/books/:id/borrow
   ↓
Backend calculates: dueDate = today + 14 days
   ↓
Backend updates book: { isBorrowed: true, borrowedBy: userId, dueDate: "2024-12-25" }
   ↓
Frontend fetches: GET /api/books
   ↓
Frontend displays: Due date with countdown
```

### On Book Return

```
Student returns book
   ↓
Backend: POST /api/books/:id/return
   ↓
Backend updates: { isBorrowed: false, borrowedBy: null, dueDate: null }
   ↓
Frontend refreshes
   ↓
Due date removed, status shows "Available"
```

---

## 📋 Backend Requirements

### When Book is Borrowed

1. Calculate due date (e.g., current date + 14 days)
2. Store in ISO format: `"2024-12-25"`
3. Return in book object

### When Book is Returned

1. Set `dueDate` to `null`
2. Set `isBorrowed` to `false`
3. Set `borrowedBy` to `null`

### API Response Example

```json
{
  "id": "2",
  "title": "To Kill a Mockingbird",
  "author": "Harper Lee",
  "category": "Fiction",
  "isbn": "9780061120084",
  "isBorrowed": true,
  "borrowedBy": "user1",
  "dueDate": "2024-12-25"
}
```

---

## 🧪 Testing

### Test Cases

1. **Available book**: No due date shown
2. **Borrowed by you (> 7 days)**: Gray text, "X days left"
3. **Borrowed by you (3-7 days)**: Orange text, "X days left"
4. **Borrowed by you (< 3 days)**: Red text, "X days left"
5. **Borrowed by you (overdue)**: Red text, "Overdue by X days!"
6. **Borrowed by others**: No due date shown

### Mock Data Testing

Current mock data has 3 borrowed books with different due dates:

- Book #2: Dec 25 (far future)
- Book #5: Dec 20 (medium future)
- Book #8: Dec 18 (near future)

Login as student to see due dates on your borrowed books.

---

## 🎯 User Experience

### Benefits

1. **Clear visibility**: Students see when books are due
2. **Early warnings**: Color-coded alerts prevent late returns
3. **Countdown**: Shows exact days remaining
4. **Overdue alerts**: Prominent warnings for overdue books

### Visual Hierarchy

1. **Book card**: Compact due date display
2. **Detail page**: Prominent highlighted box
3. **Color coding**: Instant visual feedback
4. **Icons**: Warning symbols for urgent cases

---

## 🔧 Configuration

### Loan Period

Backend should configure loan period (default: 14 days):

```javascript
// Backend example
const LOAN_PERIOD_DAYS = 14;

function calculateDueDate() {
  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + LOAN_PERIOD_DAYS);
  return dueDate.toISOString().split("T")[0]; // "2024-12-25"
}
```

### Warning Thresholds

Frontend uses these thresholds:

- **Critical**: < 3 days (red)
- **Warning**: 3-7 days (orange)
- **Normal**: > 7 days (gray)

Can be adjusted in code if needed.

---

## ✅ Summary

**What's Ready:**

- ✅ Due date display on book cards
- ✅ Due date display on detail page
- ✅ Color-coded warnings
- ✅ Countdown calculation
- ✅ Overdue detection
- ✅ Mock data with sample dates
- ✅ Ready for backend integration

**Backend Needs to Provide:**

- ✅ `dueDate` field in book object
- ✅ ISO date format: "YYYY-MM-DD"
- ✅ Calculate due date on borrow
- ✅ Clear due date on return

**No Frontend Changes Needed:**

- ✅ Just connect backend
- ✅ Due dates will display automatically
- ✅ All calculations work client-side

---

**Feature Status**: ✅ Complete and backend-ready!
