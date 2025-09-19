# Task Manager with Kanban Board

A Trello-like task management application built with React and Firebase, featuring drag-and-drop functionality for managing tasks across different columns.

## Features

- Drag and drop tasks between columns (To Do, In Progress, Done)
- Add new tasks to any column
- Real-time updates with Firebase integration
- Responsive design that works on desktop and mobile

## Tech Stack

- **Frontend**: React with Vite
- **State Management**: React Hooks
- **Drag and Drop**: HTML5 Drag and Drop API
- **Backend**: Firebase Firestore
- **Styling**: CSS

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```bash
   cd task-manager
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Set up Firebase:
   - Create a Firebase project at https://console.firebase.google.com/
   - Copy your Firebase configuration
   - Replace the placeholder config in `src/firebase.js`

5. Start the development server:
   ```bash
   npm run dev
   ```

## Project Structure

```
src/
├── components/
│   ├── Board.jsx          # Main board component
│   ├── Column.jsx         # Column component
│   ├── Task.jsx           # Task component
│   ├── TaskForm.jsx       # Form for adding new tasks
│   └── TaskManager.jsx    # Main task manager component
├── firebase.js            # Firebase configuration
└── App.jsx                # Main App component
```

## Firebase Integration

This project uses Firebase Firestore for data persistence. To enable Firebase:

1. Create a Firebase project
2. Enable Firestore database
3. Add a web app to your Firebase project
4. Copy the configuration object
5. Replace the placeholder in `src/firebase.js`

## Drag and Drop Implementation

The drag and drop functionality is implemented using the HTML5 Drag and Drop API:

- Tasks are draggable
- Columns accept dropped tasks
- Task movement is handled by the `moveTask` function

## Styling

The application uses plain CSS for styling with a clean, modern design inspired by Trello.

## Future Enhancements

- User authentication
- Task editing and deletion
- Due dates and reminders
- Labels and tags
- Search and filtering
- Mobile-responsive design improvements

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a pull request

## License

This project is licensed under the MIT License.