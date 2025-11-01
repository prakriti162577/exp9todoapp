# 📝 To-Do List App with SQLite (Expo Go)

## 📱 Overview

This is a simple, offline-capable to-do list app built using **React Native with Expo Go** and **SQLite**. It allows users to add, view, and delete tasks locally on their device. Tasks are stored in a persistent SQLite database and displayed in a clean, scrollable list.

---

## 🚀 Features

- ✅ Add tasks with instant local storage
- 📥 View tasks from SQLite database
- 🗑️ Delete tasks with confirmation
- 🕒 Tasks ordered by most recent
- 📶 Fully offline — no internet required
- 📱 Compatible with Expo Go (no native build required)

---

## 🔧 Tech Stack

- **React Native (Expo Go)**
- **expo-sqlite**
- **JavaScript**
- **Ionicons** for icons
- **Expo CLI** for development

---

## 📦 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/todo-sqlite-app.git
cd todo-sqlite-app
```

### 2. Install Dependencies

```bash
npm install
npx expo install expo-sqlite
```

---

## ▶️ Running the App

```bash
npx expo start
```

- Scan the QR code using **Expo Go** on your mobile device
- Ensure your phone and computer are on the same Wi-Fi network

---

## 📁 Project Structure

```
├── App.js                # Main app logic with SQLite integration
├── assets/               # Icons and splash images
├── app.json              # Expo configuration
├── package.json          # Project metadata and dependencies
├── README.md             # Project documentation
```

---

## 🧠 How It Works

- On first launch, the app creates a `tasks` table in SQLite
- Tasks are inserted, retrieved, and deleted using SQL queries
- The list updates instantly and persists across app restarts

---

## 🧪 Testing Checklist

- [x] Add task → appears instantly
- [x] View task → persists after app restart
- [x] Delete task → removed from database
- [x] Offline mode → works without internet
- [x] Task order → newest first

---

## 📌 Future Enhancements

- ⏳ Add status field (Pending / Done)
- 🔍 Search bar to filter tasks
- 📅 Add timestamps and due dates
- 🔄 Sync with cloud (Firestore or local backup)
- 🌙 Dark mode toggle

---

## 👨‍💻 Author

**Prakriti Ranjan**  
Second-year college student focused on scalable app development, clean code workflows, and offline-first architecture.
