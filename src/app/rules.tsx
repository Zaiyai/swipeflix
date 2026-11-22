// Host Controls / Deck Rules Screen – faithful React Native port of sample.ts RulesScreen
// Route: /rules
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  GestureResponderEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../theme/ThemeProvider";

export default function RulesScreen() {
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
  const userInitial = (userNick.trim().charAt(0) || "M").toUpperCase();

  const initialLimit = params.limit ? parseInt(params.limit, 10) : 20;
  const initialMode = params.mode === "all-deck" ? "all-deck" : "first-match";

  const [limit, setLimit] = useState<number>(
    isNaN(initialLimit) ? 20 : Math.max(10, Math.min(30, initialLimit))
  );
  const [mode, setMode] = useState<"first-match" | "all-deck">(initialMode);
  const [savedAlert, setSavedAlert] = useState(false);
  const [copied, setCopied] = useState(false);

  // Status dot pulsing animation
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

  // Track measurement for the slider
  const trackLayoutRef = useRef<{ x: number; width: number }>({ x: 0, width: 0 });
  const trackViewRef = useRef<any>(null);

  // Percentage for current limit: min 10, max 30, range 20
  const pct = Math.max(0, Math.min(100, ((limit - 10) / 20) * 100));

  const handleCopyRoom = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(roomCode).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = () => {
    setSavedAlert(true);
    setTimeout(() => {
      router.replace({
        pathname: "/lobby",
        params: {
          code: roomCode,
          nick: userNick,
          limit: limit.toString(),
          mode: mode,
        },
      });
    }, 600);
  };

  const measureTrack = () => {
    if (trackViewRef.current && trackViewRef.current.measureInWindow) {
      trackViewRef.current.measureInWindow((x: number, _y: number, width: number) => {
        if (width > 0) {
          trackLayoutRef.current = { x, width };
        }
      });
    }
  };

  const handleSliderTouch = (evt: GestureResponderEvent) => {
    const pageX = evt.nativeEvent.pageX;
    const { x, width } = trackLayoutRef.current;
    if (width > 0) {
      const relX = pageX - x;
      const clampedPct = Math.max(0, Math.min(1, relX / width));
      const newLimit = Math.round(10 + clampedPct * 20);
      setLimit(newLimit);
    }
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.surface }]}>
      {/* ─── UNIVERSAL APP HEADER ─── */}
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top,
            backgroundColor: "rgba(17, 19, 25, 0.92)",
            borderBottomColor: colors.surfaceContainerHighest + "66", // 40%
          },
        ]}
      >
        <View style={styles.headerInner}>
          {/* Header Left: Back Button + Brand Wordmark */}
          <View style={styles.headerLeft}>
            <Pressable
              onPress={() => router.navigate("/lobby")}
              style={({ pressed }) => [
                styles.backButton,
                {
                  backgroundColor: colors.surfaceContainer,
                  borderColor: colors.surfaceContainerHighest,
                },
                pressed && { opacity: 0.8, transform: [{ scale: 0.92 }] },
              ]}
              accessibilityLabel="Back"
            >
              <MaterialIcons name="arrow-back" size={20} color="#ffffff" />
            </Pressable>

            <Pressable onPress={() => router.navigate("/lobby")}>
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
            </Pressable>
          </View>

          {/* Header Right Actions */}
          <View style={styles.headerRight}>
            {/* Copy Room Pill */}
            <Pressable
              onPress={handleCopyRoom}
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
                name={copied ? "checkmark" : "copy-outline"}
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

            {/* User Initial Avatar */}
            <View
              style={[
                styles.headerAvatar,
                { backgroundColor: colors.primaryContainer },
              ]}
            >
              <Text
                style={[
                  styles.headerAvatarText,
                  { fontFamily: typography.headlineLg.fontFamily },
                ]}
              >
                {userInitial}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* ─── MAIN CONTENT ─── */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.mainContent,
          {
            paddingTop: insets.top + 64 + 16,
            paddingBottom: insets.bottom + 24,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.contentWrapper}>
          {/* Section Header */}
          <View style={styles.sectionHeader}>
            <Text
              style={[
                styles.screenTitle,
                { fontFamily: typography.headlineLg.fontFamily },
              ]}
            >
              Deck Rules
            </Text>
            <Text
              style={[
                styles.screenSubtitle,
                { fontFamily: typography.bodyMd.fontFamily },
              ]}
            >
              Customize how your watch party swipes and picks tonight&apos;s feature.
            </Text>
          </View>

          {/* ─── 1. MOVIE LIMIT SELECTOR CARD ─── */}
          <View
            style={[
              styles.limitCard,
              {
                backgroundColor: colors.surfaceContainerLow, // #1b1c1c
                borderColor: "rgba(255, 255, 255, 0.05)",
              },
            ]}
          >
            {/* Top row: Counter Label + +/- Steppers */}
            <View style={styles.limitHeaderRow}>
              <View style={styles.limitLabelCol}>
                <Text
                  style={[
                    styles.limitCountText,
                    { fontFamily: typography.headlineLg.fontFamily },
                  ]}
                >
                  {limit} Movies
                </Text>
                <Text
                  style={[
                    styles.limitSubText,
                    { fontFamily: typography.bodySm.fontFamily },
                  ]}
                >
                  Trending TMDB Premiere Deck
                </Text>
              </View>

              <View style={styles.stepperButtonsRow}>
                {/* Decrease Button */}
                <Pressable
                  onPress={() => setLimit((prev) => Math.max(10, prev - 1))}
                  style={({ pressed }) => [
                    styles.stepperBtn,
                    {
                      backgroundColor: colors.surfaceContainerHigh, // #292a2a
                      borderColor: "rgba(255, 255, 255, 0.05)",
                    },
                    pressed && {
                      transform: [{ scale: 0.9 }],
                      backgroundColor: colors.surfaceContainerHighest,
                    },
                  ]}
                  accessibilityLabel="Decrease movie limit"
                >
                  <MaterialIcons name="remove" size={20} color="#ffffff" />
                </Pressable>

                {/* Increase Button */}
                <Pressable
                  onPress={() => setLimit((prev) => Math.min(30, prev + 1))}
                  style={({ pressed }) => [
                    styles.stepperBtn,
                    {
                      backgroundColor: colors.surfaceContainerHigh, // #292a2a
                      borderColor: "rgba(255, 255, 255, 0.05)",
                    },
                    pressed && {
                      transform: [{ scale: 0.9 }],
                      backgroundColor: colors.surfaceContainerHighest,
                    },
                  ]}
                  accessibilityLabel="Increase movie limit"
                >
                  <MaterialIcons name="add" size={20} color="#ffffff" />
                </Pressable>
              </View>
            </View>

            {/* Slider Bar & Thumb */}
            <View style={styles.sliderContainer}>
              <View
                ref={trackViewRef}
                onLayout={measureTrack}
                onStartShouldSetResponder={() => true}
                onMoveShouldSetResponder={() => true}
                onResponderGrant={(evt) => {
                  measureTrack();
                  handleSliderTouch(evt);
                }}
                onResponderMove={handleSliderTouch}
                style={styles.sliderTrackWrapper}
              >
                {/* Background Track */}
                <View
                  style={[
                    styles.sliderTrackBg,
                    { backgroundColor: colors.surfaceContainerHighest }, // #343535
                  ]}
                >
                  {/* Active Crimson Fill */}
                  <View
                    style={[
                      styles.sliderTrackFill,
                      {
                        width: `${pct}%`,
                        backgroundColor: colors.primaryContainer, // #e50914
                      },
                    ]}
                  />
                </View>

                {/* Draggable Glowing Thumb */}
                <View
                  style={[
                    styles.sliderThumb,
                    {
                      left: `${pct}%`,
                      backgroundColor: colors.primaryContainer, // #e50914
                    },
                  ]}
                >
                  <View style={styles.sliderThumbInnerDot} />
                </View>
              </View>

              {/* Preset Markers (10 Quick, 20 Standard, 30 Marathon) */}
              <View style={styles.presetsRow}>
                <Pressable
                  onPress={() => setLimit(10)}
                  style={styles.presetColStart}
                  accessibilityLabel="Set limit to 10 Quick"
                >
                  <Text
                    style={[
                      styles.presetNumber,
                      {
                        fontFamily: typography.labelMd.fontFamily,
                        color: limit === 10 ? colors.primaryContainer : "#ffffff",
                      },
                    ]}
                  >
                    10
                  </Text>
                  <Text
                    style={[
                      styles.presetLabel,
                      { fontFamily: typography.bodySm.fontFamily },
                    ]}
                  >
                    Quick
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => setLimit(20)}
                  style={styles.presetColCenter}
                  accessibilityLabel="Set limit to 20 Standard"
                >
                  <Text
                    style={[
                      styles.presetNumber,
                      {
                        fontFamily: typography.labelMd.fontFamily,
                        color: limit === 20 ? colors.primaryContainer : "#ffffff",
                      },
                    ]}
                  >
                    20
                  </Text>
                  <Text
                    style={[
                      styles.presetLabel,
                      { fontFamily: typography.bodySm.fontFamily },
                    ]}
                  >
                    Standard
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => setLimit(30)}
                  style={styles.presetColEnd}
                  accessibilityLabel="Set limit to 30 Marathon"
                >
                  <Text
                    style={[
                      styles.presetNumber,
                      {
                        fontFamily: typography.labelMd.fontFamily,
                        color: limit === 30 ? colors.primaryContainer : "#ffffff",
                      },
                    ]}
                  >
                    30
                  </Text>
                  <Text
                    style={[
                      styles.presetLabel,
                      { fontFamily: typography.bodySm.fontFamily },
                    ]}
                  >
                    Marathon
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>

          {/* ─── 2. GAME RESOLUTION MODE SELECTOR ─── */}
          <View style={styles.modeSection}>
            <Text
              style={[
                styles.modeSectionTitle,
                { fontFamily: typography.headlineLg.fontFamily },
              ]}
            >
              Game Resolution Mode
            </Text>

            <View style={styles.modeGrid}>
              {/* Option 1: First Match */}
              <Pressable
                onPress={() => setMode("first-match")}
                style={({ pressed }) => [
                  styles.modeCard,
                  mode === "first-match"
                    ? [
                        styles.modeCardSelected,
                        {
                          backgroundColor: colors.surfaceContainer, // #1f2020
                          borderColor: colors.primaryContainer, // #e50914
                        },
                      ]
                    : [
                        styles.modeCardUnselected,
                        {
                          backgroundColor: colors.surfaceContainerLow, // #1b1c1c
                          borderColor: "transparent",
                        },
                      ],
                  pressed && { transform: [{ scale: 0.96 }] },
                ]}
              >
                <View
                  style={[
                    styles.modeIconBox,
                    mode === "first-match"
                      ? { backgroundColor: colors.primaryContainer }
                      : { backgroundColor: colors.surfaceContainerHighest },
                  ]}
                >
                  <MaterialIcons
                    name="bolt"
                    size={20}
                    color={mode === "first-match" ? "#ffffff" : "rgba(255, 255, 255, 0.6)"}
                  />
                </View>

                <View style={styles.modeCardContent}>
                  <View style={styles.modeTitleRow}>
                    <Text
                      style={[
                        styles.modeTitleText,
                        { fontFamily: typography.headlineLg.fontFamily },
                      ]}
                      numberOfLines={1}
                    >
                      First Match
                    </Text>
                    {mode === "first-match" && (
                      <MaterialIcons
                        name="check-circle"
                        size={18}
                        color={colors.primaryContainer}
                      />
                    )}
                  </View>
                  <Text
                    style={[
                      styles.modeDescText,
                      { fontFamily: typography.bodySm.fontFamily },
                    ]}
                    numberOfLines={2}
                  >
                    Instant win when everyone likes
                  </Text>
                </View>
              </Pressable>

              {/* Option 2: All Deck */}
              <Pressable
                onPress={() => setMode("all-deck")}
                style={({ pressed }) => [
                  styles.modeCard,
                  mode === "all-deck"
                    ? [
                        styles.modeCardSelected,
                        {
                          backgroundColor: colors.surfaceContainer, // #1f2020
                          borderColor: colors.primaryContainer, // #e50914
                        },
                      ]
                    : [
                        styles.modeCardUnselected,
                        {
                          backgroundColor: colors.surfaceContainerLow, // #1b1c1c
                          borderColor: "transparent",
                        },
                      ],
                  pressed && { transform: [{ scale: 0.96 }] },
                ]}
              >
                <View
                  style={[
                    styles.modeIconBox,
                    mode === "all-deck"
                      ? { backgroundColor: colors.primaryContainer }
                      : { backgroundColor: colors.surfaceContainerHighest },
                  ]}
                >
                  <MaterialIcons
                    name="flag"
                    size={20}
                    color={mode === "all-deck" ? "#ffffff" : "rgba(255, 255, 255, 0.6)"}
                  />
                </View>

                <View style={styles.modeCardContent}>
                  <View style={styles.modeTitleRow}>
                    <Text
                      style={[
                        styles.modeTitleText,
                        { fontFamily: typography.headlineLg.fontFamily },
                      ]}
                      numberOfLines={1}
                    >
                      All Deck
                    </Text>
                    {mode === "all-deck" && (
                      <MaterialIcons
                        name="check-circle"
                        size={18}
                        color={colors.primaryContainer}
                      />
                    )}
                  </View>
                  <Text
                    style={[
                      styles.modeDescText,
                      { fontFamily: typography.bodySm.fontFamily },
                    ]}
                    numberOfLines={2}
                  >
                    Swipe all, rank best group scores
                  </Text>
                </View>
              </Pressable>
            </View>
          </View>

          {/* ─── 3. INFO CALLOUT BANNER ─── */}
          <View
            style={[
              styles.infoCalloutBanner,
              {
                backgroundColor: colors.surfaceContainerLow,
                borderColor: "rgba(255, 255, 255, 0.05)",
              },
            ]}
          >
            <View
              style={[
                styles.infoCalloutIconCircle,
                { backgroundColor: "rgba(229, 9, 20, 0.20)" },
              ]}
            >
              <MaterialIcons
                name="celebration"
                size={18}
                color={colors.primaryContainer}
              />
            </View>
            <Text
              style={[
                styles.infoCalloutText,
                { fontFamily: typography.bodyMd.fontFamily },
              ]}
            >
              {mode === "first-match" ? (
                <>
                  <Text
                    style={[
                      styles.infoCalloutBold,
                      { fontFamily: typography.headlineSm.fontFamily },
                    ]}
                  >
                    Unanimous Sprint:{" "}
                  </Text>
                  As soon as all joined friends swipe right on the exact same movie, the
                  confetti celebration triggers instantly!
                </>
              ) : (
                <>
                  <Text
                    style={[
                      styles.infoCalloutBold,
                      { fontFamily: typography.headlineSm.fontFamily },
                    ]}
                  >
                    Full Deck Showdown:{" "}
                  </Text>
                  Everyone swipes through the entire deck, then the highest-scoring group
                  favorites are ranked on the podium.
                </>
              )}
            </Text>
          </View>

          {/* ─── 4. SAVE CTA BUTTON ─── */}
          <View style={styles.saveBtnWrapper}>
            <Pressable
              onPress={handleSave}
              style={({ pressed }) => [
                styles.saveButton,
                {
                  backgroundColor: colors.primaryContainer,
                  shadowColor: colors.primaryContainer,
                },
                pressed && {
                  backgroundColor: "#b80710",
                  transform: [{ scale: 0.98 }],
                },
              ]}
              accessibilityLabel={savedAlert ? "Rules Saved!" : "Save & Back to Lobby"}
            >
              <MaterialIcons name="check" size={20} color="#ffffff" style={styles.saveBtnIcon} />
              <Text
                style={[
                  styles.saveBtnText,
                  { fontFamily: typography.headlineLg.fontFamily },
                ]}
              >
                {savedAlert ? "Rules Saved!" : "Save & Back to Lobby"}
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 50,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerInner: {
    height: 64,
    maxWidth: 440,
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
    gap: 8,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    marginRight: 2,
  },
  brandText: {
    fontSize: 26,
    letterSpacing: 1.5,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  headerRoomPill: {
    minHeight: 38,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
    borderWidth: 1,
  },
  headerRoomText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 0.8,
  },
  headerStatusPill: {
    minHeight: 38,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    borderRadius: 9999,
    borderWidth: 1,
  },
  pulsingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  headerStatusText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "600",
  },
  headerAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  headerAvatarText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "700",
  },
  scrollView: {
    flex: 1,
  },
  mainContent: {
    flexGrow: 1,
    alignItems: "center",
  },
  contentWrapper: {
    width: "100%",
    maxWidth: 440,
    paddingHorizontal: 16,
    gap: 20,
  },
  sectionHeader: {
    flexDirection: "column",
    gap: 4,
    marginTop: 4,
  },
  screenTitle: {
    fontSize: 34,
    color: "#ffffff",
    letterSpacing: 0.8,
    lineHeight: 38,
  },
  screenSubtitle: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.70)",
    lineHeight: 20,
  },
  limitCard: {
    flexDirection: "column",
    gap: 16,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  limitHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  limitLabelCol: {
    flexDirection: "column",
  },
  limitCountText: {
    fontSize: 24,
    color: "#ffffff",
    letterSpacing: 0.8,
    lineHeight: 28,
  },
  limitSubText: {
    fontSize: 12,
    color: "rgba(255, 255, 255, 0.70)",
    marginTop: 2,
  },
  stepperButtonsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepperBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  sliderContainer: {
    flexDirection: "column",
    gap: 8,
    paddingTop: 4,
  },
  sliderTrackWrapper: {
    position: "relative",
    width: "100%",
    height: 24,
    justifyContent: "center",
  },
  sliderTrackBg: {
    width: "100%",
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
  },
  sliderTrackFill: {
    height: "100%",
    borderRadius: 4,
  },
  sliderThumb: {
    position: "absolute",
    width: 20,
    height: 20,
    borderRadius: 10,
    marginLeft: -10,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#e50914",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 6,
  },
  sliderThumbInnerDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ffffff",
  },
  presetsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 4,
  },
  presetColStart: {
    flexDirection: "column",
    alignItems: "flex-start",
    minHeight: 36,
    justifyContent: "center",
  },
  presetColCenter: {
    flexDirection: "column",
    alignItems: "center",
    minHeight: 36,
    justifyContent: "center",
  },
  presetColEnd: {
    flexDirection: "column",
    alignItems: "flex-end",
    minHeight: 36,
    justifyContent: "center",
  },
  presetNumber: {
    fontSize: 12,
    fontWeight: "700",
  },
  presetLabel: {
    fontSize: 12,
    color: "rgba(255, 255, 255, 0.60)",
    marginTop: 1,
  },
  modeSection: {
    flexDirection: "column",
    gap: 8,
  },
  modeSectionTitle: {
    fontSize: 24,
    color: "#ffffff",
    letterSpacing: 0.8,
  },
  modeGrid: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  },
  modeCard: {
    flex: 1,
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 8,
    padding: 14,
    borderRadius: 12,
    borderWidth: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  modeCardSelected: {
    borderColor: "#e50914",
  },
  modeCardUnselected: {
    borderColor: "transparent",
  },
  modeIconBox: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 3,
  },
  modeCardContent: {
    width: "100%",
    flexDirection: "column",
    gap: 2,
  },
  modeTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
  },
  modeTitleText: {
    fontSize: 17,
    color: "#ffffff",
    letterSpacing: 0.5,
    flex: 1,
  },
  modeDescText: {
    fontSize: 12,
    color: "rgba(255, 255, 255, 0.60)",
    lineHeight: 16,
  },
  infoCalloutBanner: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
  },
  infoCalloutIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  infoCalloutText: {
    flex: 1,
    fontSize: 12,
    color: "rgba(255, 255, 255, 0.70)",
    lineHeight: 18,
  },
  infoCalloutBold: {
    color: "#ffffff",
    fontWeight: "600",
  },
  saveBtnWrapper: {
    paddingTop: 8,
    paddingBottom: 24,
  },
  saveButton: {
    width: "100%",
    minHeight: 52,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 9999,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  saveBtnIcon: {
    fontWeight: "bold",
  },
  saveBtnText: {
    fontSize: 20,
    color: "#ffffff",
    letterSpacing: 1.2,
  },
});
