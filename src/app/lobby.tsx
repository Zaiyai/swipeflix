// Lobby Room Screen – faithful React Native port of sample.ts LobbyScreen
// Route: /lobby
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Animated,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../theme/ThemeProvider";

interface Player {
  name: string;
  initial: string;
  isHost: boolean;
  status: string;
}

export default function LobbyScreen() {
  const { colors, typography } = useTheme();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{
    code?: string;
    nick?: string;
    limit?: string;
    mode?: string;
  }>();

  const roomCode = params.code || "FLIX-8429";
  const userNick = params.nick || "Alex";
  const userInitial = (userNick.trim().charAt(0) || "A").toUpperCase();

  const [copied, setCopied] = useState(false);
  const [headerCopied, setHeaderCopied] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);

  const deckSize = params.limit ? parseInt(params.limit, 10) || 20 : 20;
  const gameMode = params.mode === "all-deck" ? "all-deck" : "first-match";

  // Pulse animation for live status dots
  const [pulseAnim] = useState(() => new Animated.Value(1));

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 0.35,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [pulseAnim]);

  const players: Player[] = [
    { name: userNick, initial: userInitial, isHost: true, status: "Host" },
    { name: "Jordan", initial: "J", isHost: false, status: "Ready" },
    { name: "Sam", initial: "S", isHost: false, status: "Ready" },
    { name: "Maya", initial: "M", isHost: false, status: "Ready" },
  ];

  const copyLink = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(roomCode).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const copyHeaderRoom = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(roomCode).catch(() => {});
    }
    setHeaderCopied(true);
    setTimeout(() => setHeaderCopied(false), 2000);
  };

  const handleHostControls = () => {
    router.push({
      pathname: "/rules",
      params: {
        code: roomCode,
        nick: userNick,
        limit: deckSize.toString(),
        mode: gameMode,
      },
    });
  };

  const handleStartSwiping = () => {
    router.push({
      pathname: "/swiping" as any,
      params: {
        code: roomCode,
        nick: userNick,
        limit: deckSize.toString(),
        mode: gameMode,
      },
    });
  };

  const handleLeaveRoom = () => {
    setShowExitModal(false);
    router.replace("/join-room");
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.surface }]}>
      {/* ─── UNIVERSAL TOP HEADER ─── */}
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top,
            backgroundColor: "rgba(17, 19, 25, 0.92)",
            borderBottomColor: colors.surfaceContainerHighest + "66", // 40% opacity
          },
        ]}
      >
        <View style={styles.headerInner}>
          {/* Brand Wordmark */}
          <View style={styles.headerLeft}>
            <Text
              style={[
                styles.brandText,
                {
                  fontFamily: typography.headlineLg.fontFamily,
                  color: colors.primaryContainer, // #e50914
                },
              ]}
            >
              SWIPEFLIX
            </Text>
          </View>

          {/* Header Right Actions */}
          <View style={styles.headerRight}>
            {/* Copy Room Pill */}
            <Pressable
              onPress={copyHeaderRoom}
              style={({ pressed }) => [
                styles.headerRoomPill,
                {
                  backgroundColor: colors.surfaceContainer,
                  borderColor: colors.surfaceContainerHighest,
                },
                pressed && { opacity: 0.8, transform: [{ scale: 0.96 }] },
              ]}
              accessibilityLabel="Copy Room ID"
            >
              <MaterialIcons name="tag" size={15} color={colors.primaryContainer} />
              <Text
                style={[
                  styles.headerRoomText,
                  { fontFamily: typography.bodyMd.fontFamily },
                ]}
              >
                {roomCode}
              </Text>
              <Ionicons
                name={headerCopied ? "checkmark" : "copy-outline"}
                size={14}
                color="rgba(255, 255, 255, 0.6)"
              />
            </Pressable>

            {/* Ready Status Pill (4/4) */}
            <View
              style={[
                styles.headerStatusPill,
                {
                  backgroundColor: colors.surfaceContainerLow,
                  borderColor: colors.surfaceContainerHighest,
                },
              ]}
            >
              <Animated.View
                style={[
                  styles.pulsingDot,
                  {
                    backgroundColor: colors.primaryContainer,
                    opacity: pulseAnim,
                  },
                ]}
              />
              <Text
                style={[
                  styles.headerStatusText,
                  { fontFamily: typography.bodyMd.fontFamily },
                ]}
              >
                4/4
              </Text>
            </View>

            {/* Leave Room Trigger */}
            <Pressable
              onPress={() => setShowExitModal(true)}
              style={({ pressed }) => [
                styles.headerLeaveBtn,
                {
                  backgroundColor: colors.surfaceContainer,
                  borderColor: colors.surfaceContainerHighest,
                },
                pressed && { opacity: 0.8, transform: [{ scale: 0.95 }] },
              ]}
              accessibilityLabel="Leave Room"
            >
              <Ionicons name="log-out-outline" size={18} color="rgba(255, 255, 255, 0.7)" />
            </Pressable>
          </View>
        </View>
      </View>

      {/* ─── MAIN CONTENT ─── */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.mainContent,
          {
            paddingTop: insets.top + 64 + 12,
            paddingBottom: insets.bottom + 24,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.contentWrapper}>
          {/* Top Ambient Crimson Glow */}
          <View style={styles.topGlowAura} pointerEvents="none" />

          {/* ─── 1. ROOM ACCESS CODE HERO CARD ─── */}
          <View
            style={[
              styles.roomCodeCard,
              {
                backgroundColor: colors.surfaceContainerLow,
                borderColor: colors.surfaceContainerHighest + "99", // 60%
              },
            ]}
          >
            {/* Top red accent line gradient */}
            <LinearGradient
              colors={["transparent", colors.primaryContainer, "transparent"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.cardTopAccent}
            />

            <Text
              style={[
                styles.roomCardOverline,
                { fontFamily: typography.bodyMd.fontFamily },
              ]}
            >
              ROOM ACCESS CODE
            </Text>

            <Text
              style={[
                styles.roomCardCode,
                { fontFamily: typography.headlineLg.fontFamily },
              ]}
            >
              {roomCode}
            </Text>

            {/* Dual action buttons */}
            <View style={styles.roomCardButtonsRow}>
              {/* Tap to copy link */}
              <Pressable
                onPress={copyLink}
                style={({ pressed }) => [
                  styles.copyLinkBtn,
                  { backgroundColor: colors.primaryContainer },
                  pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] },
                ]}
              >
                <Ionicons
                  name={copied ? "checkmark" : "copy-outline"}
                  size={18}
                  color="#ffffff"
                />
                <Text
                  style={[
                    styles.copyLinkBtnText,
                    { fontFamily: typography.bodyMd.fontFamily },
                  ]}
                  numberOfLines={1}
                >
                  {copied ? "Link Copied!" : "Tap to Copy Link"}
                </Text>
              </Pressable>

              {/* Host controls */}
              <Pressable
                onPress={handleHostControls}
                style={({ pressed }) => [
                  styles.hostControlsBtn,
                  {
                    backgroundColor: colors.surfaceContainer,
                    borderColor: colors.surfaceContainerHighest,
                  },
                  pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] },
                ]}
              >
                <MaterialIcons
                  name="tune"
                  size={18}
                  color={colors.primaryContainer}
                />
                <Text
                  style={[
                    styles.hostControlsBtnText,
                    { fontFamily: typography.bodyMd.fontFamily },
                  ]}
                  numberOfLines={1}
                >
                  Host Controls
                </Text>
              </Pressable>
            </View>
          </View>

          {/* ─── 2. RULES PREVIEW PILL ─── */}
          <Pressable
            onPress={handleHostControls}
            style={({ pressed }) => [
              styles.rulesPill,
              {
                backgroundColor: colors.surfaceContainerLow,
                borderColor: pressed
                  ? colors.primaryContainer + "66"
                  : colors.surfaceContainerHighest + "99",
              },
            ]}
          >
            <View style={styles.rulesPillLeft}>
              <View
                style={[
                  styles.rulesIconBox,
                  { backgroundColor: "rgba(229, 9, 20, 0.15)" },
                ]}
              >
                <MaterialIcons name="tune" size={18} color={colors.primaryContainer} />
              </View>
              <View>
                <Text
                  style={[
                    styles.rulesPillTitle,
                    { fontFamily: typography.headlineSm.fontFamily },
                  ]}
                >
                  {deckSize} Movies •{" "}
                  {gameMode === "first-match" ? "Unanimous Sprint" : "All Deck Marathon"}
                </Text>
                <Text style={styles.rulesPillSub}>Tap to edit deck & win conditions</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={18} color="rgba(255, 255, 255, 0.4)" />
          </Pressable>

          {/* ─── 3. WATCH PARTY ATTENDEES (CINEMA ARMCHAIR SEATING) ─── */}
          <View
            style={[
              styles.watchPartyCard,
              {
                backgroundColor: colors.surfaceContainerLow,
                borderColor: colors.surfaceContainerHighest + "99",
              },
            ]}
          >
            {/* Watch party header */}
            <View style={styles.watchPartyHeader}>
              <View style={styles.watchPartyTitleGroup}>
                <View
                  style={[
                    styles.groupsIconBox,
                    {
                      backgroundColor: "rgba(229, 9, 20, 0.20)",
                      borderColor: "rgba(229, 9, 20, 0.30)",
                    },
                  ]}
                >
                  <MaterialIcons name="groups" size={18} color={colors.primaryContainer} />
                </View>
                <Text
                  style={[
                    styles.watchPartyTitle,
                    { fontFamily: typography.headlineLg.fontFamily },
                  ]}
                >
                  WATCH PARTY
                </Text>
              </View>

              {/* Status pill 4 of 8 Ready */}
              <View
                style={[
                  styles.attendeesStatusPill,
                  {
                    backgroundColor: colors.surfaceContainer,
                    borderColor: colors.surfaceContainerHighest,
                  },
                ]}
              >
                <Animated.View
                  style={[
                    styles.pulsingDot,
                    {
                      backgroundColor: colors.primaryContainer,
                      opacity: pulseAnim,
                    },
                  ]}
                />
                <Text
                  style={[
                    styles.attendeesStatusText,
                    { fontFamily: typography.bodyMd.fontFamily },
                  ]}
                >
                  4 of 8 Ready
                </Text>
              </View>
            </View>

            {/* Horizontal Seating Row */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.seatingRowContainer}
            >
              {players.map((player, idx) => (
                <View key={idx} style={styles.seatItem}>
                  {/* Cinema Armchair Graphic */}
                  <View style={styles.armchairWrapper}>
                    {/* Armchair backrest */}
                    <LinearGradient
                      colors={["#800a12", "#50060c", "#260306"]}
                      start={{ x: 0.5, y: 0 }}
                      end={{ x: 0.5, y: 1 }}
                      style={[
                        styles.armchairBack,
                        { borderColor: "rgba(229, 9, 20, 0.4)" },
                      ]}
                    >
                      {/* Top headrest decorative strip */}
                      <View style={styles.armchairTopStrip} />

                      {/* Circular Avatar */}
                      <View
                        style={[
                          styles.seatAvatarCircle,
                          {
                            borderColor: player.isHost
                              ? colors.primaryContainer
                              : colors.surfaceContainerHighest,
                          },
                        ]}
                      >
                        <View
                          style={[
                            styles.seatAvatarInner,
                            { backgroundColor: colors.surfaceContainerHighest },
                          ]}
                        >
                          <Text
                            style={[
                              styles.seatAvatarInitial,
                              { fontFamily: typography.bodyMd.fontFamily },
                            ]}
                          >
                            {player.initial}
                          </Text>
                        </View>
                      </View>

                      {/* Left Armrest */}
                      <View style={[styles.armrest, styles.armrestLeft]} />

                      {/* Right Armrest */}
                      <View style={[styles.armrest, styles.armrestRight]} />
                    </LinearGradient>

                    {/* Bottom Cushion Base */}
                    <View style={styles.armchairCushion} />
                  </View>

                  {/* Player Label */}
                  <Text
                    style={[
                      styles.playerNameText,
                      { fontFamily: typography.bodyMd.fontFamily },
                    ]}
                    numberOfLines={1}
                  >
                    {player.name}
                  </Text>
                  <Text
                    style={[
                      styles.playerStatusText,
                      {
                        color: player.isHost
                          ? colors.primaryContainer
                          : "rgba(255, 255, 255, 0.7)",
                        fontWeight: player.isHost ? "700" : "500",
                        fontFamily: typography.bodyMd.fontFamily,
                      },
                    ]}
                  >
                    {player.status}
                  </Text>
                </View>
              ))}

              {/* Open Invite Seat (Seat 5) */}
              <Pressable
                onPress={copyLink}
                style={({ pressed }) => [
                  styles.seatItem,
                  { opacity: pressed ? 1 : 0.75 },
                ]}
              >
                <View style={styles.armchairWrapper}>
                  {/* Dashed Inactive Armchair Back */}
                  <View
                    style={[
                      styles.openSeatBack,
                      {
                        backgroundColor: colors.surfaceContainer,
                        borderColor: colors.outline + "4D", // 30%
                      },
                    ]}
                  >
                    <View
                      style={[
                        styles.openSeatTopStrip,
                        { backgroundColor: colors.surfaceBright },
                      ]}
                    />

                    {/* Plus Icon Circle */}
                    <View
                      style={[
                        styles.openSeatCircle,
                        {
                          backgroundColor: colors.surfaceContainerHigh + "99",
                          borderColor: colors.outlineVariant + "80",
                        },
                      ]}
                    >
                      <Ionicons
                        name="add"
                        size={18}
                        color="rgba(255, 255, 255, 0.5)"
                      />
                    </View>

                    {/* Armrests */}
                    <View
                      style={[
                        styles.openArmrest,
                        styles.armrestLeft,
                        { backgroundColor: colors.surfaceBright + "66" },
                      ]}
                    />
                    <View
                      style={[
                        styles.openArmrest,
                        styles.armrestRight,
                        { backgroundColor: colors.surfaceBright + "66" },
                      ]}
                    />
                  </View>

                  {/* Open Base Cushion */}
                  <View
                    style={[
                      styles.openSeatCushion,
                      { backgroundColor: colors.surfaceContainerHigh },
                    ]}
                  />
                </View>

                <Text
                  style={[
                    styles.openSeatNameText,
                    { fontFamily: typography.bodyMd.fontFamily },
                  ]}
                >
                  Seat 5
                </Text>
                <Text
                  style={[
                    styles.openSeatStatusText,
                    { fontFamily: typography.bodyMd.fontFamily },
                  ]}
                >
                  OPEN
                </Text>
              </Pressable>
            </ScrollView>

            {/* Waiting for friends footer line */}
            <View
              style={[
                styles.watchPartyFooter,
                { borderTopColor: colors.surfaceContainer + "99" },
              ]}
            >
              <Animated.View
                style={[
                  styles.pulsingDot,
                  {
                    backgroundColor: colors.primaryContainer,
                    opacity: pulseAnim,
                  },
                ]}
              />
              <Text
                style={[
                  styles.watchPartyFooterText,
                  { fontFamily: typography.bodyMd.fontFamily },
                ]}
              >
                Waiting for friends to tap the link...
              </Text>
            </View>
          </View>

          {/* ─── 4. START SWIPING CTA ─── */}
          <View style={styles.startCtaSection}>
            <Pressable
              onPress={handleStartSwiping}
              style={({ pressed }) => [
                styles.startSwipingBtn,
                { backgroundColor: colors.primaryContainer },
                pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] },
              ]}
            >
              <Text
                style={[
                  styles.startSwipingBtnText,
                  { fontFamily: typography.headlineLg.fontFamily },
                ]}
              >
                START SWIPING
              </Text>
              <Ionicons name="arrow-forward" size={20} color="#ffffff" />
            </Pressable>

            {/* Helper reassurance */}
            <View style={styles.startHelperRow}>
              <Ionicons
                name="shield-checkmark-outline"
                size={14}
                color="rgba(255, 255, 255, 0.6)"
              />
              <Text
                style={[
                  styles.startHelperText,
                  { fontFamily: typography.bodyMd.fontFamily },
                ]}
              >
                No accounts required • Host starts when group is ready
              </Text>
            </View>
          </View>

          {/* ─── 5. TMDB COMPLIANCE FOOTER ─── */}
          <View style={styles.tmdbFooter}>
            <Text
              style={[
                styles.tmdbFooterLabel,
                { fontFamily: typography.bodyMd.fontFamily },
              ]}
            >
              POWERED BY{" "}
              <Text
                style={[
                  styles.tmdbFooterBrand,
                  { fontFamily: typography.bodyMd.fontFamily },
                ]}
              >
                TMDB
              </Text>{" "}
              • Movie data & high-res posters
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* ─── 6. LEAVE ROOM CONFIRMATION MODAL ─── */}
      <Modal
        visible={showExitModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowExitModal(false)}
      >
        <View style={styles.modalBackdrop}>
          <View
            style={[
              styles.modalCard,
              {
                backgroundColor: colors.surfaceContainer,
                borderColor: colors.surfaceContainerHighest,
              },
            ]}
          >
            <Text
              style={[
                styles.modalTitle,
                { fontFamily: typography.headlineLg.fontFamily },
              ]}
            >
              LEAVE ROOM?
            </Text>

            <Text
              style={[
                styles.modalDesc,
                { fontFamily: typography.bodyMd.fontFamily },
              ]}
            >
              {/* If you leave now, you won't be able to participate in this watch party session unless re-invited. */}
            </Text>

            <View style={styles.modalButtonsRow}>
              <Pressable
                onPress={() => setShowExitModal(false)}
                style={({ pressed }) => [
                  styles.modalCancelBtn,
                  { backgroundColor: colors.surfaceContainerHigh },
                  pressed && { opacity: 0.8 },
                ]}
              >
                <Text
                  style={[
                    styles.modalBtnText,
                    { fontFamily: typography.bodyMd.fontFamily },
                  ]}
                >
                  Cancel
                </Text>
              </Pressable>

              <Pressable
                onPress={handleLeaveRoom}
                style={({ pressed }) => [
                  styles.modalLeaveBtn,
                  { backgroundColor: colors.primaryContainer },
                  pressed && { opacity: 0.85 },
                ]}
              >
                <Text
                  style={[
                    styles.modalBtnText,
                    { fontFamily: typography.bodyMd.fontFamily },
                  ]}
                >
                  Leave Party
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },

  /* ── Universal Header ── */
  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 50,
    borderBottomWidth: 1,
  },
  headerInner: {
    height: 64,
    maxWidth: 448,
    width: "100%",
    alignSelf: "center",
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  brandText: {
    fontSize: 28,
    fontWeight: "700",
    letterSpacing: 2,
    textTransform: "uppercase",
    lineHeight: 32,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  headerRoomPill: {
    minHeight: 36,
    paddingHorizontal: 10,
    borderRadius: 9999,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    borderWidth: 1,
  },
  headerRoomText: {
    fontSize: 12,
    color: "#ffffff",
    fontWeight: "600",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  headerStatusPill: {
    minHeight: 36,
    paddingHorizontal: 10,
    borderRadius: 9999,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
  },
  pulsingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  headerStatusText: {
    fontSize: 12,
    color: "#ffffff",
    fontWeight: "600",
  },
  headerLeaveBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },

  /* ── ScrollView & Structure ── */
  scrollView: {
    flex: 1,
  },
  mainContent: {
    paddingHorizontal: 16,
  },
  contentWrapper: {
    maxWidth: 448,
    width: "100%",
    alignSelf: "center",
    gap: 16,
    position: "relative",
  },

  /* Top glow */
  topGlowAura: {
    position: "absolute",
    top: -24,
    alignSelf: "center",
    width: 256,
    height: 120,
    borderRadius: 128,
    backgroundColor: "rgba(229, 9, 20, 0.16)",
  },

  /* ── 1. Room Code Card ── */
  roomCodeCard: {
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    overflow: "hidden",
    position: "relative",
    marginTop: 4,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  cardTopAccent: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    opacity: 0.8,
  },
  roomCardOverline: {
    fontSize: 11,
    color: "rgba(255, 255, 255, 0.6)",
    letterSpacing: 2,
    textTransform: "uppercase",
    fontWeight: "600",
    marginBottom: 4,
  },
  roomCardCode: {
    fontSize: 36,
    color: "#ffffff",
    letterSpacing: 1.5,
    marginBottom: 12,
    lineHeight: 40,
  },
  roomCardButtonsRow: {
    width: "100%",
    flexDirection: "row",
    gap: 10,
  },
  copyLinkBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 12,
    ...Platform.select({
      ios: {
        shadowColor: "#e50914",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  copyLinkBtnText: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "600",
  },
  hostControlsBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  hostControlsBtnText: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "600",
  },

  /* ── 2. Rules Preview Pill ── */
  rulesPill: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  rulesPillLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flex: 1,
  },
  rulesIconBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  rulesPillTitle: {
    fontSize: 12,
    color: "#ffffff",
    fontWeight: "600",
    lineHeight: 16,
  },
  rulesPillSub: {
    fontSize: 11,
    color: "rgba(255, 255, 255, 0.5)",
    lineHeight: 14,
  },

  /* ── 3. Watch Party Attendees Section ── */
  watchPartyCard: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    overflow: "hidden",
    alignItems: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  watchPartyHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 12,
  },
  watchPartyTitleGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  groupsIconBox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  watchPartyTitle: {
    fontSize: 20,
    color: "#ffffff",
    letterSpacing: 1,
    lineHeight: 24,
  },
  attendeesStatusPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    borderWidth: 1,
  },
  attendeesStatusText: {
    fontSize: 11,
    color: "rgba(255, 255, 255, 0.8)",
    fontWeight: "500",
  },

  /* Cinema Armchairs Horizontal Row */
  seatingRowContainer: {
    paddingVertical: 8,
    paddingHorizontal: 4,
    gap: 12,
    alignItems: "flex-end",
  },
  seatItem: {
    alignItems: "center",
    width: 60,
  },
  armchairWrapper: {
    alignItems: "center",
    position: "relative",
  },
  armchairBack: {
    width: 56,
    height: 64,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderWidth: 1,
    padding: 4,
    alignItems: "center",
    position: "relative",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 6,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  armchairTopStrip: {
    width: 32,
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(229, 9, 20, 0.4)",
    marginBottom: 4,
    opacity: 0.7,
  },
  seatAvatarCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    overflow: "hidden",
  },
  seatAvatarInner: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  seatAvatarInitial: {
    fontSize: 16,
    fontWeight: "700",
    color: "#ffffff",
  },
  armrest: {
    position: "absolute",
    bottom: 4,
    width: 6,
    height: 20,
    borderRadius: 3,
    backgroundColor: "#5a060d",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  armrestLeft: {
    left: -3,
  },
  armrestRight: {
    right: -3,
  },
  armchairCushion: {
    width: 48,
    height: 10,
    backgroundColor: "#400408",
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
  },
  playerNameText: {
    fontSize: 12,
    fontWeight: "500",
    color: "rgba(255, 255, 255, 0.9)",
    maxWidth: 58,
    marginTop: 6,
    textAlign: "center",
  },
  playerStatusText: {
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    textAlign: "center",
  },

  /* Open seat styling */
  openSeatBack: {
    width: 56,
    height: 64,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderWidth: 1,
    borderStyle: "dashed",
    padding: 4,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  openSeatTopStrip: {
    width: 32,
    height: 6,
    borderRadius: 3,
    marginBottom: 6,
    opacity: 0.4,
  },
  openSeatCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
  },
  openArmrest: {
    position: "absolute",
    bottom: 4,
    width: 5,
    height: 16,
    borderRadius: 2.5,
  },
  openSeatCushion: {
    width: 48,
    height: 8,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
  },
  openSeatNameText: {
    fontSize: 11,
    color: "rgba(255, 255, 255, 0.7)",
    marginTop: 6,
    fontWeight: "500",
  },
  openSeatStatusText: {
    fontSize: 9,
    color: "rgba(255, 255, 255, 0.4)",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },

  /* Watch party footer */
  watchPartyFooter: {
    paddingTop: 12,
    marginTop: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderTopWidth: 1,
    width: "100%",
  },
  watchPartyFooterText: {
    fontSize: 12,
    color: "rgba(255, 255, 255, 0.7)",
    letterSpacing: 0.3,
  },

  /* ── 4. Start CTA Section ── */
  startCtaSection: {
    gap: 8,
    paddingTop: 4,
  },
  startSwipingBtn: {
    width: "100%",
    minHeight: 56,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    ...Platform.select({
      ios: {
        shadowColor: "#e50914",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.35,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  startSwipingBtnText: {
    fontSize: 22,
    color: "#ffffff",
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
  startHelperRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  startHelperText: {
    fontSize: 11,
    color: "rgba(255, 255, 255, 0.6)",
    textAlign: "center",
  },

  /* ── 5. TMDB Footer ── */
  tmdbFooter: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 8,
  },
  tmdbFooterLabel: {
    fontSize: 11,
    color: "rgba(255, 255, 255, 0.4)",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  tmdbFooterBrand: {
    fontSize: 12,
    color: "rgba(255, 255, 255, 0.7)",
    fontWeight: "700",
  },

  /* ── 6. Leave Room Modal ── */
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.82)",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  modalCard: {
    width: "100%",
    maxWidth: 360,
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    alignItems: "center",
    gap: 12,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.5,
        shadowRadius: 24,
      },
      android: {
        elevation: 16,
      },
    }),
  },
  modalTitle: {
    fontSize: 30,
    color: "#ffffff",
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
  modalDesc: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.7)",
    textAlign: "center",
    lineHeight: 20,
  },
  modalButtonsRow: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
    marginTop: 8,
  },
  modalCancelBtn: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  modalLeaveBtn: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  modalBtnText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#ffffff",
  },
});
