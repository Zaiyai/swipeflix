import { Stack, Redirect } from "expo-router";
import { ThemeProvider } from "../theme/ThemeProvider";
import { useFonts, BebasNeue_400Regular } from "@expo-google-fonts/bebas-neue";
import { SpaceGrotesk_700Bold, SpaceGrotesk_600SemiBold } from "@expo-google-fonts/space-grotesk";
import { Inter_400Regular } from "@expo-google-fonts/inter";
import { View, ActivityIndicator } from "react-native";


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
      <Stack />
    </ThemeProvider>
  );

  return <Stack />;
}
