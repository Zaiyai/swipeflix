// Join Session Screen – faithful React Native port of sample.ts JoinScreen
// Route: /join-room
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import Ionicons from '@expo/vector-icons/Ionicons';
import Octicons from '@expo/vector-icons/Octicons';
import { router } from "expo-router";
import { useState } from "react";
import {
  Animated,
  Easing,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../theme/ThemeProvider";

const HELP_STEPS = [
  {
    title: "Join or Create a Room",
    description: "Enter a shared room code and nickname, or host a new party.",
  },
  {
    title: "Swipe Movie Posters",
    description: "Swipe right to match, left to pass, or tap to flip for details.",
  },
  {
    title: "Instant Match Party",
    description: "When everyone swipes right on the same movie, it's a match.",
  },
];

export default function JoinRoomScreen() {
  const { colors, typography } = useTheme();
  const insets = useSafeAreaInsets();

  const [code, setCode] = useState("");
  const [nick, setNick] = useState("");

  const [showHelp, setShowHelp] = useState(false);
  const [helpAnim] = useState(() => new Animated.Value(0));

  const initialChar = (nick.trim().charAt(0) || "?").toUpperCase();

  const handleJoin = (targetCode?: string) => {
    const cleanCode = (targetCode ?? code).trim().toUpperCase();
    if (!cleanCode) return;
    // Joiners land in the guest lobby (host-only controls hidden)
    router.push({ pathname: "/guest-lobby", params: { code: cleanCode, nick: nick.trim() || "Guest Explorer" } });
  };

  const handlePaste = async () => {
    // On native we'd use Clipboard API; for now just fill a sample code
    setCode("FLIX-8429");
  };

  const handleCreateRoom = () => {
    const newCode = "FLIX-" + Math.floor(1000 + Math.random() * 9000);
    router.push({ pathname: "/lobby", params: { code: newCode, nick: nick.trim() || "Guest Explorer" } });
  };

  const openHelp = () => {
    setShowHelp(true);
    helpAnim.setValue(0);
    Animated.timing(helpAnim, {
      toValue: 1,
      duration: 200,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
  };

  const closeHelp = () => {
    Animated.timing(helpAnim, {
      toValue: 0,
      duration: 160,
      easing: Easing.in(Easing.ease),
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) setShowHelp(false);
    });
  };

  const helpScale = helpAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.95, 1],
  });

  return (
    <View style={[styles.root, { backgroundColor: colors.surface }]}>
      {/* ─── HEADER ─── */}
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top,
            backgroundColor: colors.surface + "CC", // 80% opacity
          },
        ]}
      >
        <View style={styles.headerInner}>
          {/* Brand Wordmark */}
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

          {/* Help & Info Trigger (top-left per 5.7) */}
          <Pressable
            onPress={openHelp}
            style={({ pressed }) => [
              styles.helpBtn,
              { backgroundColor: colors.surfaceContainerHigh + "99" },
              pressed && { opacity: 0.8 },
            ]}
            accessibilityRole="button"
            accessibilityLabel="Help & Info"
            hitSlop={8}
          >
            <Text style={[styles.helpIcon, { color: colors.onSurfaceVariant }]}>?</Text>
          </Pressable>
        </View>
      </View>

      {/* ─── MAIN CONTENT ─── */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.main,
          {
            paddingTop: insets.top + 64 + 8, // header height + extra space
            paddingBottom: insets.bottom + 24,
          },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        {/* ─── Title Section ─── */}
        <View style={styles.titleSection}>
          {/* Badge pill */}
          <View
            style={[
              styles.badgePill,
              { backgroundColor: colors.surfaceContainerHigh },
            ]}
          >
            <Text
              style={[
                styles.badgePillText,
                {
                  color: colors.primaryContainer,
                  fontFamily: typography.labelMd.fontFamily,
                },
              ]}
            >
              MATCH & WATCH
            </Text>
          </View>

          {/* Headline */}
          <Text
            style={[
              styles.headline,
              {
                fontFamily: typography.headlineLg.fontFamily,
                color: "#ffffff",
              },
            ]}
          >
            JOIN SESSION
          </Text>

          {/* Subtitle */}
          <Text style={styles.subtitle}>
            Enter your party room code to start swiping movies together.
          </Text>
        </View>

        {/* ─── Avatar Section ─── */}
        <View style={styles.avatarSection}>
          <View
            style={[
              styles.avatarCircle,
              {
                backgroundColor: colors.surfaceContainerHigh,
                borderColor: colors.primaryContainer + "80", // 50% opacity
              },
            ]}
          >
            <Text
              style={[
                styles.avatarInitial,
                {
                  color: colors.primaryContainer,
                  fontFamily: typography.labelMd.fontFamily,
                },
              ]}
            >
              {initialChar}
            </Text>
            {/* Face badge */}
            <View
              style={[
                styles.avatarBadge,
                { backgroundColor: colors.primaryContainer },
              ]}
            >
              <Text style={styles.avatarBadgeIcon}>☺</Text>
            </View>
          </View>
          <Text
            style={[
              styles.avatarName,
              { fontFamily: typography.labelMd.fontFamily },
            ]}
          >
            {nick.trim() || "Guest Explorer"}
          </Text>
        </View>

        {/* ─── Form Card ─── */}
        <View
          style={[
            styles.formCard,
            {
              backgroundColor: colors.surfaceContainerLow,
              borderColor: colors.outlineVariant + "4D", // 30%
            },
          ]}
        >
          {/* Room Code Field */}
          <View>
            <View style={styles.fieldHeader}>
              <Text
                style={[
                  styles.fieldLabel,
                  { fontFamily: typography.labelMd.fontFamily },
                ]}
              >
                ROOM CODE
              </Text>
              <Pressable onPress={handlePaste} style={styles.pasteBtn}>
                <Text
                  style={[
                    styles.pasteBtnText,
                    { color: colors.primaryContainer },
                  ]}
                >
                  <Octicons name="paste" size={16} style={styles.pasteBtnIcon} /> Paste Code
                </Text>
              </Pressable>
            </View>
            <View style={styles.inputWrapper}>
              <TextInput
                style={[
                  styles.codeInput,
                  {
                    backgroundColor: colors.surfaceContainerHighest,
                    borderColor: colors.outlineVariant + "80",
                    color: "#ffffff",
                    fontFamily: typography.labelMd.fontFamily,
                  },
                ]}
                maxLength={9}
                placeholder="FLIX-8429"
                placeholderTextColor="rgba(255,255,255,0.3)"
                value={code}
                onChangeText={(t) => setCode(t.toUpperCase())}
                autoCapitalize="characters"
                autoCorrect={false}
                textAlign="center"
              />
            </View>
          </View>

          {/* Nickname Field */}
          <View style={{ marginTop: 14 }}>
            <View style={styles.fieldHeader}>
              <Text
                style={[
                  styles.fieldLabel,
                  { fontFamily: typography.labelMd.fontFamily },
                ]}
              >
                YOUR NICKNAME
              </Text>
              <Text style={styles.charCount}>{nick.length}/12</Text>
            </View>
            <TextInput
              style={[
                styles.nickInput,
                {
                  backgroundColor: colors.surfaceContainerHighest,
                  borderColor: colors.outlineVariant + "80",
                  color: "#ffffff",
                },
              ]}
              maxLength={12}
              placeholder="e.g. CinemaLover"
              placeholderTextColor="rgba(255,255,255,0.4)"
              value={nick}
              onChangeText={setNick}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          {/* Recent Room Pill */}
          <View
            style={[
              styles.recentRow,
              {
                backgroundColor: colors.surfaceContainer,
                borderColor: colors.outlineVariant + "33",
              },
            ]}
          >
            <View style={styles.recentLeft}>
              <FontAwesome6 name="clock-rotate-left" size={16} style={[styles.recentIcon, { color: colors.primaryContainer }]} />
              <View>
                <Text style={styles.recentTitle}>Recent Room</Text>
                <Text style={styles.recentSub}>FLIX-8429 • Movie Night</Text>
              </View>
            </View>
            <Pressable
              onPress={() => handleJoin("FLIX-8429")}
              style={[
                styles.rejoinBtn,
                { backgroundColor: colors.surfaceContainerHighest },
              ]}
            >
              <Text
                style={[
                  styles.rejoinText,
                  {
                    color: colors.primaryContainer,
                    fontFamily: typography.labelMd.fontFamily,
                  },
                ]}
              >
                Rejoin
              </Text>
            </Pressable>
          </View>
        </View>

        {/* ─── Bottom Actions ─── */}
        <View style={styles.actions}>
          {/* Enter Lobby (Primary CTA) */}
          <Pressable
            onPress={() => handleJoin()}
            style={({ pressed }) => [
              styles.enterBtn,
              { backgroundColor: colors.primaryContainer },
              pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] },
            ]}
          >
            <Text
              style={[
                styles.enterBtnText,
                { fontFamily: typography.headlineLg.fontFamily },
              ]}
            >
              <Ionicons name="enter-outline" size={24} style={styles.enterIcon} /> ENTER LOBBY
            </Text>
          </Pressable>

          {/* Divider */}
          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text
              style={[
                styles.dividerText,
                { fontFamily: typography.labelMd.fontFamily },
              ]}
            >
              OR HOST A PARTY
            </Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Create a Room (Secondary CTA) */}
          <Pressable
            onPress={handleCreateRoom}
            style={({ pressed }) => [
              styles.createBtn,
              {
                backgroundColor: colors.surfaceContainerHigh,
                borderColor: "rgba(255,255,255,0.1)",
              },
              pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] },
            ]}
          >
            <FontAwesome6 name="plus" size={24} style={[styles.createIcon, { color: colors.primaryContainer }]} />
            <Text
              style={[
                styles.createBtnText,
                { fontFamily: typography.headlineLg.fontFamily },
              ]}
            >
              CREATE A ROOM
            </Text>
          </Pressable>

          {/* Footer note */}
          <Text style={styles.footerNote}>
            Need to join instead? Ask your party host for their 4-digit or 8-character code.
          </Text>
        </View>
      </ScrollView>

      {/* ─── HELP & INFO MODAL (5.7) ─── */}
      <Modal
        visible={showHelp}
        transparent
        animationType="none"
        statusBarTranslucent
        onRequestClose={closeHelp}
      >
        <Animated.View style={[styles.helpBackdrop, { opacity: helpAnim }]}>
          {/* Tapping the scrim dismisses the modal */}
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={closeHelp}
            accessibilityRole="button"
            accessibilityLabel="Close Help & Info"
          />

          <Animated.View
            style={[
              styles.helpCard,
              {
                backgroundColor: colors.surfaceContainer,
                borderColor: colors.outlineVariant + "33",
                opacity: helpAnim,
                transform: [{ scale: helpScale }],
              },
            ]}
          >
            {/* Header */}
            <View style={styles.helpHeader}>
              <Text
                accessibilityRole="header"
                style={[
                  styles.helpTitle,
                  {
                    color: "#ffffff",
                    fontFamily: typography.headlineLg.fontFamily,
                  },
                ]}
              >
                HOW SWIPEFLIX WORKS
              </Text>
              <Pressable
                onPress={closeHelp}
                style={({ pressed }) => [
                  styles.helpCloseBtn,
                  { backgroundColor: colors.surfaceContainerHigh },
                  pressed && { opacity: 0.7 },
                ]}
                accessibilityRole="button"
                accessibilityLabel="Close"
                hitSlop={8}
              >
                <Ionicons name="close" size={18} color={colors.onSurface} />
              </Pressable>
            </View>

            {/* 3-Step Guide */}
            <View style={styles.helpSteps}>
              {HELP_STEPS.map((step, index) => (
                <View key={step.title} style={styles.helpStep}>
                  <View
                    style={[
                      styles.helpStepBadge,
                      {
                        backgroundColor: colors.surfaceContainerHigh,
                        borderColor: colors.primaryContainer + "4D",
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.helpStepNum,
                        {
                          color: colors.primaryContainer,
                          fontFamily: typography.headlineLg.fontFamily,
                        },
                      ]}
                    >
                      {`0${index + 1}`}
                    </Text>
                  </View>
                  <View style={styles.helpStepCopy}>
                    <Text
                      style={[
                        styles.helpStepTitle,
                        { fontFamily: typography.headlineSm.fontFamily },
                      ]}
                    >
                      {step.title}
                    </Text>
                    <Text
                      style={[
                        styles.helpStepDesc,
                        { fontFamily: typography.bodyMd.fontFamily },
                      ]}
                    >
                      {step.description}
                    </Text>
                  </View>
                </View>
              ))}
            </View>

            {/* Primary CTA */}
            <Pressable
              onPress={closeHelp}
              style={({ pressed }) => [
                styles.helpCta,
                { backgroundColor: colors.primaryContainer },
                pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] },
              ]}
              accessibilityRole="button"
            >
              <Text
                style={[
                  styles.helpCtaText,
                  { fontFamily: typography.headlineLg.fontFamily },
                ]}
              >
                GOT IT, LET&apos;S WATCH
              </Text>
            </Pressable>
          </Animated.View>
        </Animated.View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },

  /* ── Header ── */
  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 50,
  },
  headerInner: {
    height: 64,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  brandText: {
    fontSize: 30,
    fontWeight: "700",
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  helpBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  helpIcon: {
    fontSize: 20,
    fontWeight: "600",
  },

  /* ── ScrollView & main ── */
  scrollView: { flex: 1 },
  main: {
    paddingHorizontal: 16,
    gap: 16,
  },

  /* ── Title ── */
  titleSection: {
    alignItems: "center",
    marginTop: 8,
  },
  badgePill: {
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 9999,
    marginBottom: 8,
  },
  badgePillText: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  headline: {
    fontSize: 36,
    letterSpacing: 1.5,
    textTransform: "uppercase",
    color: "#ffffff",
  },
  subtitle: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 12,
    marginTop: 4,
    textAlign: "center",
    lineHeight: 16,
    maxWidth: 260,
  },

  /* ── Avatar ── */
  avatarSection: {
    alignItems: "center",
    marginVertical: -4,
  },
  avatarCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInitial: {
    fontSize: 24,
    fontWeight: "700",
  },
  avatarBadge: {
    position: "absolute",
    bottom: -4,
    right: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarBadgeIcon: {
    fontSize: 12,
    color: "#ffffff",
  },
  avatarName: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 12,
    marginTop: 4,
    letterSpacing: 0.6,
    fontWeight: "500",
  },

  /* ── Form Card ── */
  formCard: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    gap: 14,
  },
  fieldHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  fieldLabel: {
    fontSize: 12,
    letterSpacing: 1.2,
    textTransform: "uppercase",
    color: "rgba(255,255,255,0.7)",
    fontWeight: "700",
  },
  pasteBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  pasteBtnIcon: {
    fontSize: 16,
  },
  enterIcon: {
    fontSize: 24,
  },
  pasteBtnText: {
    fontSize: 12,
    fontWeight: "700",
  },
  inputWrapper: {
    position: "relative",
  },
  codeInput: {
    width: "100%",
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 3,
    textTransform: "uppercase",
  },
  charCount: {
    fontSize: 12,
    color: "rgba(255,255,255,0.5)",
  },
  nickInput: {
    width: "100%",
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
  },

  /* ── Recent Room ── */
  recentRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 8,
    borderRadius: 12,
    borderWidth: 1,
  },
  recentLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  recentIcon: {
    fontSize: 16,
  },
  recentTitle: {
    fontSize: 12,
    color: "#ffffff",
    fontWeight: "600",
    lineHeight: 16,
  },
  recentSub: {
    fontSize: 11,
    color: "rgba(255,255,255,0.6)",
    lineHeight: 14,
  },
  rejoinBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  rejoinText: {
    fontSize: 12,
    fontWeight: "700",
  },

  /* ── Bottom Actions ── */
  actions: {
    marginTop: 8,
    gap: 8,
  },
  enterBtn: {
    width: "100%",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    // shadow
    ...Platform.select({
      ios: {
        shadowColor: "#e50914",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  enterBtnText: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "700",
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginVertical: 4,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  dividerText: {
    fontSize: 11,
    letterSpacing: 1.2,
    textTransform: "uppercase",
    color: "rgba(255,255,255,0.5)",
    fontWeight: "600",
  },
  createBtn: {
    width: "100%",
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  createIcon: {
    fontSize: 20,
    fontWeight: "700",
  },
  createBtnText: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "700",
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
  footerNote: {
    textAlign: "center",
    fontSize: 11,
    color: "rgba(255,255,255,0.5)",
    marginTop: 4,
  },

  /* ── Help & Info Modal (5.7) ── */
  helpBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.75)",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  helpCard: {
    width: "100%",
    maxWidth: 380,
    borderRadius: 16,
    borderWidth: 1,
    padding: 24,
    gap: 20,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 16 },
        shadowOpacity: 0.55,
        shadowRadius: 28,
      },
      android: {
        elevation: 20,
      },
    }),
  },
  helpHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  helpTitle: {
    flex: 1,
    fontSize: 22,
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  helpCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  helpSteps: {
    gap: 16,
  },
  helpStep: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  helpStepBadge: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  helpStepNum: {
    fontSize: 20,
    lineHeight: 22,
    letterSpacing: 0.5,
  },
  helpStepCopy: {
    flex: 1,
    gap: 2,
  },
  helpStepTitle: {
    fontSize: 15,
    color: "#ffffff",
    lineHeight: 20,
  },
  helpStepDesc: {
    fontSize: 13,
    color: "rgba(255,255,255,0.65)",
    lineHeight: 18,
  },
  helpCta: {
    width: "100%",
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  helpCtaText: {
    color: "#ffffff",
    fontSize: 20,
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
});
