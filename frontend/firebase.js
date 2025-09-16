const firebaseConfig = {
  apiKey: "AIzaSyDM-JD68_4fcvTUh2f-t5uxzpvwc-dFs4Y",
  authDomain: "student-complaint-8c407.firebaseapp.com",
  projectId: "student-complaint-8c407",
  storageBucket: "student-complaint-8c407.appspot.com",
  messagingSenderId: "106838690861",
  appId: "1:106838690861:web:6f4c122b94402ea0f8fca4",
  measurementId: "G-QZY77VFKDK"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
