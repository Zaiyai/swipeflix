// Join Room Screen – implements the Join Room UI based on the design specification
// Route: /join-room (Expo Router automatically maps src/app/join-room.tsx)

import React, { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { router, Link } from "expo-router";

// Re‑use the Header component logic from sample.ts (slightly adapted for React Native)
function Header({ onBack }: { onBack?: () => void }) {
  return (
    <View style={styles.header}> {/* fixed top area */}
      <View style={styles.headerInner}>
        {onBack && (
          <Pressable onPress={onBack} style={styles.backBtn} accessibilityLabel="Back">
            <Text style={styles.backIcon}>←</Text>
          </Pressable>
        )}
        <Link href="/" asChild>
          <Pressable style={styles.titleBtn} accessibilityLabel="Home">
            <Text style={styles.title}>SWIPEFLIX</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}

export default function JoinRoomScreen() {
  const [roomCode, setRoomCode] = useState("");
  const [error, setError] = useState("");

  const handleJoin = () => {
    // Simple validation – code must be 4‑6 alphanumeric characters
    const trimmed = roomCode.trim().toUpperCase();
    if (!/^[A-Z0-9]{4,6}$/.test(trimmed)) {
      setError("Enter a valid 4‑6 character room code");
      return;
    }
    setError("");
    // In a real app we would verify the code with the backend.
    // For now, navigate to the lobby (placeholder route).
    router.push({ pathname: "/lobby", params: { code: trimmed } });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Header onBack={() => router.back()} />
      <View style={styles.content}>
        <Text style={styles.heading}>Join a Watch Room</Text>
        <Text style={styles.sub}>Enter the invitation code provided by the host.</Text>
        <TextInput
          style={styles.input}
          placeholder="Room code (e.g. FLIX‑8429)"
          placeholderTextColor="#888"
          autoCapitalize="characters"
          autoCorrect={false}
          value={roomCode}
          onChangeText={setRoomCode}
          maxLength={6}
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <Pressable
          style={({ pressed }) => [
            styles.joinBtn,
            pressed && styles.joinBtnPressed,
            roomCode.length < 4 && styles.joinBtnDisabled,
          ]}
          onPress={handleJoin}
          disabled={roomCode.length < 4}
          accessibilityLabel="Join Room"
        >
          <Text style={styles.joinBtnText}>Join Room</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  // Layout basics – matches the dark, cinematic theme from the design doc
  container: {
    flex: 1,
    backgroundColor: "#121414", // surface (dark)
  },
  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 56,
    backgroundColor: "rgba(17, 19, 25, 0.9)",
    justifyContent: "center",
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#282a30", // surface‑container‑high
  },
  headerInner: {
    flexDirection: "row",
    alignItems: "center",
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#1e1f26",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  backIcon: {
    color: "#e2e2eb",
    fontSize: 18,
  },
  titleBtn: {
    // clickable area for the brand wordmark
  },
  title: {
    fontFamily: "Bebas Neue",
    fontSize: 24,
    color: "#e50914", // primary / brand‑red
    letterSpacing: 1,
  },
  content: {
    flex: 1,
    paddingTop: 80, // leave space for header
    alignItems: "center",
    paddingHorizontal: 24,
  },
  heading: {
    fontFamily: "Bebas Neue",
    fontSize: 32,
    color: "#ffffff",
    marginBottom: 8,
  },
  sub: {
    fontFamily: "Inter",
    fontSize: 14,
    color: "rgba(255,255,255,0.70)",
    marginBottom: 24,
    textAlign: "center",
  },
  input: {
    width: "100%",
    height: 48,
    backgroundColor: "#1b1c1c", // surface‑container‑low
    borderRadius: 12,
    paddingHorizontal: 12,
    color: "#e2e2eb",
    fontSize: 16,
    fontFamily: "Inter",
    marginBottom: 12,
  },
  error: {
    color: "#ff3366",
    alignSelf: "flex-start",
    marginBottom: 8,
  },
  joinBtn: {
    width: "100%",
    height: 48,
    backgroundColor: "#e50914", // primary brand red
    borderRadius: 9999,
    alignItems: "center",
    justifyContent: "center",
  },
  joinBtnPressed: {
    opacity: 0.8,
  },
  joinBtnDisabled: {
    backgroundColor: "#7a2a2a",
  },
  joinBtnText: {
    color: "#ffffff",
    fontFamily: "Inter",
    fontWeight: "600",
    fontSize: 16,
  },
});
