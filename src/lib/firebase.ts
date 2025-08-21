// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyC4lCNkoC5eQBE8FQaEzQbO8iLjiyCD5yU',
  authDomain: 'focusflow-lcqv8.firebaseapp.com',
  projectId: 'focusflow-lcqv8',
  storageBucket: 'focusflow-lcqv8.firebasestorage.app',
  messagingSenderId: '673367386172',
  appId: '1:673367386172:web:d57797ab3a16dc8570fb39',
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
