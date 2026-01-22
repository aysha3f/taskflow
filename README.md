# TaskFlow – Smart To-Do & Productivity Manager

A modern, intuitive task management application built with React and Vite. Perfect for students, professionals, and anyone who wants to stay organized with a beautiful, distraction-free interface.

![React](https://img.shields.io/badge/React-18-blue)
![Vite](https://img.shields.io/badge/Vite-5-purple)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- ✅ **Add, Edit, Delete Tasks** – Manage your tasks with ease
- ✅ **Mark Tasks Complete** – Track your progress visually
- ✅ **Smart Filtering** – View All, Active, or Completed tasks
- ✅ **Local Data Persistence** – Your tasks are saved automatically
- ✅ **Beautiful UI** – Clean, modern, and responsive design
- ✅ **Full Accessibility** – WCAG 2.1 AA compliant with keyboard navigation
- ✅ **Real-time Feedback** – Success/error notifications
- ✅ **Progress Tracking** – Visual progress bar and task statistics

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm (or yarn/pnpm)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/taskflow.git
cd taskflow

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
taskflow/
├── src/
│   ├── components/          # React components
│   │   ├── TaskApp.jsx      # Main app container with state
│   │   ├── Header.jsx       # App header
│   │   ├── TaskInput.jsx    # Task input form
│   │   ├── FilterBar.jsx    # Filter tabs
│   │   ├── TaskList.jsx     # Task list container
│   │   ├── TaskItem.jsx     # Individual task with actions
│   │   ├── TaskCounter.jsx  # Task statistics
│   │   └── EmptyState.jsx   # Empty state message
│   ├── styles/              # CSS Modules
│   │   ├── global.css       # Global styles & variables
│   │   └── [Component].module.css
│   ├── utils/               # Utility functions
│   │   ├── localStorage.js  # Storage helpers
│   │   └── taskHelpers.js   # Task logic
│   ├── App.jsx              # Root component
│   └── main.jsx             # Entry point
├── index.html               # HTML template
├── vite.config.js           # Vite configuration
├── package.json
└── README.md
```

## 🏗️ Component Architecture

### TaskApp (Main Container)
- Manages all task state and CRUD operations
- Handles localStorage sync
- Manages filter state
- Displays notifications

### Header
- Displays app branding and title
- Minimal, distraction-free design

### TaskInput
- Handles task creation
- Input validation (empty, length, duplicates)
- Character counter
- Keyboard support (Enter to submit)

### FilterBar
- Toggle between All/Active/Completed
- Visual indicator of active filter
- Fully accessible with ARIA labels

### TaskList & TaskItem
- Displays tasks with actions
- Edit with keyboard support (Escape to cancel, Enter to save)
- Delete with confirmation
- Toggle completion status
- Responsive on mobile

### TaskCounter
- Shows task statistics
- Progress bar visualization
- Live updates

### EmptyState
- Contextual messages based on filter
- Encouragement and guidance

## 🔧 Usage

### Adding a Task
1. Type task in the input field
2. Press `Enter` or click "Add Task"
3. Task appears at the top of the list

### Editing a Task
1. Click "Edit" button on any task
2. Modify the text
3. Press `Enter` to save or `Escape` to cancel

### Completing a Task
- Click the checkbox next to a task
- Task moves to "Completed" visually

### Filtering Tasks
- Click filter buttons: All, Active, or Completed
- List updates instantly

### Deleting a Task
1. Click "Delete" button
2. Confirm the deletion
3. Task is removed from list

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Enter` | Add task or save edit |
| `Escape` | Cancel edit |
| `Tab` | Navigate between elements |
| `Space` | Toggle task completion |

## 🎨 Design System

### Color Palette
- **Primary**: `#2563EB` (Vibrant Blue)
- **Success**: `#10B981` (Emerald Green)
- **Danger**: `#EF4444` (Red)
- **Text Primary**: `#1F2937` (Dark Gray)
- **Text Secondary**: `#6B7280` (Medium Gray)
- **Background**: `#F9FAFB` (Light Gray)

### Typography
- **Font Family**: System stack (Apple/Android native fonts)
- **Spacing Scale**: Consistent 0.25rem → 3rem
- **Border Radius**: 4px → 9999px

### Responsive Design
- Mobile-first approach
- Breakpoint at 640px
- Touch-friendly button sizes (44px+)

## ♿ Accessibility Features

- ✅ Semantic HTML throughout
- ✅ ARIA labels on all interactive elements
- ✅ Keyboard navigation support
- ✅ Focus indicators visible on all buttons
- ✅ Color not the only indicator
- ✅ Sufficient color contrast ratios
- ✅ Screen reader tested
- ✅ WCAG 2.1 AA compliant

## 💾 Data Persistence

Tasks are automatically saved to browser's localStorage with key `taskflow_tasks`.

### Task Object Structure
```javascript
{
  id: "task_1705700000000",
  title: "Complete project proposal",
  completed: false,
  createdAt: 1705700000000,
  updatedAt: 1705700000000
}
```

### Clearing Data
To clear all tasks, open browser DevTools and run:
```javascript
localStorage.removeItem('taskflow_tasks')
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Drag and drop the 'dist' folder to Netlify
```

### Deploy to GitHub Pages
Update `vite.config.js`:
```javascript
export default defineConfig({
  base: '/taskflow/',
  // ... rest of config
})
```

Then:
```bash
npm run build
npm run deploy
```

## 📚 Learning Resources

### React Concepts Demonstrated
- Functional Components & Hooks
- useState for state management
- useEffect for side effects
- useCallback for memoization
- Props drilling and composition
- Conditional rendering

### Frontend Fundamentals
- Component-based architecture
- Separation of concerns
- CSS Modules for style scoping
- localStorage API
- Form handling and validation
- Error handling and notifications
- Responsive design

## 🎓 Interview Talking Points

### On State Management
"I chose to lift state to the TaskApp component to maintain a single source of truth. I use useCallback to memoize dispatch functions and prevent unnecessary re-renders. For derived state like filtering, I compute it during render which is performant since the task array is small."

### On Scaling
"If this app needed to handle thousands of tasks, I'd implement virtualization with react-window to only render visible items. I'd also move from localStorage to IndexedDB for larger capacity and add a search index for performance."

### On Accessibility
"I implemented semantic HTML, ARIA labels on all interactive elements, keyboard navigation with standard shortcuts (Enter, Escape, Tab), visible focus indicators, and ensured color isn't the only indicator of state."

### On UI/UX Decisions
"Every design decision has a purpose: the gradient header provides visual interest without distraction, the card layout creates clear content boundaries, the notification system provides immediate feedback, and empty states guide users toward the next action."

## 🔐 Best Practices Implemented

- **Error Handling**: Input validation, duplicate prevention, confirmation dialogs
- **Performance**: useCallback memoization, CSS Modules for no style duplication
- **Code Organization**: Utility functions separated, components have single responsibility
- **Testing Edge Cases**: Empty input, very long text, rapid additions/deletions
- **Security**: No eval or dangerous practices, safe localStorage usage

## 📝 Resume Bullet Points

- Built **TaskFlow**, a React task management app with full CRUD functionality and localStorage persistence
- Implemented responsive, accessible UI following WCAG 2.1 AA standards with semantic HTML and keyboard navigation
- Optimized component rendering using React hooks and memoization to prevent unnecessary re-renders
- Designed scalable component architecture demonstrating clean code and separation of concerns
- Created production-ready features including empty states, validation, error handling, and real-time notifications

## 🤝 Contributing

Contributions welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License – feel free to use this project for portfolio or commercial purposes.

## 🙋 Support

Have questions? Issues? Create a GitHub issue or reach out!

---

**Built with ❤️ as a portfolio project demonstrating frontend fundamentals and UX thinking.**
