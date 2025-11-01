// firebaseConfig.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: '', // No Web API key available for this project
  authDomain: 'todoappfire-16255.firebaseapp.com',
  projectId: 'todoappfire-16255',
  storageBucket: 'todoappfire-16255.appspot.com',
  messagingSenderId: '1055647140999',
  appId: '1:1055647140999:android:1c92cfca108c111ab70522',
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);