// Group Results / Match Celebration Screen – faithful React Native port of sample.ts MatchScreen
// Route: /results
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Animated,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../theme/ThemeProvider";

// ─── Mock Results Data (mirrors sample.ts MatchScreen) ───
const WINNER = {
  title: "Dune: Part Two",
  year: "2024",
  runtime: "2h 46m",
  rating: "8.5",
  cert: "PG-13",
  genres: "Sci-Fi, Adventure",
  votes: 4,
  totalVotes: 4,
  poster:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCrSzkuCGtfnr1tEbiQMetmdEuX7_PVVoIvJYnKXb_7e1-egvhrhwYq3CjL6BPtwuazG4B7meC0EvJVIPGL9ETleDC4JqWEZQRfvp6Wnduwq37Acwm-nOpQVES-bihZCC3Sr-nYIV26GaJzgHJ1TNLwjcHoKVupPO8-MZ07rravZFocXryePySUAKYQrEl2GDSAShBaPb0N3ze9FWGRTvXCib1CIYh5w0OA3YMWk1c",
};

interface RunnerUp {
  rank: number;
  title: string;
  year: string;
  votes: number;
  totalVotes: number;
  detail: string;
  poster: string;
}

const RUNNER_UPS: RunnerUp[] = [
  {
    rank: 2,
    title: "Oppenheimer",
    year: "2023",
    votes: 3,
    totalVotes: 4,
    detail: "Alex, Jordan, Maya",
    poster:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBoXpCdnXghw9DQVHS-2aEUnm0U-mhIYtm6RCOV13WPWElmNBaF49RAhQvYRrtkvrDOCu7s6kzoSKX4own9iXHDKVyUhY56QGFFORCvcRc8g1EJ0YabUfaD5gemtbHJ0AedptvXDtZzC56tLRPubwHgJaVbUeMNUUACWP-ZWJ3R88kAFoPHQeNQZ0ZfOxRD2k0wCrF_Uu-_BF6z2pEue05WrBo_0C9edH8f-KZfnSI",
  },
  {
    rank: 3,
    title: "Past Lives",
    year: "2023",
    votes: 3,
    totalVotes: 4,
    detail: "Drama, Romance",
    poster:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBk9w9Hl7Mv-5pNS34Tzg5LK_r6abxm3xzCbgu7l4CCOlJEAstFn4eRW2XUSGNlfNG6emeQhm7BAE6Iz8GRO9VZktd_jtAtaH9kNZX8_DtpN-Z-r6AZv6aIFWZHGWOWvvhQ0O2RycHQeIPUD-1eiu1quGfNUXcPSnjRNUngwh0pkovCAdabsgZ8iyVnl94q8jipoIUDjUeaAq-kh-_Olm1SD6hWB2-j-GiUGJgm1aE",
  },
  {
    rank: 4,
    title: "Across the Spider-Verse",
    year: "2023",
    votes: 2,
    totalVotes: 4,
    detail: "Animation, Action",
    poster:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDF-RijCMmCz6RqFj3SetvwkttIwK4y1Wrgg8DPdZUphryQQp1NnV8xWDP3ypXRzlA_2T1eIAcHgUkuDIxmto64olnAw3DsBDzWzB58amNOUtjUnYjRTzLf2towfVyq5-Y_Yns9zEZOA5l0qyHM5zaEWVq6g-fUDoDFhbOMkB3DScaBlOQdiemDRJuWfJo7kYM3XPbRrEK8K2eprk5eqCwAlEs6pICeQ-mZntvdCX4",
  },
];

const TOTAL_PLAYERS = 4;

export default function ResultsScreen() {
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

  // Pulsing live-dot animation for the header participant pill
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

  const bebas = typography.headlineLg.fontFamily;
  const spaceBold = typography.headlineMd.fontFamily;
  const spaceSemibold = typography.headlineSm.fontFamily;
  const inter = typography.bodyMd.fontFamily;

  const winnerConsensus = Math.round(
    (WINNER.votes / WINNER.totalVotes) * 100
  );

  const goToLobby = () => {
    router.push({
      pathname: "/lobby",
      params: {
        code: roomCode,
        nick: userNick,
        limit: params.limit,
        mode: params.mode,
      },
    });
  };

  const keepSwiping = () => {
    router.push({
      pathname: "/swiping",
      params: {
        code: roomCode,
        nick: userNick,
        limit: params.limit,
        mode: params.mode,
      },
    });
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.surface }]}>
      {/* ─── TOP NAVIGATION BAR ─── */}
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top,
            backgroundColor: "rgba(18,20,20,0.95)",
            borderBottomColor: "rgba(34,34,34,0.8)",
          },
        ]}
      >
        <View style={styles.headerInner}>
          <Pressable
            onPress={goToLobby}
            accessibilityRole="link"
            accessibilityLabel="Back to lobby"
            style={styles.brandGroup}
          >
            <MaterialIcons
              name="movie"
              size={26}
              color={colors.primaryContainer}
            />
            <Text
              style={[
                styles.brandText,
                { fontFamily: bebas, color: colors.primaryContainer },
              ]}
            >
              SWIPEFLIX
            </Text>
          </Pressable>

          <View style={styles.headerRight}>
            <View
              style={[
                styles.roomPill,
                {
                  backgroundColor: "#191b22",
                  borderColor: "#282a30",
                },
              ]}
            >
              <MaterialIcons
                name="tag"
                size={14}
                color={colors.primaryContainer}
              />
              <Text
                numberOfLines={1}
                style={[
                  styles.roomPillText,
                  { fontFamily: spaceSemibold, color: "#e2e2eb" },
                ]}
              >
                {roomCode}
              </Text>
            </View>

            <View
              style={[
                styles.readyPill,
                {
                  backgroundColor: "#191b22",
                  borderColor: "#282a30",
                },
              ]}
            >
              <Animated.View
                style={[
                  styles.readyDot,
                  {
                    backgroundColor: colors.primaryContainer,
                    opacity: pulseAnim,
                  },
                ]}
              />
              <Text
                style={[styles.readyCount, { fontFamily: spaceSemibold }]}
              >
                {TOTAL_PLAYERS}/{TOTAL_PLAYERS}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* ─── MAIN CONTENT ─── */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: insets.top + 64 + 20,
            paddingBottom: insets.bottom + 40,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.contentWrapper}>
          {/* Subtle cinematic glows */}
          <View pointerEvents="none" style={styles.topGlow} />
          <View pointerEvents="none" style={styles.sideGlow} />

          {/* ─── 1. CELEBRATION HEADER ─── */}
          <View style={styles.celebrationHeader}>
            <View
              style={[
                styles.consensusPill,
                {
                  backgroundColor: "rgba(229,9,20,0.15)",
                  borderColor: "rgba(229,9,20,0.3)",
                },
              ]}
            >
              <MaterialIcons
                name="celebration"
                size={15}
                color={colors.primaryContainer}
              />
              <Text
                style={[
                  styles.consensusPillText,
                  { fontFamily: spaceSemibold },
                ]}
              >
                UNANIMOUS MATCH
              </Text>
              <MaterialIcons
                name="auto-awesome"
                size={15}
                color={colors.primaryContainer}
              />
            </View>

            <Text style={[styles.matchTitle, { fontFamily: bebas }]}>
              IT&apos;S A{" "}
              <Text style={{ color: colors.primaryContainer }}>MATCH!</Text>
            </Text>

            <Text style={[styles.matchSubtitle, { fontFamily: inter }]}>
              All{" "}
              <Text style={[styles.matchSubtitleStrong, { fontFamily: spaceBold }]}>
                {TOTAL_PLAYERS}
              </Text>{" "}
              players swiped right on the champion
            </Text>
          </View>

          {/* ─── 2. WINNER SPOTLIGHT CARD ─── */}
          <LinearGradient
            colors={[
              "rgba(229,9,20,0.6)",
              "#282a30",
              "#191b22",
            ]}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={styles.winnerGradientBorder}
          >
            <View style={styles.winnerCard}>
              {/* Poster hero */}
              <View style={styles.winnerImageWrap}>
                <Image
                  source={{ uri: WINNER.poster }}
                  style={StyleSheet.absoluteFill}
                  contentFit="cover"
                  transition={200}
                />

                <LinearGradient
                  colors={[
                    "rgba(25,27,34,0)",
                    "rgba(25,27,34,0.3)",
                    "#191b22",
                  ]}
                  locations={[0, 0.7, 1]}
                  start={{ x: 0.5, y: 0 }}
                  end={{ x: 0.5, y: 1 }}
                  style={StyleSheet.absoluteFill}
                  pointerEvents="none"
                />

                {/* Top badges */}
                <View style={styles.winnerTopRow}>
                  <View
                    style={[
                      styles.winnerBadge,
                      { backgroundColor: colors.primaryContainer },
                    ]}
                  >
                    <MaterialIcons name="military-tech" size={14} color="#fff" />
                    <Text
                      style={[styles.winnerBadgeText, { fontFamily: spaceBold }]}
                    >
                      #1 WINNER
                    </Text>
                  </View>

                  <View style={styles.winnerRatingPill}>
                    <MaterialIcons name="star" size={14} color="#fbbf24" />
                    <Text
                      style={[
                        styles.winnerRatingScore,
                        { fontFamily: spaceBold },
                      ]}
                    >
                      {WINNER.rating}
                    </Text>
                    <Text style={[styles.winnerRatingOutOf, { fontFamily: inter }]}>
                      /10
                    </Text>
                  </View>
                </View>

                {/* Votes footer overlay */}
                <View style={styles.winnerVotesBarWrap}>
                  <View style={styles.winnerVotesBar}>
                    <View style={styles.winnerHearts}>
                      {Array.from({ length: TOTAL_PLAYERS }).map((_, idx) => (
                        <MaterialIcons
                          key={idx}
                          name="favorite"
                          size={17}
                          color={colors.primaryContainer}
                        />
                      ))}
                    </View>
                    <Text
                      style={[
                        styles.winnerVotesText,
                        { fontFamily: bebas, color: colors.primaryContainer },
                      ]}
                    >
                      {WINNER.votes} / {WINNER.totalVotes} VOTES (
                      {winnerConsensus}%)
                    </Text>
                  </View>
                </View>
              </View>

              {/* Winner metadata */}
              <View style={styles.winnerBody}>
                <View style={styles.winnerTitleRow}>
                  <Text
                    numberOfLines={1}
                    style={[styles.winnerTitle, { fontFamily: bebas }]}
                  >
                    {WINNER.title}
                  </Text>
                  <Text style={[styles.winnerYear, { fontFamily: spaceSemibold }]}>
                    {WINNER.year}
                  </Text>
                </View>

                <View style={styles.winnerMetaRow}>
                  <View style={styles.winnerCertBadge}>
                    <Text
                      style={[
                        styles.winnerCertText,
                        { fontFamily: spaceSemibold },
                      ]}
                    >
                      {WINNER.cert}
                    </Text>
                  </View>
                  <Text style={[styles.winnerMetaText, { fontFamily: inter }]}>
                    {WINNER.runtime}
                  </Text>
                  <Text style={[styles.winnerMetaText, { fontFamily: inter }]}>
                    •
                  </Text>
                  <Text
                    numberOfLines={1}
                    style={[
                      styles.winnerMetaText,
                      styles.winnerGenres,
                      { fontFamily: inter },
                    ]}
                  >
                    {WINNER.genres}
                  </Text>
                </View>

                <View style={styles.consensusBarBlock}>
                  <View style={styles.consensusTrack}>
                    <View
                      style={[
                        styles.consensusFill,
                        { width: `${winnerConsensus}%` },
                      ]}
                    />
                  </View>
                  <View style={styles.consensusLabels}>
                    <Text
                      style={[
                        styles.consensusLabel,
                        { fontFamily: spaceSemibold },
                      ]}
                    >
                      GROUP CONSENSUS
                    </Text>
                    <Text
                      style={[
                        styles.consensusValue,
                        { fontFamily: spaceBold },
                      ]}
                    >
                      {WINNER.votes} of {WINNER.totalVotes} Swiped Right
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </LinearGradient>

          {/* ─── 3. ACTIONS ─── */}
          <View style={styles.actionsRow}>
            <Pressable
              onPress={goToLobby}
              style={({ pressed }) => [
                styles.secondaryAction,
                {
                  backgroundColor: colors.surfaceContainer,
                  borderColor: "#282a30",
                },
                pressed && { opacity: 0.85, transform: [{ scale: 0.97 }] },
              ]}
            >
              <MaterialIcons name="replay" size={18} color="#ffffff" />
              <Text style={[styles.actionText, { fontFamily: bebas }]}>
                New Session
              </Text>
            </Pressable>

            <Pressable
              onPress={keepSwiping}
              style={({ pressed }) => [
                styles.primaryAction,
                { backgroundColor: colors.primaryContainer },
                pressed && { opacity: 0.9, transform: [{ scale: 0.97 }] },
              ]}
            >
              <MaterialIcons name="view-carousel" size={18} color="#ffffff" />
              <Text style={[styles.actionText, { fontFamily: bebas }]}>
                Keep Swiping
              </Text>
            </Pressable>
          </View>

          {/* ─── 4. RUNNER-UP LEADERBOARD ─── */}
          <View style={styles.leaderboardSection}>
            <View style={styles.leaderboardHeader}>
              <View style={styles.leaderboardTitleGroup}>
                <MaterialIcons
                  name="leaderboard"
                  size={20}
                  color={colors.primaryContainer}
                />
                <Text
                  style={[styles.leaderboardTitle, { fontFamily: spaceBold }]}
                >
                  Runner-Up Movies
                </Text>
              </View>
              <Text
                style={[styles.leaderboardHint, { fontFamily: spaceSemibold }]}
              >
                RANKED BY VOTES
              </Text>
            </View>

            <View style={styles.runnerList}>
              {RUNNER_UPS.map((movie) => {
                const isContender = movie.votes >= 3;
                const percent = Math.round(
                  (movie.votes / movie.totalVotes) * 100
                );

                return (
                  <View key={movie.rank} style={styles.runnerCard}>
                    <View style={styles.runnerTopRow}>
                      <View style={styles.rankBadge}>
                        <Text
                          style={[
                            styles.rankText,
                            {
                              fontFamily: spaceSemibold,
                              color: isContender
                                ? "#ffffff"
                                : "rgba(172,136,139,1)",
                            },
                          ]}
                        >
                          #{movie.rank}
                        </Text>
                      </View>

                      <View style={styles.runnerPosterWrap}>
                        <Image
                          source={{ uri: movie.poster }}
                          style={StyleSheet.absoluteFill}
                          contentFit="cover"
                          transition={150}
                        />
                      </View>

                      <View style={styles.runnerInfo}>
                        <View style={styles.runnerTitleRow}>
                          <Text
                            numberOfLines={1}
                            style={[
                              styles.runnerTitle,
                              { fontFamily: bebas },
                            ]}
                          >
                            {movie.title}
                          </Text>
                          <View
                            style={[
                              styles.votesPill,
                              isContender
                                ? {
                                    backgroundColor: "rgba(229,9,20,0.15)",
                                    borderColor: "rgba(229,9,20,0.3)",
                                  }
                                : {
                                    backgroundColor: "#282a30",
                                    borderColor: "#33343b",
                                  },
                            ]}
                          >
                            <Text
                              style={[
                                styles.votesPillText,
                                {
                                  fontFamily: spaceSemibold,
                                  color: isContender
                                    ? colors.primaryContainer
                                    : "rgba(172,136,139,1)",
                                },
                              ]}
                            >
                              {movie.votes}/{movie.totalVotes} Votes
                            </Text>
                          </View>
                        </View>

                        <View style={styles.runnerMetaRow}>
                          <Text
                            style={[styles.runnerMetaText, { fontFamily: inter }]}
                          >
                            {movie.year}
                          </Text>
                          <Text
                            style={[styles.runnerMetaText, { fontFamily: inter }]}
                          >
                            •
                          </Text>
                          <Text
                            numberOfLines={1}
                            style={[
                              styles.runnerMetaText,
                              styles.runnerDetail,
                              { fontFamily: inter },
                            ]}
                          >
                            {movie.detail}
                          </Text>
                        </View>
                      </View>
                    </View>

                    <View style={styles.runnerProgressRow}>
                      <View style={styles.runnerTrack}>
                        <View
                          style={[
                            styles.runnerFill,
                            {
                              width: `${percent}%`,
                              backgroundColor: isContender
                                ? colors.primaryContainer
                                : "rgba(229,9,20,0.8)",
                            },
                          ]}
                        />
                      </View>
                      <Text
                        style={[
                          styles.runnerPercent,
                          { fontFamily: spaceBold },
                        ]}
                      >
                        {percent}%
                      </Text>
                    </View>
                  </View>
                );
              })}
            </View>
          </View>

          {/* ─── 5. TMDB ATTRIBUTION FOOTER ─── */}
          <View style={styles.footer}>
            <View style={styles.footerConsensusRow}>
              <MaterialIcons
                name="verified"
                size={18}
                color={colors.primaryContainer}
              />
              <Text
                style={[styles.footerConsensusText, { fontFamily: spaceBold }]}
              >
                UNANIMOUS CONSENSUS
              </Text>
              <MaterialIcons
                name="verified"
                size={18}
                color={colors.primaryContainer}
              />
            </View>
            <Text style={[styles.footerLegal, { fontFamily: inter }]}>
              This product uses the TMDB API but is not endorsed or certified by
              TMDB.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const cardShadow = Platform.select({
  ios: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.55,
    shadowRadius: 28,
  },
  android: {
    elevation: 14,
  },
  default: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.4,
    shadowRadius: 24,
  },
});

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
    borderBottomWidth: 1,
  },
  headerInner: {
    height: 64,
    width: "100%",
    maxWidth: 448,
    alignSelf: "center",
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  brandGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    flexShrink: 0,
  },
  brandText: {
    fontSize: 28,
    lineHeight: 32,
    letterSpacing: 2,
    textTransform: "uppercase",
    fontWeight: "700",
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexShrink: 1,
  },
  roomPill: {
    minHeight: 38,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
    flexShrink: 1,
  },
  roomPillText: {
    fontSize: 12,
    letterSpacing: 0.4,
    fontWeight: "700",
    flexShrink: 1,
  },
  readyPill: {
    minHeight: 38,
    paddingHorizontal: 10,
    borderRadius: 9999,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
  },
  readyDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  readyCount: {
    fontSize: 12,
    color: "#ffffff",
    fontWeight: "700",
  },

  /* ── Scroll / layout ── */
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
  },
  contentWrapper: {
    width: "100%",
    maxWidth: 448,
    alignSelf: "center",
    gap: 20,
    position: "relative",
  },
  topGlow: {
    position: "absolute",
    top: -20,
    alignSelf: "center",
    width: 320,
    height: 288,
    borderRadius: 160,
    backgroundColor: "rgba(229,9,20,0.12)",
  },
  sideGlow: {
    position: "absolute",
    top: 256,
    right: -32,
    width: 256,
    height: 256,
    borderRadius: 128,
    backgroundColor: "rgba(229,9,20,0.10)",
  },

  /* ── 1. Celebration header ── */
  celebrationHeader: {
    alignItems: "center",
    gap: 6,
    paddingTop: 4,
    zIndex: 1,
  },
  consensusPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 9999,
    borderWidth: 1,
  },
  consensusPillText: {
    fontSize: 11,
    color: "#e50914",
    letterSpacing: 1.6,
    textTransform: "uppercase",
    fontWeight: "700",
  },
  matchTitle: {
    marginTop: 4,
    fontSize: 40,
    lineHeight: 44,
    color: "#ffffff",
    letterSpacing: 1.2,
    textTransform: "uppercase",
    textAlign: "center",
  },
  matchSubtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: "#e5bdc0",
    textAlign: "center",
  },
  matchSubtitleStrong: {
    color: "#ffffff",
    fontWeight: "700",
  },

  /* ── 2. Winner card ── */
  winnerGradientBorder: {
    borderRadius: 16,
    padding: 1,
    ...cardShadow,
  },
  winnerCard: {
    borderRadius: 15,
    backgroundColor: "#191b22",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#282a30",
  },
  winnerImageWrap: {
    width: "100%",
    height: 320,
    backgroundColor: "#0c0e14",
    position: "relative",
  },
  winnerTopRow: {
    position: "absolute",
    top: 12,
    left: 12,
    right: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  winnerBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
    ...Platform.select({
      ios: {
        shadowColor: "#e50914",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
      },
      android: { elevation: 6 },
      default: {},
    }),
  },
  winnerBadgeText: {
    fontSize: 12,
    color: "#ffffff",
    letterSpacing: 0.8,
    textTransform: "uppercase",
    fontWeight: "700",
  },
  winnerRatingPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    backgroundColor: "rgba(17,19,25,0.8)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  winnerRatingScore: {
    fontSize: 12,
    color: "#ffffff",
    fontWeight: "700",
  },
  winnerRatingOutOf: {
    fontSize: 10,
    color: "#ac888b",
  },
  winnerVotesBarWrap: {
    position: "absolute",
    bottom: 12,
    left: 12,
    right: 12,
  },
  winnerVotesBar: {
    width: "100%",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: "rgba(17,19,25,0.9)",
    borderWidth: 1,
    borderColor: "#282a30",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  winnerHearts: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  winnerVotesText: {
    fontSize: 16,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  winnerBody: {
    padding: 16,
    gap: 8,
  },
  winnerTitleRow: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: 8,
  },
  winnerTitle: {
    flexShrink: 1,
    fontSize: 24,
    lineHeight: 28,
    color: "#ffffff",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  winnerYear: {
    fontSize: 12,
    color: "#ac888b",
    fontWeight: "500",
    flexShrink: 0,
  },
  winnerMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  winnerCertBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: "#282a30",
    borderWidth: 1,
    borderColor: "#33343b",
  },
  winnerCertText: {
    fontSize: 11,
    color: "#ffffff",
    fontWeight: "600",
  },
  winnerMetaText: {
    fontSize: 12,
    color: "#ac888b",
  },
  winnerGenres: {
    flexShrink: 1,
  },
  consensusBarBlock: {
    marginTop: 8,
    gap: 6,
  },
  consensusTrack: {
    width: "100%",
    height: 8,
    borderRadius: 9999,
    backgroundColor: "#111319",
    borderWidth: 1,
    borderColor: "#282a30",
    overflow: "hidden",
  },
  consensusFill: {
    height: "100%",
    borderRadius: 9999,
    backgroundColor: "#e50914",
    ...Platform.select({
      ios: {
        shadowColor: "#e50914",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.6,
        shadowRadius: 10,
      },
      android: { elevation: 3 },
      default: {},
    }),
  },
  consensusLabels: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  consensusLabel: {
    fontSize: 11,
    color: "#ac888b",
    letterSpacing: 1,
    textTransform: "uppercase",
    fontWeight: "600",
  },
  consensusValue: {
    fontSize: 12,
    color: "#e50914",
    fontWeight: "700",
  },

  /* ── 3. Actions ── */
  actionsRow: {
    flexDirection: "row",
    gap: 12,
  },
  secondaryAction: {
    flex: 1,
    minHeight: 48,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  primaryAction: {
    flex: 1,
    minHeight: 48,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    ...Platform.select({
      ios: {
        shadowColor: "#e50914",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.35,
        shadowRadius: 12,
      },
      android: { elevation: 6 },
      default: {},
    }),
  },
  actionText: {
    fontSize: 18,
    lineHeight: 22,
    color: "#ffffff",
    letterSpacing: 1,
    textTransform: "uppercase",
  },

  /* ── 4. Leaderboard ── */
  leaderboardSection: {
    gap: 12,
    marginTop: 4,
  },
  leaderboardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  leaderboardTitleGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexShrink: 1,
  },
  leaderboardTitle: {
    fontSize: 18,
    color: "#ffffff",
    fontWeight: "700",
    letterSpacing: -0.2,
  },
  leaderboardHint: {
    fontSize: 11,
    color: "#ac888b",
    letterSpacing: 1,
    textTransform: "uppercase",
    fontWeight: "600",
    flexShrink: 0,
  },
  runnerList: {
    gap: 10,
  },
  runnerCard: {
    width: "100%",
    borderRadius: 12,
    backgroundColor: "#191b22",
    borderWidth: 1,
    borderColor: "#282a30",
    padding: 12,
    gap: 8,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.35,
        shadowRadius: 8,
      },
      android: { elevation: 4 },
      default: {},
    }),
  },
  runnerTopRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  rankBadge: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: "#282a30",
    borderWidth: 1,
    borderColor: "#33343b",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  rankText: {
    fontSize: 12,
    fontWeight: "700",
  },
  runnerPosterWrap: {
    width: 48,
    height: 64,
    borderRadius: 6,
    overflow: "hidden",
    backgroundColor: "#0c0e14",
    borderWidth: 1,
    borderColor: "#282a30",
    flexShrink: 0,
  },
  runnerInfo: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  runnerTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 4,
  },
  runnerTitle: {
    flexShrink: 1,
    fontSize: 16,
    lineHeight: 20,
    color: "#ffffff",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  votesPill: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 9999,
    borderWidth: 1,
    flexShrink: 0,
  },
  votesPillText: {
    fontSize: 11,
    fontWeight: "700",
  },
  runnerMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  runnerMetaText: {
    fontSize: 12,
    color: "#ac888b",
  },
  runnerDetail: {
    flexShrink: 1,
  },
  runnerProgressRow: {
    width: "100%",
    paddingLeft: 40,
    paddingRight: 2,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  runnerTrack: {
    flex: 1,
    height: 6,
    borderRadius: 9999,
    backgroundColor: "#111319",
    borderWidth: 1,
    borderColor: "#282a30",
    overflow: "hidden",
  },
  runnerFill: {
    height: "100%",
    borderRadius: 9999,
  },
  runnerPercent: {
    fontSize: 11,
    color: "#ac888b",
    fontWeight: "700",
    flexShrink: 0,
  },

  /* ── 5. Footer ── */
  footer: {
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: "#222222",
  },
  footerConsensusRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  footerConsensusText: {
    fontSize: 11,
    color: "#e50914",
    letterSpacing: 1.6,
    textTransform: "uppercase",
    fontWeight: "700",
  },
  footerLegal: {
    maxWidth: 320,
    fontSize: 11,
    lineHeight: 17,
    color: "#ac888b",
    textAlign: "center",
  },
});
