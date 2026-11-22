import { useRouter } from "expo-router";
import { Button, StyleSheet, View } from "react-native";

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Button
        title="Go to Lobby"
        // onPress={() => router.push('/lobby')}
      />
      <Button
        title="Go to Swiping"
        // onPress={() => router.push('/swiping')}
      />
      <Button
        title="Go to Results"
        // onPress={() => router.push('/results')}
      />
      <Button
        title="Go to Join Room"
        // onPress={() => router.push('/join-room')}
      />
      <Button
        title="Go to Host Controls"
        // onPress={() => router.push('/host-controls')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
