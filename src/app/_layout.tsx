import { Stack } from "expo-router";
import "react-native-get-random-values";
import "../lib/amplify";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="login" options={{ title: "Sign In" }} />
      <Stack.Screen name="signup" options={{ title: "Sign Up" }} />
      <Stack.Screen name="confirm" options={{ title: "Confirm Email" }} />
      <Stack.Screen
        name="home"
        options={{
          title: "Home",
          headerBackVisible: false,
          gestureEnabled: false,
        }}
      />
    </Stack>
  );
}
