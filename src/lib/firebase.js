// src/lib/firebase.js
import { initializeApp } from 'firebase/app'
import { getDatabase } from 'firebase/database'

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "civictrack-4f4bc.firebaseapp.com",
  projectId: "civictrack-4f4bc",
  storageBucket: "civictrack-4f4bc.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
  databaseURL: "https://civictrack-4f4bc-default-rtdb.firebaseio.com"
}

const app = initializeApp(firebaseConfig)
export const db = getDatabase(app)