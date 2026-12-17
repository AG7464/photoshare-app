import "react-native-get-random-values";
import "../lib/amplify";
import { useState, useEffect } from 'react';
import { Stack } from "expo-router";
import { getCurrentUser } from 'aws-amplify/auth';
import { Hub }  from 'aws-amplify/utils'
import { ActivityIndicator, View } from 'react-native';

export default function RootLayout() {
  // check initial session on mount
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null); // null = still checking

  useEffect(() => {
    const checkInitial = async () => {
      try {
        const user = await getCurrentUser();
        setIsLoggedIn(!!user);
      } catch {
        setIsLoggedIn(false);
      }
    };
    checkInitial();

    const unsubscribe = Hub.listen('auth', ({ payload }) => {
      switch (payload.event) {
        case 'signedIn':
          setIsLoggedIn(true);
          break;
        case 'signedOut':
          setIsLoggedIn(false);
          break;
        case 'tokenRefresh':
          // Session still valid, no state change needed
          break;
      }
    });

    return () => unsubscribe();
  }, []);

  // While checking session → show splash (prevents flash of wrong screen)
  if (isLoggedIn === null) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!isLoggedIn} redirectTo="/home">
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
      <Stack.Protected guard={isLoggedIn} redirectTo="/login">
        <Stack.Screen name="(app)" />
      </Stack.Protected>
    </Stack>
  );
}
