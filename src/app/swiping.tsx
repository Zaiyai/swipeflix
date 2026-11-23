// Swipe Arena Screen – faithful React Native port of sample.ts SwipeScreen
// Route: /swiping
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Animated,
  Easing,
  PanResponder,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../theme/ThemeProvider";

// --- Mock Data (mirrors sample.ts MOVIES_DATABASE) ---
const MOVIES_DATABASE = [
  {
    id: "dune-2",
    title: "Dune: Part Two",
    year: "2024",
    runtime: "2h 46m",
    rating: "8.6",
    votesCount: "12.4k TMDB votes",
    cert: "PG-13",
    genres: ["Sci-Fi", "Adventure", "Action Drama"],
    director: "Denis Villeneuve",
    synopsis:
      "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the known universe, he endeavors to prevent a terrible future only he can foresee.",
    cast: [
      { name: "Timothée Chalamet", init: "TC" },
      { name: "Zendaya", init: "ZD" },
      { name: "Rebecca Ferguson", init: "RF" },
      { name: "Javier Bardem", init: "JB" },
    ],
    poster:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAyMCiKZaCXhc2wya3QX5QEeA-VTY65jZGNb_pXnVidj4CrE3Sx0yZXpDnJSx-wmxNerniLchy0C4zf-FD8_k8xNNgzvGXob5PYHZZnZyczDS2jh2Ppb_3pyVEBWDGHgveOUFg8i4dW7vMPE711czbBS4r5e-H_oKlUFY_Fe5hkpK1hVCOX7zvmQetPr38tPY_cFS91EP5fafLtyTNe1IrbPoSQPAdRMSs0HcYVP-E",
    bgImg:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDN5NAAhuKeohyBJmjUsreN7oowBNGm_In_ftzNl8Rq16CUqvQjxWN7wHSfepX9YfD3Bu947Y3JWYjWf7mZoPw7Kepba0yfG3EFBtt-8F1wZdOGhp5tdh8g3eNgyquk3ieD-V6IRbOnVqIglT1yGsXsmWLkp0ScTtKAsJqI_nXeKG3PlaJbXJ544WR8orX8402YB9Q6SkWcVl8F2h-HYa6Nt1UVAF6rvQ1ymJrRFXc",
  },
  {
    id: "challengers",
    title: "Challengers",
    year: "2024",
    runtime: "2h 11m",
    rating: "7.7",
    votesCount: "8.1k TMDB votes",
    cert: "R",
    genres: ["Drama", "Romance", "Sport"],
    director: "Luca Guadagnino",
    synopsis:
      "Tashi, a tennis player turned coach, has transformed her husband into a grand slam champion. To jolt him out of a losing streak, she enters him into a challenger event where he faces her former flame.",
    cast: [
      { name: "Zendaya", init: "ZD" },
      { name: "Josh O'Connor", init: "JO" },
      { name: "Mike Faist", init: "MF" },
    ],
    poster:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCsXmxLAon0EJaWUIi1kco22iZDuZiePNrCqyTx3IZETpwbRstLR8ojne6GLmkfG43t3GwWkjze7JFShq-6jidYsb-aJcmMMqazmKgQV_Z4rsV2cSKB436dLBkWAGfJ09k07XCMjvAcAp6yulXtyHecz4GtxIUW6cJxuPHax6s6b12mk_P4b7jIDtZBrXqUwMWqcuz9CZF0_z8LTwzSYeM5kksQ6SQO9HN4wxgM6R8",
    bgImg:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCsXmxLAon0EJaWUIi1kco22iZDuZiePNrCqyTx3IZETpwbRstLR8ojne6GLmkfG43t3GwWkjze7JFShq-6jidYsb-aJcmMMqazmKgQV_Z4rsV2cSKB436dLBkWAGfJ09k07XCMjvAcAp6yulXtyHecz4GtxIUW6cJxuPHax6s6b12mk_P4b7jIDtZBrXqUwMWqcuz9CZF0_z8LTwzSYeM5kksQ6SQO9HN4wxgM6R8",
  },
] as const;

type SwipeDirection = "pass" | "watch";

export default function SwipingScreen() {
  const { colors, typography } = useTheme();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const params = useLocalSearchParams<{
    code?: string;
    nick?: string;
    limit?: string;
    mode?: string;
  }>();

  const roomCode = params.code || "FLIX-8429";
  const userNick = params.nick || "Alex";
  const userInitial = (userNick.trim().charAt(0) || "A").toUpperCase();
  const compactHeader = width < 420;

  const [movieIdx, setMovieIdx] = useState(0);
  const [isDetailsView, setIsDetailsView] = useState(false);
  const [copied, setCopied] = useState(false);

  const movie = MOVIES_DATABASE[movieIdx % MOVIES_DATABASE.length];
  const nextMovie = MOVIES_DATABASE[(movieIdx + 1) % MOVIES_DATABASE.length];

  // Animations
  const [panX] = useState(() => new Animated.Value(0));
  const [flipAnim] = useState(() => new Animated.Value(0));
  const [pulseAnim] = useState(() => new Animated.Value(1));

  // Responsive card sizing so the whole arena fits on short phones
  const dockReserve = 150;
  const cardAreaHeight =
    height - (insets.top + 64) - insets.bottom - dockReserve;
  let cardWidth = Math.min(width - 32, 370);
  let cardHeight = cardWidth * 1.5;
  if (cardHeight > cardAreaHeight && cardAreaHeight > 0) {
    cardHeight = cardAreaHeight;
    cardWidth = cardHeight / 1.5;
  }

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

  const toggleFlip = useCallback(() => {
    const next = !isDetailsView;
    setIsDetailsView(next);
    Animated.timing(flipAnim, {
      toValue: next ? 1 : 0,
      duration: 300,
      easing: Easing.bezier(0.4, 0, 0.2, 1),
      useNativeDriver: false,
    }).start();
  }, [flipAnim, isDetailsView]);

  const resetCard = useCallback(() => {
    setMovieIdx((idx) => idx + 1);
    setIsDetailsView(false);
    flipAnim.setValue(0);
    panX.setValue(0);
  }, [flipAnim, panX]);

  const commitSwipe = useCallback(
    (direction: SwipeDirection) => {
      const distance = Math.max(cardWidth * 1.6, width);
      Animated.timing(panX, {
        toValue: direction === "pass" ? -distance : distance,
        duration: 280,
        easing: Easing.out(Easing.quad),
        useNativeDriver: false,
      }).start(() => {
        if (direction === "watch") {
          // Unanimous match reached – celebrate on the results screen.
          panX.setValue(0);
          router.push({
            pathname: "/results",
            params: {
              code: roomCode,
              nick: userNick,
              limit: params.limit,
              mode: params.mode,
            },
          });
          return;
        }
        resetCard();
      });
    },
    [cardWidth, panX, params.limit, params.mode, resetCard, roomCode, userNick, width]
  );

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_evt, gesture) =>
          Math.abs(gesture.dx) > 8 &&
          Math.abs(gesture.dx) > Math.abs(gesture.dy) * 1.1,
        onPanResponderMove: (_evt, gesture) => {
          panX.setValue(gesture.dx);
        },
        onPanResponderRelease: (_evt, gesture) => {
          const shouldCommit =
            Math.abs(gesture.dx) > 120 || Math.abs(gesture.vx) > 0.8;
          if (shouldCommit) {
            commitSwipe(gesture.dx < 0 ? "pass" : "watch");
          } else {
            Animated.spring(panX, {
              toValue: 0,
              useNativeDriver: false,
              bounciness: 0,
              speed: 20,
            }).start();
          }
        },
        onPanResponderTerminate: () => {
          Animated.spring(panX, {
            toValue: 0,
            useNativeDriver: false,
            bounciness: 0,
            speed: 20,
          }).start();
        },
      }),
    [commitSwipe, panX]
  );

  const copyRoom = () => {
    if (
      typeof navigator !== "undefined" &&
      navigator.clipboard &&
      navigator.clipboard.writeText
    ) {
      navigator.clipboard.writeText(roomCode).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const goToLobby = () => {
    router.push({
      pathname: "/lobby",
      params: { code: roomCode, nick: userNick },
    });
  };

  // Interpolations
  const rotate = panX.interpolate({
    inputRange: [-Math.max(cardWidth, 1), 0, Math.max(cardWidth, 1)],
    outputRange: ["-12deg", "0deg", "12deg"],
    extrapolate: "clamp",
  });
  const passStampOpacity = panX.interpolate({
    inputRange: [-140, -30, 0],
    outputRange: [1, 0, 0],
    extrapolate: "clamp",
  });
  const watchStampOpacity = panX.interpolate({
    inputRange: [0, 30, 140],
    outputRange: [0, 0, 1],
    extrapolate: "clamp",
  });
  const flipRotateY = flipAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "180deg"],
  });
  const frontOpacity = flipAnim.interpolate({
    inputRange: [0, 0.49, 0.5, 1],
    outputRange: [1, 1, 0, 0],
  });
  const backOpacity = flipAnim.interpolate({
    inputRange: [0, 0.49, 0.5, 1],
    outputRange: [0, 0, 1, 1],
  });

  const bebas = typography.headlineLg.fontFamily;
  const spaceSemibold = typography.headlineSm.fontFamily;
  const spaceBold = typography.headlineMd.fontFamily;
  const inter = typography.bodyMd.fontFamily;

  return (
    <View style={[styles.root, { backgroundColor: colors.surface }]}>
      {/* ─── HEADER ─── */}
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top,
            borderBottomColor: "rgba(52,53,53,0.4)",
          },
        ]}
      >
        <View style={styles.headerInner}>
          <Pressable onPress={goToLobby} accessibilityLabel="Back to lobby">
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
            <Pressable
              onPress={copyRoom}
              accessibilityLabel="Copy room code"
              style={({ pressed }) => [
                styles.roomPill,
                {
                  backgroundColor: "rgba(41,42,42,0.8)",
                  borderColor: "rgba(94,63,59,0.3)",
                },
                pressed && { opacity: 0.85, transform: [{ scale: 0.97 }] },
              ]}
            >
              <MaterialIcons
                name="tag"
                size={15}
                color={colors.primaryContainer}
              />
              <Text
                numberOfLines={1}
                style={[styles.roomPillText, { fontFamily: spaceSemibold }]}
              >
                {roomCode}
              </Text>
              <MaterialIcons
                name={copied ? "check" : "content-copy"}
                size={13}
                color="rgba(255,255,255,0.5)"
              />
            </Pressable>

            <View
              style={[
                styles.readyPill,
                {
                  backgroundColor: "rgba(27,28,28,0.9)",
                  borderColor: "rgba(94,63,59,0.3)",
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
              <Text style={[styles.readyCount, { fontFamily: spaceBold }]}>
                4/4
              </Text>
              {!compactHeader && (
                <Text
                  style={[styles.readyLabel, { fontFamily: spaceSemibold }]}
                >
                  READY
                </Text>
              )}
            </View>

            <View
              style={[
                styles.avatar,
                {
                  backgroundColor: colors.surfaceContainerHigh,
                  borderColor: colors.outlineVariant,
                },
              ]}
            >
              <Text style={[styles.avatarText, { fontFamily: spaceBold }]}>
                {userInitial}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* ─── MAIN ─── */}
      <View style={[styles.main, { backgroundColor: colors.surface }]}>
        {/* Ambient crimson glow */}
        <View pointerEvents="none" style={styles.glowWrap}>
          <View style={styles.glowOuter} />
          <View style={styles.glowMid} />
          <View style={styles.glowCore} />
        </View>

        {/* CARD ARENA */}
        <View style={styles.cardArena}>
          <View style={{ width: cardWidth, height: cardHeight }}>
            {/* Stack previews under the active card */}
            <View
              pointerEvents="none"
              style={[
                styles.stackLayer,
                {
                  width: cardWidth,
                  height: cardHeight,
                  backgroundColor: colors.surfaceContainerLowest,
                  opacity: 0.4,
                  transform: [{ translateY: -20 }, { scale: 0.88 }],
                },
              ]}
            />
            <View
              pointerEvents="none"
              style={[
                styles.stackLayer,
                {
                  width: cardWidth,
                  height: cardHeight,
                  backgroundColor: colors.surfaceContainerLow,
                  opacity: 0.7,
                  transform: [{ translateY: -10 }, { scale: 0.94 }],
                },
              ]}
            >
              <Image
                source={{ uri: nextMovie.poster }}
                style={StyleSheet.absoluteFill}
                contentFit="cover"
              />
              <View style={styles.stackDimmer} />
            </View>

            {/* THE MAIN ACTIVE CARD */}
            <Animated.View
              {...panResponder.panHandlers}
              style={[
                styles.card,
                {
                  width: cardWidth,
                  height: cardHeight,
                  borderColor: "rgba(94,63,59,0.3)",
                  backgroundColor: "#161719",
                  transform: [{ translateX: panX }, { rotate }],
                },
              ]}
            >
              {/* Swipe stamps */}
              <Animated.View
                pointerEvents="none"
                style={[
                  styles.stamp,
                  styles.passStamp,
                  { opacity: passStampOpacity },
                ]}
              >
                <MaterialIcons name="close" size={20} color="#ffffff" />
                <Text style={[styles.stampText, { fontFamily: bebas }]}>
                  PASS
                </Text>
              </Animated.View>
              <Animated.View
                pointerEvents="none"
                style={[
                  styles.stamp,
                  styles.watchStamp,
                  { opacity: watchStampOpacity },
                ]}
              >
                <MaterialIcons name="favorite" size={20} color="#ffffff" />
                <Text style={[styles.stampText, { fontFamily: bebas }]}>
                  WATCH
                </Text>
              </Animated.View>

              {/* Flip layer */}
              <Animated.View
                style={[
                  styles.flipLayer,
                  {
                    transform: [{ perspective: 1000 }, { rotateY: flipRotateY }],
                  },
                ]}
              >
                {/* ─── FRONT: POSTER VIEW ─── */}
                <Animated.View
                  pointerEvents={isDetailsView ? "none" : "auto"}
                  style={[
                    styles.face,
                    { opacity: frontOpacity },
                  ]}
                >
                  <Pressable
                    onPress={toggleFlip}
                    style={styles.frontPressable}
                    accessibilityLabel="Flip card for details"
                  >
                    <Image
                      source={{ uri: movie.poster }}
                      style={StyleSheet.absoluteFill}
                      contentFit="cover"
                      transition={200}
                    />

                    {/* Top vignette */}
                    <LinearGradient
                      colors={[
                        "rgba(12,14,20,0.8)",
                        "rgba(12,14,20,0.3)",
                        "rgba(12,14,20,0)",
                      ]}
                      start={{ x: 0.5, y: 0 }}
                      end={{ x: 0.5, y: 1 }}
                      style={styles.topVignette}
                      pointerEvents="none"
                    />

                    {/* Bottom scrim + metadata */}
                    <LinearGradient
                      colors={[
                        "rgba(12,14,20,0)",
                        "rgba(12,14,20,0.9)",
                        "#0c0e14",
                      ]}
                      start={{ x: 0.5, y: 0 }}
                      end={{ x: 0.5, y: 1 }}
                      style={styles.bottomScrim}
                      pointerEvents="none"
                    >
                      <View style={styles.metadataRow}>
                        <View style={styles.certBadge}>
                          <Text
                            style={[
                              styles.certText,
                              { fontFamily: spaceBold },
                            ]}
                          >
                            {movie.cert}
                          </Text>
                        </View>
                        <Text style={[styles.metaText, { fontFamily: spaceSemibold }]}>
                          {movie.year}
                        </Text>
                        <View style={styles.metaDot} />
                        <Text style={[styles.metaText, { fontFamily: spaceSemibold }]}>
                          {movie.runtime}
                        </Text>
                        <View style={styles.ratingBadge}>
                          <MaterialIcons
                            name="star"
                            size={13}
                            color="#facc15"
                          />
                          <Text
                            style={[
                              styles.ratingText,
                              { fontFamily: spaceBold },
                            ]}
                          >
                            {movie.rating}
                          </Text>
                        </View>
                      </View>

                      <Text
                        numberOfLines={2}
                        style={[styles.movieTitle, { fontFamily: bebas }]}
                      >
                        {movie.title}
                      </Text>

                      <View style={styles.genreRow}>
                        {movie.genres.map((genre) => (
                          <View key={genre} style={styles.genrePill}>
                            <Text
                              style={[
                                styles.genreText,
                                { fontFamily: spaceSemibold },
                              ]}
                            >
                              {genre}
                            </Text>
                          </View>
                        ))}
                      </View>
                    </LinearGradient>

                    {/* Participant pill */}
                    <View style={styles.participantPill}>
                      <MaterialIcons
                        name="group"
                        size={16}
                        color={colors.primaryContainer}
                      />
                      <Text
                        style={[
                          styles.participantText,
                          { fontFamily: spaceBold },
                        ]}
                      >
                        4/4
                      </Text>
                    </View>
                  </Pressable>
                </Animated.View>

                {/* ─── BACK: DETAILS VIEW ─── */}
                <Animated.View
                  pointerEvents={isDetailsView ? "auto" : "none"}
                  style={[
                    styles.backFace,
                    {
                      backgroundColor: "rgba(31,32,32,0.97)",
                      opacity: backOpacity,
                      transform: [{ rotateY: "180deg" }],
                    },
                  ]}
                >
                  <Image
                    source={{ uri: movie.bgImg }}
                    style={[
                      StyleSheet.absoluteFill,
                      { opacity: 0.15 },
                    ]}
                    contentFit="cover"
                    blurRadius={12}
                  />
                  <View style={styles.backBgTint} pointerEvents="none" />

                  {/* Top view bar */}
                  <View style={styles.backTopBar}>
                    <Pressable
                      onPress={toggleFlip}
                      accessibilityRole="button"
                      accessibilityLabel="Flip back to movie poster"
                      style={({ pressed }) => [
                        styles.detailsPill,
                        pressed && { opacity: 0.8, transform: [{ scale: 0.97 }] },
                      ]}
                    >
                      <MaterialIcons
                        name="flip-to-back"
                        size={15}
                        color={colors.primaryContainer}
                      />
                      <Text
                        style={[
                          styles.detailsPillText,
                          { fontFamily: spaceSemibold },
                        ]}
                      >
                        Details View
                      </Text>
                    </Pressable>

                    <View style={styles.connectedPill}>
                      <MaterialIcons
                        name="group"
                        size={15}
                        color={colors.primaryContainer}
                      />
                      <Text
                        style={[
                          styles.connectedText,
                          { fontFamily: spaceSemibold },
                        ]}
                      >
                        4/4 Connected
                      </Text>
                    </View>
                  </View>

                  {/* Scrollable details */}
                  <ScrollView
                    key={movie.id}
                    style={styles.backScroll}
                    contentContainerStyle={styles.backScrollContent}
                    showsVerticalScrollIndicator={false}
                    nestedScrollEnabled
                  >
                    <View>
                      <View style={styles.backTitleRow}>
                        <Text
                          numberOfLines={2}
                          style={[
                            styles.backTitle,
                            {
                              fontFamily: bebas,
                              fontSize: cardWidth < 340 ? 26 : 30,
                              lineHeight: cardWidth < 340 ? 28 : 32,
                            },
                          ]}
                        >
                          {movie.title}
                        </Text>
                        <Text
                          style={[styles.backYear, { fontFamily: bebas }]}
                        >
                          {movie.year}
                        </Text>
                      </View>
                      <View style={styles.backMetaRow}>
                        <View style={styles.backMetaItem}>
                          <MaterialIcons
                            name="movie-edit"
                            size={14}
                            color={colors.primaryContainer}
                          />
                          <Text
                            numberOfLines={1}
                            style={[
                              styles.backMetaText,
                              { fontFamily: inter },
                            ]}
                          >
                            {movie.director}
                          </Text>
                        </View>
                        <View style={styles.metaDot} />
                        <View style={styles.backMetaItem}>
                          <MaterialIcons
                            name="schedule"
                            size={14}
                            color={colors.primaryContainer}
                          />
                          <Text
                            style={[
                              styles.backMetaText,
                              { fontFamily: inter },
                            ]}
                          >
                            {movie.runtime}
                          </Text>
                        </View>
                      </View>

                      {/* Full genre list */}
                      <View style={styles.backGenreRow}>
                        {movie.genres.map((genre) => (
                          <View key={genre} style={styles.genrePill}>
                            <Text
                              style={[
                                styles.genreText,
                                { fontFamily: spaceSemibold },
                              ]}
                            >
                              {genre}
                            </Text>
                          </View>
                        ))}
                      </View>
                    </View>

                    {/* Rating & Certification */}
                    <View style={styles.ratingGrid}>
                      <View style={styles.ratingCard}>
                        <View style={styles.ratingIconBox}>
                          <MaterialIcons
                            name="star"
                            size={18}
                            color="#fbbf24"
                          />
                        </View>
                        <View style={styles.ratingCardInfo}>
                          <View style={styles.ratingScoreRow}>
                            <Text
                              style={[
                                styles.ratingScore,
                                { fontFamily: inter },
                              ]}
                            >
                              {movie.rating}
                            </Text>
                            <Text
                              style={[
                                styles.ratingOutOf,
                                { fontFamily: inter },
                              ]}
                            >
                              /10
                            </Text>
                          </View>
                          <Text
                            numberOfLines={1}
                            style={[
                              styles.ratingVotes,
                              { fontFamily: inter },
                            ]}
                          >
                            {movie.votesCount}
                          </Text>
                        </View>
                      </View>

                      <View style={styles.certCard}>
                        <Text
                          style={[styles.certLabel, { fontFamily: bebas }]}
                        >
                          CERTIFICATION
                        </Text>
                        <Text
                          style={[styles.certValue, { fontFamily: bebas }]}
                        >
                          {movie.cert}
                        </Text>
                      </View>
                    </View>

                    {/* Synopsis */}
                    <View style={styles.synopsisCard}>
                      <View style={styles.sectionLabelRow}>
                        <MaterialIcons
                          name="auto-stories"
                          size={15}
                          color={colors.primaryContainer}
                        />
                        <Text
                          style={[styles.sectionLabel, { fontFamily: bebas }]}
                        >
                          SYNOPSIS
                        </Text>
                      </View>
                      <Text
                        style={[styles.synopsisText, { fontFamily: inter }]}
                      >
                        {movie.synopsis}
                      </Text>
                    </View>

                    {/* Key Cast */}
                    <View style={styles.castSection}>
                      <View style={styles.sectionLabelRow}>
                        <MaterialIcons
                          name="groups"
                          size={15}
                          color={colors.primaryContainer}
                        />
                        <Text
                          style={[
                            styles.sectionLabel,
                            styles.sectionLabelMuted,
                            { fontFamily: bebas },
                          ]}
                        >
                          KEY CAST
                        </Text>
                      </View>
                      <View style={styles.castGrid}>
                        {movie.cast.map((actor) => (
                          <View key={actor.name} style={styles.castChip}>
                            <View style={styles.castAvatar}>
                              <Text
                                style={[
                                  styles.castInitial,
                                  { fontFamily: inter },
                                ]}
                              >
                                {actor.init}
                              </Text>
                            </View>
                            <Text
                              numberOfLines={1}
                              style={[styles.castName, { fontFamily: inter }]}
                            >
                              {actor.name}
                            </Text>
                          </View>
                        ))}
                      </View>
                    </View>

                    {/* TMDB attribution (spec §7) */}
                    <Text
                      style={[
                        styles.tmdbAttribution,
                        { fontFamily: inter },
                      ]}
                    >
                      This product uses the TMDB API but is not endorsed or
                      certified by TMDB.
                    </Text>
                  </ScrollView>

                  {/* Bottom hints */}
                  <View style={styles.backHints}>
                    <View style={styles.hintItem}>
                      <MaterialIcons
                        name="arrow-back"
                        size={13}
                        color="rgba(255,255,255,0.6)"
                      />
                      <Text
                        style={[styles.hintText, { fontFamily: inter }]}
                      >
                        Pass
                      </Text>
                    </View>
                    <View style={styles.hintItem}>
                      <Text
                        style={[
                          styles.hintText,
                          styles.hintMatch,
                          { fontFamily: inter },
                        ]}
                      >
                        Match
                      </Text>
                      <MaterialIcons
                        name="arrow-forward"
                        size={13}
                        color={colors.primaryContainer}
                      />
                    </View>
                  </View>
                </Animated.View>
              </Animated.View>
            </Animated.View>
          </View>
        </View>

        {/* CONTROLS DOCK */}
        <View
          style={[
            styles.dock,
            { paddingBottom: Math.max(insets.bottom, 8) },
          ]}
        >
          <View style={styles.controlRow}>
            {/* Pass */}
            <Pressable
              onPress={() => commitSwipe("pass")}
              accessibilityLabel="Pass on this movie"
              style={({ pressed }) => [
                styles.controlButton,
                pressed && { transform: [{ scale: 0.9 }] },
              ]}
            >
              <View
                style={[
                  styles.passCircle,
                  {
                    backgroundColor: colors.surfaceContainerHigh,
                    borderColor: "rgba(94,63,59,0.3)",
                  },
                ]}
              >
                <MaterialIcons name="close" size={28} color="#f87171" />
              </View>
              <Text
                style={[styles.controlLabel, { fontFamily: bebas }]}
              >
                PASS
              </Text>
            </Pressable>

            {/* Flip */}
            <Pressable
              onPress={toggleFlip}
              accessibilityLabel="Flip card for details"
              style={({ pressed }) => [
                styles.controlButton,
                pressed && { transform: [{ scale: 0.9 }] },
              ]}
            >
              <View
                style={[
                  styles.flipCircle,
                  {
                    backgroundColor: "rgba(52,53,53,0.9)",
                    borderColor: "rgba(94,63,59,0.3)",
                  },
                ]}
              >
                <MaterialIcons name="sync" size={22} color="#ffffff" />
              </View>
              <Text
                style={[styles.controlLabel, { fontFamily: bebas }]}
              >
                {isDetailsView ? "POSTER" : "FLIP"}
              </Text>
            </Pressable>

            {/* Watch */}
            <Pressable
              onPress={() => commitSwipe("watch")}
              accessibilityLabel="Vote want to watch"
              style={({ pressed }) => [
                styles.controlButton,
                pressed && { transform: [{ scale: 0.95 }] },
              ]}
            >
              <View
                style={[
                  styles.watchCircle,
                  { backgroundColor: colors.primaryContainer },
                ]}
              >
                <MaterialIcons name="favorite" size={32} color="#ffffff" />
              </View>
              <Text
                style={[
                  styles.controlLabel,
                  styles.watchLabel,
                  { fontFamily: bebas, color: colors.primaryContainer },
                ]}
              >
                WATCH
              </Text>
            </Pressable>
          </View>

          <View style={styles.hintRow}>
            <MaterialIcons
              name="swipe-left"
              size={14}
              color="rgba(255,255,255,0.5)"
            />
            <Text style={[styles.swipeHint, { fontFamily: spaceSemibold }]}>
              Tap Buttons or Flip for Details • Unanimous Match Triggers Win
            </Text>
            <MaterialIcons
              name="swipe-right"
              size={14}
              color="rgba(255,255,255,0.5)"
            />
          </View>
        </View>
      </View>
    </View>
  );
}

const cardShadow = Platform.select({
  ios: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.85,
    shadowRadius: 45,
  },
  android: {
    elevation: 20,
  },
  default: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.55,
    shadowRadius: 35,
  },
});

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },

  /* ── Header ── */
  header: {
    zIndex: 50,
    backgroundColor: "rgba(18,20,20,0.95)",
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
  brandText: {
    fontSize: 30,
    lineHeight: 32,
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexShrink: 1,
  },
  roomPill: {
    minHeight: 40,
    paddingHorizontal: 12,
    borderRadius: 9999,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
    flexShrink: 1,
  },
  roomPillText: {
    fontSize: 12,
    color: "#ffffff",
    letterSpacing: 1,
    textTransform: "uppercase",
    fontWeight: "600",
    flexShrink: 1,
  },
  readyPill: {
    minHeight: 40,
    paddingHorizontal: 12,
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
  readyLabel: {
    fontSize: 10,
    color: "rgba(255,255,255,0.6)",
    letterSpacing: 1,
    textTransform: "uppercase",
    fontWeight: "600",
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  avatarText: {
    fontSize: 12,
    color: "#ffffff",
    fontWeight: "700",
  },

  /* ── Main / ambient ── */
  main: {
    flex: 1,
    overflow: "hidden",
    width: "100%",
  },
  glowWrap: {
    position: "absolute",
    top: -48,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  glowOuter: {
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: "rgba(229,9,20,0.10)",
  },
  glowMid: {
    position: "absolute",
    top: 40,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: "rgba(229,9,20,0.10)",
  },
  glowCore: {
    position: "absolute",
    top: 90,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "rgba(229,9,20,0.10)",
  },

  /* ── Card arena ── */
  cardArena: {
    flex: 1,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingTop: 4,
  },
  stackLayer: {
    position: "absolute",
    top: 0,
    left: 0,
    borderRadius: 24,
    overflow: "hidden",
  },
  stackDimmer: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(0,0,0,0.65)",
  },
  card: {
    borderRadius: 24,
    borderWidth: 1,
    ...cardShadow,
  },
  flipLayer: {
    ...StyleSheet.absoluteFill,
    borderRadius: 24,
  },
  face: {
    ...StyleSheet.absoluteFill,
    borderRadius: 24,
    overflow: "hidden",
  },
  frontPressable: {
    flex: 1,
  },
  posterImage: {
    ...StyleSheet.absoluteFill,
  },
  topVignette: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 112,
  },
  bottomScrim: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingTop: 84,
    paddingBottom: 22,
    paddingHorizontal: 20,
  },
  metadataRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
    flexWrap: "wrap",
  },
  certBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: "rgba(56,57,57,0.75)",
  },
  certText: {
    fontSize: 10,
    color: "#ffffff",
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  metaText: {
    fontSize: 12,
    color: "rgba(255,255,255,0.7)",
    fontWeight: "500",
  },
  metaDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(255,255,255,0.4)",
  },
  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginLeft: "auto",
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 6,
    backgroundColor: "rgba(41,42,42,0.8)",
    borderWidth: 1,
    borderColor: "rgba(94,63,59,0.3)",
  },
  ratingText: {
    fontSize: 12,
    color: "#ffffff",
    fontWeight: "700",
  },
  movieTitle: {
    fontSize: 36,
    color: "#ffffff",
    letterSpacing: -0.5,
    lineHeight: 38,
    marginBottom: 8,
    textTransform: "uppercase",
  },
  genreRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 6,
    marginBottom: 4,
  },
  genrePill: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 9999,
    backgroundColor: "rgba(41,42,42,0.9)",
    borderWidth: 1,
    borderColor: "rgba(94,63,59,0.3)",
  },
  genreText: {
    fontSize: 11,
    color: "#ffffff",
    fontWeight: "600",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  participantPill: {
    position: "absolute",
    top: 16,
    right: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
    backgroundColor: "rgba(12,14,20,0.8)",
    borderWidth: 1,
    borderColor: "rgba(94,63,59,0.3)",
  },
  participantText: {
    fontSize: 12,
    color: "#ffffff",
    fontWeight: "700",
  },

  /* ── Swipe stamps ── */
  stamp: {
    position: "absolute",
    top: 24,
    zIndex: 30,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.35,
        shadowRadius: 12,
      },
      android: { elevation: 8 },
      default: {},
    }),
  },
  passStamp: {
    right: 20,
    backgroundColor: "rgba(220,38,38,0.92)",
    borderColor: "rgba(239,68,68,0.5)",
    transform: [{ rotate: "12deg" }],
  },
  watchStamp: {
    left: 20,
    backgroundColor: "rgba(5,150,105,0.92)",
    borderColor: "rgba(16,185,129,0.5)",
    transform: [{ rotate: "-12deg" }],
  },
  stampText: {
    fontSize: 24,
    color: "#ffffff",
    letterSpacing: 1,
    textTransform: "uppercase",
    fontWeight: "700",
  },

  /* ── Card back ── */
  backFace: {
    ...StyleSheet.absoluteFill,
    borderRadius: 24,
    overflow: "hidden",
    padding: 16,
  },
  backBgTint: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(18,20,20,0.55)",
  },
  backTopBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 6,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.05)",
    zIndex: 20,
  },
  detailsPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    backgroundColor: "rgba(52,53,53,0.8)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    flexShrink: 1,
  },
  detailsPillText: {
    fontSize: 11,
    color: "#ffffff",
    textTransform: "uppercase",
    letterSpacing: 1,
    fontWeight: "600",
  },
  connectedPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    backgroundColor: "rgba(41,42,42,0.9)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    flexShrink: 0,
  },
  connectedText: {
    fontSize: 11,
    color: "#ffffff",
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  backScroll: {
    flex: 1,
    zIndex: 20,
  },
  backScrollContent: {
    paddingTop: 8,
    paddingBottom: 12,
    gap: 12,
  },
  backTitleRow: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: 8,
  },
  backTitle: {
    flexShrink: 1,
    fontSize: 30,
    color: "#ffffff",
    letterSpacing: 1,
    lineHeight: 32,
    textTransform: "uppercase",
  },
  backYear: {
    fontSize: 20,
    color: "#e50914",
    letterSpacing: 1,
  },
  backMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  backMetaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    flexShrink: 1,
  },
  backMetaText: {
    fontSize: 12,
    color: "rgba(255,255,255,0.7)",
  },
  backGenreRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 8,
  },
  ratingGrid: {
    flexDirection: "row",
    gap: 8,
  },
  ratingCard: {
    flex: 7,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#212327",
    borderRadius: 12,
    padding: 8,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  ratingIconBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "rgba(0,0,0,0.4)",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  ratingCardInfo: {
    flex: 1,
    minWidth: 0,
  },
  ratingScoreRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 4,
  },
  ratingScore: {
    fontSize: 14,
    color: "#ffffff",
    fontWeight: "700",
  },
  ratingOutOf: {
    fontSize: 11,
    color: "rgba(255,255,255,0.5)",
  },
  ratingVotes: {
    fontSize: 11,
    color: "rgba(255,255,255,0.5)",
  },
  certCard: {
    flex: 5,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#212327",
    borderRadius: 12,
    padding: 8,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  certLabel: {
    fontSize: 12,
    color: "rgba(255,255,255,0.6)",
    letterSpacing: 1,
  },
  certValue: {
    fontSize: 16,
    color: "#e50914",
    letterSpacing: 1,
  },
  synopsisCard: {
    gap: 4,
    backgroundColor: "#1a1b1e",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  sectionLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  sectionLabel: {
    fontSize: 14,
    color: "#e50914",
    letterSpacing: 1,
  },
  sectionLabelMuted: {
    color: "rgba(255,255,255,0.7)",
  },
  synopsisText: {
    fontSize: 12,
    color: "rgba(255,255,255,0.8)",
    lineHeight: 18,
  },
  castSection: {
    gap: 6,
  },
  castGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  castChip: {
    width: "48%",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 6,
    borderRadius: 8,
    backgroundColor: "#212327",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  castAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
  },
  castInitial: {
    fontSize: 10,
    color: "#e50914",
    fontWeight: "700",
  },
  castName: {
    flexShrink: 1,
    fontSize: 12,
    color: "rgba(255,255,255,0.9)",
    fontWeight: "500",
  },
  tmdbAttribution: {
    fontSize: 9,
    lineHeight: 13,
    color: "rgba(255,255,255,0.35)",
    textAlign: "center",
    letterSpacing: 0.2,
    paddingHorizontal: 8,
    paddingTop: 2,
  },
  backHints: {
    zIndex: 20,
    paddingTop: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.05)",
  },
  hintItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  hintText: {
    fontSize: 11,
    color: "rgba(255,255,255,0.6)",
  },
  hintMatch: {
    color: "#e50914",
    fontWeight: "600",
  },

  /* ── Controls dock ── */
  dock: {
    width: "100%",
    maxWidth: 448,
    alignSelf: "center",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    alignItems: "center",
    gap: 10,
    zIndex: 20,
  },
  controlRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "center",
    gap: 24,
  },
  controlButton: {
    alignItems: "center",
    gap: 4,
  },
  passCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.35,
        shadowRadius: 12,
      },
      android: { elevation: 6 },
      default: {},
    }),
  },
  flipCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
      },
      android: { elevation: 5 },
      default: {},
    }),
  },
  watchCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#e50914",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.45,
        shadowRadius: 20,
      },
      android: { elevation: 12 },
      default: {
        shadowColor: "#e50914",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.45,
        shadowRadius: 20,
      },
    }),
  },
  controlLabel: {
    fontSize: 15,
    color: "rgba(255,255,255,0.7)",
    letterSpacing: 1,
    textTransform: "uppercase",
    lineHeight: 16,
  },
  watchLabel: {
    fontWeight: "400",
  },
  hintRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingTop: 4,
    paddingHorizontal: 8,
  },
  swipeHint: {
    flex: 1,
    fontSize: 10,
    color: "rgba(255,255,255,0.6)",
    letterSpacing: 1,
    textTransform: "uppercase",
    fontWeight: "600",
    textAlign: "center",
    lineHeight: 14,
  },
});
