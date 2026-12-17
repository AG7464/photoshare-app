import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { confirmSignUp, resendSignUpCode } from "aws-amplify/auth";

export default function ConfirmScreen() {
  const router = useRouter();
  const { email } = useLocalSearchParams<{ email: string }>();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const handleConfirm = async () => {
    setError("");
    setInfo("");
    try {
      const { isSignUpComplete } = await confirmSignUp({
        username: email,
        confirmationCode: code.trim(),
      });
      if (isSignUpComplete) router.replace("/login");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not confirm.");
    }
  };

  const handleResend = async () => {
    setError("");
    try {
      await resendSignUpCode({ username: email });
      setInfo("A new code was sent.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not resend.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Check your email</Text>
      <Text style={styles.subtitle}>We sent a code to {email}</Text>

      <TextInput style={styles.input} placeholder="6-digit code" placeholderTextColor="#999"
        keyboardType="number-pad" value={code} onChangeText={setCode} />

      {error ? <Text style={styles.error}>{error}</Text> : null}
      {info ? <Text style={styles.subtitle}>{info}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={handleConfirm}>
        <Text style={styles.buttonText}>Confirm</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={handleResend}>
        <Text style={styles.link}>Resend code</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    padding: 24, 
    backgroundColor: "#fff" 
  },
  title: { 
    fontSize: 24, 
    fontWeight: "bold", 
    marginBottom: 8, 
    textAlign: "center" 
  },
  subtitle: { 
    fontSize: 14, 
    color: "#666", 
    marginBottom: 24, 
    textAlign: "center" 
  },
  input: { 
    borderWidth: 1, 
    borderColor: "#ddd", 
    borderRadius: 8, 
    padding: 14, 
    fontSize: 16, 
    marginBottom: 16 
  },
  error: { 
    color: "#d00", 
    marginBottom: 12
  },
  button: { 
    backgroundColor: "#000", 
    paddingVertical: 14,
    borderRadius: 8, 
    alignItems: "center", 
    marginTop: 8 
  },
  buttonText: { 
    color: "#fff", 
    fontSize: 16, 
    fontWeight: "600" 
  },
  link: { 
    marginTop: 24, 
    textAlign: "center", 
    color: "#007AFF",
    fontSize: 14 
  },
});