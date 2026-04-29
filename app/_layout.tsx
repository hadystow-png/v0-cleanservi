import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar, View } from 'react-native';
import { AppProvider, useApp } from '../context/AppContext';

function RootContent() {
  const { colors, theme } = useApp();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background.white }}>
      <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background.white },
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="booking" />
        <Stack.Screen name="services" />
        <Stack.Screen name="tracking" />
        <Stack.Screen name="rating" />
        <Stack.Screen name="addresses" />
        <Stack.Screen name="edit-address" />
      </Stack>
    </View>
  );
}

export default function RootLayout() {
  return (
    <AppProvider>
      <RootContent />
    </AppProvider>
  );
}
