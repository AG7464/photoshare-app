import { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
import { getCurrentUser, signOut } from "aws-amplify/auth";

export default function HomeScreen() {
  const [email, setEmail] = useState("");

  useEffect(() => {
    getCurrentUser()
      .then((user) => setEmail(user.signInDetails?.loginId ?? user.username))
      .catch(() => router.replace("/login"));
  }, []);

  const handleSignOut = async () => {
    await signOut();
    router.replace("/login");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Signed in as</Text>
      <Text style={styles.email}>{email}</Text>
      <TouchableOpacity style={styles.button} onPress={handleSignOut}>
        <Text style={styles.buttonText}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24 },
  title: { fontSize: 16, color: "#666" },
  email: { fontSize: 20, fontWeight: "bold", marginBottom: 32 },
  button: { backgroundColor: "#000", paddingVertical: 14, paddingHorizontal: 40, borderRadius: 8 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});