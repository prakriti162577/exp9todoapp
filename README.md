
## 📝 To-Do List App with Firebase Firestore (Expo Go)

### 📱 Overview

This is a real-time, multi-device to-do list app built using **React Native with Expo Go** and **Firebase Firestore**. It allows users to add, view, update, and delete tasks with live sync across devices. Tasks are grouped by status: ⏳ Pending and ✅ Done, with timestamps and offline support.

---

### 🚀 Features

- ✅ Add tasks with status and timestamp  
- 🔄 Real-time sync across devices using Firestore  
- ⏳ Toggle task status between Pending and Done  
- 🗑️ Delete tasks with confirmation  
- 🕒 View creation time and completion history  
- 📶 Offline mode support  
- 📱 Compatible with Expo Go (no native build required)

---

### 🔧 Tech Stack

- **React Native (Expo Go)**  
- **Firebase Firestore**  
- **JavaScript**  
- **Ionicons** for icons  
- **Expo CLI** for development

---

### 📦 Installation & Setup

#### 1. Clone the Repository

```bash
git clone https://github.com/your-username/todo-firestore-app.git
cd todo-firestore-app
```

#### 2. Install Dependencies

```bash
npm install
npx expo install firebase
```

#### 3. Firebase Setup

- Create a Firebase project at [firebase.google.com](https://firebase.google.com)  
- Enable **Firestore Database**  
- Register your Android app in Firebase Console  
- Add `"package": "com.yourname.todolist"` to `app.json`  
- Copy your Firebase credentials into `firebaseConfig.js`:

```js
const firebaseConfig = {
  apiKey: '',
  authDomain: 'your-project-id.firebaseapp.com',
  projectId: 'your-project-id',
  storageBucket: 'your-project-id.appspot.com',
  messagingSenderId: 'your-sender-id',
  appId: 'your-app-id',
};
```

---

### ▶️ Running the App

```bash
npx expo start
```

- Scan the QR code using **Expo Go** on your mobile device  
- Ensure your phone and computer are on the same Wi-Fi network

---

### 📁 Project Structure

```
├── App.js                # Main app logic
├── firebaseConfig.js     # Firebase initialization
├── assets/               # Icons and splash images
├── app.json              # Expo configuration
```

---

### 🧪 Testing Checklist

- [x] Add task → appears instantly  
- [x] Toggle status → moves between sections  
- [x] Delete task → removed from Firestore  
- [x] View timestamps → accurate and readable  
- [x] Offline mode → changes sync when reconnected  
- [x] Multi-device → real-time sync confirmed

---

### 📌 Future Enhancements

- 🔍 Search bar to filter tasks  
- 🔐 Firebase Auth for user login  
- 📊 Task stats and analytics  
- 📅 Due dates and reminders  
- 🌙 Dark mode toggle

---

### 👨‍💻 Author

**Prakriti Ranjan**  
Second-year college student passionate about scalable app development, cloud integration, and clean code workflows.
