import { Stack } from "expo-router";
import './globals.css';

export default function RootLayout() {
  return (

    //removing the headers
    <Stack>
      <Stack.Screen 
        name="tabs"
        options={{ headerShown: false }} 
      />
      <Stack.Screen
        name="movie/[id]"
        options={{ headerShown: false }}
      />
    </Stack>
  );
}
