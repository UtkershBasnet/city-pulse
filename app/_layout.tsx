import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#fff',
        },
        headerTintColor: '#1f2937',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{ 
          title: 'City Pulse',
          headerShown: false 
        }} 
      />
      <Stack.Screen 
        name="news-feed" 
        options={{ headerShown: false }} 
      />
      <Stack.Screen 
        name="bookmarks" 
        options={{ title: 'Bookmarks' }} 
      />
      <Stack.Screen 
        name="alerts" 
        options={{ title: 'Emergency Alerts' }} 
      />
      <Stack.Screen 
        name="article/[id]" 
        options={{ title: 'Article' }} 
      />
    </Stack>
  );
}