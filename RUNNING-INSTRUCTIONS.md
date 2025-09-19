# Task Manager with Kanban Board - Running Instructions

## 🚀 Application Status

The development server is **running successfully** at: http://localhost:5174

## 📋 How to Access the Application

### Option 1: Automatic Opening
1. Double-click on `open-app.bat` or `open-app.ps1` in the project folder
2. The application will automatically open in your default browser

### Option 2: Manual Opening
1. Open your browser (Chrome, Firefox, Edge, etc.)
2. Go to: http://localhost:5174
3. You should see the Task Manager with Kanban Board interface

## 🎯 Using the Application

### Basic Features:
1. **View Tasks**: The board displays three columns - "To Do", "In Progress", and "Done"
2. **Move Tasks**: Drag and drop tasks between columns to update their status
3. **Add Tasks**: Click the "+" button in any column to add a new task to that column
4. **Create Tasks**: Fill in the title and description in the form that appears

### Interface Guide:
- Each column has a header with the column name
- Each column has a "+" button to add new tasks
- Each task card shows a title and description
- Tasks can be dragged by clicking and holding on the task card

## ⚙️ Technical Details

### Server Information:
- **Server**: Vite Development Server
- **Port**: 5174 (5173 was in use)
- **Framework**: React with Vite
- **Hot Reload**: Enabled (changes automatically refresh the browser)

### Project Structure:
```
task-manager/
├── src/
│   ├── components/
│   │   ├── Board.jsx
│   │   ├── Column.jsx
│   │   ├── Task.jsx
│   │   ├── TaskForm.jsx
│   │   └── TaskManager.jsx
│   ├── firebase.js
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── index.html
```

## 🛠️ Troubleshooting

### If the Application Doesn't Load:
1. Check that the terminal with `npx vite` is still running
2. Verify the URL is correct: http://localhost:5174
3. Check your browser's console for errors (F12)
4. Refresh the page (Ctrl+R or F5)

### If Drag and Drop Doesn't Work:
1. Ensure you're using a modern browser
2. Try refreshing the page
3. Check the browser console for JavaScript errors

### To Stop the Server:
1. Go to the terminal where `npx vite` is running
2. Press `Ctrl+C` to stop the server

## 🔧 Development Commands

If you need to restart the server:

```bash
# Navigate to the project directory
cd "C:\Users\Mhde\Desktop\Task Manager with Kanban Board\task-manager"

# Start the development server
npx vite
```

## 📱 Mobile Testing

To test on mobile devices:
1. Ensure your mobile device is on the same network as your computer
2. Find your computer's IP address
3. Access the application using: http://YOUR_IP_ADDRESS:5174

## 🚨 Important Notes

1. **Keep the Terminal Open**: The server must remain running for the application to work
2. **Firebase Integration**: The application is ready for Firebase but requires configuration
3. **No Data Persistence**: Tasks are stored in memory and will be lost when the server restarts

## 🆘 Need Help?

If you encounter any issues:
1. Check the browser console for error messages (F12)
2. Verify the terminal output for server errors
3. Ensure all dependencies were installed correctly