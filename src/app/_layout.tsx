import { BebasNeue_400Regular, useFonts } from "@expo-google-fonts/bebas-neue";
import { Inter_400Regular } from "@expo-google-fonts/inter";
import { SpaceGrotesk_600SemiBold, SpaceGrotesk_700Bold } from "@expo-google-fonts/space-grotesk";
import { Redirect, Stack } from "expo-router";
import { ActivityIndicator, View } from "react-native";
import { ThemeProvider } from "../theme/ThemeProvider";


export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    BebasNeue_400Regular,
    SpaceGrotesk_700Bold,
    SpaceGrotesk_600SemiBold,
    Inter_400Regular,
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <ThemeProvider>
      <Redirect href="/join-room" />
      <Stack screenOptions={{ headerShown: false }}/>
    </ThemeProvider>
  );
}
