import { useState } from "react";
import { router } from "expo-router";
import { Text, TextInput, TouchableOpacity, View, StyleSheet } from "react-native";
import { signIn } from "aws-amplify/auth";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    setError("");
    const cleanEmail = email.trim().toLowerCase();
    setLoading(true);
    try {
      const { isSignedIn, nextStep } = await signIn({
        username: cleanEmail,
        password,
      });

      if (isSignedIn) {
        router.replace("/home");
      } else if (nextStep.signInStep === "CONFIRM_SIGN_UP") {
        router.push({ pathname: "/confirm", params: { email: cleanEmail } });
      } else {
        setError(`Unsupported sign-in step: ${nextStep.signInStep}`);
      }
    } catch (e) {
      if (e instanceof Error && e.name === "UserNotConfirmedException") {
        router.push({ pathname: "/confirm", params: { email: cleanEmail } });
      } else {
        setError(e instanceof Error ? e.message : "Sign in failed.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>PhotoShare</Text>

      <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#999"
        keyboardType="email-address" autoCapitalize="none"
        value={email} onChangeText={setEmail} />

      <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#999"
        secureTextEntry value={password} onChangeText={setPassword} />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={handleSignIn} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? "Signing in..." : "Sign In"}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/signup")}>
        <Text style={styles.link}>{"Don't have an account? Sign Up"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 32,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    color: "#000",
    padding: 14,
    fontSize: 16,
    marginBottom: 16,
  },
  button: {
    backgroundColor: "#000",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  link: {
    marginTop: 24,
    textAlign: "center",
    color: "#007AFF",
    fontSize: 14,
  },
  error: {
    color: "#d00",
    marginBottom: 12,
  }
});
