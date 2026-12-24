import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { PlantsProvider } from '../context/PlantsContext';
import { useTheme } from '../theme/colors';

// Root layout: it wraps ALL screens in the provider, so every screen can use the plants.
export default function RootLayout() {
  const theme = useTheme();

  return (
    <PlantsProvider>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: theme.background },
          headerTintColor: theme.primary,
          headerTitleStyle: { color: theme.text, fontWeight: '700' },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: theme.background },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'My plants' }} />
        <Stack.Screen name="add" options={{ title: 'Add a plant' }} />
        <Stack.Screen name="plant/[id]" options={{ title: 'Plant' }} />
      </Stack>
    </PlantsProvider>
  );
}
