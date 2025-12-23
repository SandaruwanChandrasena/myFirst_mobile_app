import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import axios from "axios";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase";

export default function HomeScreen({ navigation }) {
  const userEmail = auth.currentUser?.email;

  // 🔐 Logout
  const handleLogout = async () => {
    await signOut(auth);
    navigation.replace("Login");
  };

  // 🌐 Call backend protected API
  const callBackendApi = async () => {
    try {
      // Get Firebase ID token
      const token = await auth.currentUser.getIdToken();

      const response = await axios.get(
        "http://192.168.9.106:4000/api/users/profile",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      Alert.alert("Backend Response", JSON.stringify(response.data, null, 2));
    } catch (error) {
      Alert.alert(
        "Error",
        error?.response?.data?.message || error.message
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>
      <Text style={styles.text}>Logged in as: {userEmail || "Unknown"}</Text>

      {/* Call Backend */}
      <TouchableOpacity style={styles.button} onPress={callBackendApi}>
        <Text style={styles.buttonText}>Call Backend API</Text>
      </TouchableOpacity>

      {/* Logout */}
      <TouchableOpacity
        style={[styles.button, { marginTop: 12, backgroundColor: "#444" }]}
        onPress={handleLogout}
      >
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 28, fontWeight: "700", marginBottom: 10, textAlign: "center" },
  text: { fontSize: 16, marginBottom: 20, textAlign: "center" },
  button: { backgroundColor: "#111", padding: 14, borderRadius: 10 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "600" },
});
