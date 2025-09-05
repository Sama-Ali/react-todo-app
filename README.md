# 📝 React Todo App

A modern todo application built with React, featuring Arabic language support and a beautiful Material-UI interface.

## ✨ Features

- **Task Management**: Add, edit, delete, and toggle task completion status
- **Smart Filtering**: Filter tasks by status (All, Waiting, Completed)
- **Arabic Interface**
- **Persistent Storage**: Tasks are automatically saved to localStorage
- **Modern UI**: Beautiful design with Material-UI components
- **Responsive Design**: Works perfectly on desktop and mobile devices

## 🚀 Tech Stack

- **React** - Frontend framework
- **Material-UI** - UI component library
- **Context API** - State management
- **useReducer** - Complex state logic
- **localStorage** - Data persistence
- **UUID** - Unique ID generation

## 📦 Installation

1. **Clone the repository**

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

## 🏗️ Project Structure

```
src/
├── Contexts/
│   ├── TaskContext.js      # Task state management
│   └── SnackbarContext.js  # Notification system
├── Reducers/
│   └── todoReducer.js      # State logic with useReducer
├── Components/
│   ├── TodoCard.js         # Main todo interface
│   ├── SingleTask.js       # Individual task component
│   └── EditTaskModal.js    # Task editing modal
└── App.js                  # Main application component
```

## 🔧 Key Features Explained

### State Management

- Uses React Context API for global state
- useReducer for complex state logic
- Custom hooks for clean component code

### Data Persistence

- Tasks automatically save to localStorage
- Data persists between browser sessions
- No backend required

### Arabic Language Support

- Right-to-left text direction
- Arabic typography with El Messiri font
- Culturally appropriate UI elements

## 👨‍💻 Author

**«Sama Ali Alhelo**

- GitHub: [@Sama-Ali](https://github.com/Sama-Ali)
- Email: samaali2h@gmail.com

## 🙏 Acknowledgments

- Material-UI for the beautiful component library
- React for the framework

---

⭐ **Star this repository if you found it helpful!**
