// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyAV2-SC-kCa7YiHLV1z7bvkp9P3TGjeDQg",
//   authDomain: "vite-contact-b2f2e.firebaseapp.com",
//   projectId: "vite-contact-b2f2e",
//   storageBucket: "vite-contact-b2f2e.firebasestorage.app",
//   messagingSenderId: "855457887608",
//   appId: "1:855457887608:web:0d3a7006f403c66482048d",
// };

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
