import { initializeApp } from "firebase/app";
import {
  initializeAuth,
  getReactNativePersistence,
} from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyDO0t7vwEUGgZ4i5vjxrzkuCY4CFWdXIfs",
  authDomain: "myappdb-7ff0d.firebaseapp.com",
  projectId: "myappdb-7ff0d",
  storageBucket: "myappdb-7ff0d.firebasestorage.app",
  messagingSenderId: "492313326510",
  appId: "1:492313326510:web:17f107657651db8f3a4e3f"
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});
