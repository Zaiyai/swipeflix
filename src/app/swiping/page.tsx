"use client";

import {
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useTheme } from "@/theme/ThemeProvider";
import { MaterialIcon } from "@/components/Icons";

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
type CardMotionMode = "idle" | "drag" | "spring" | "commit" | "reset";

function SwipingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { colors, typography } = useTheme();

  const codeParam = searchParams.get("code");
  const nickParam = searchParams.get("nick");
  const limitParam = searchParams.get("limit");
  const modeParam = searchParams.get("mode");

  const roomCode = codeParam || "FLIX-8429";
  const userNick = nickParam || "Alex";
  const userInitial = (userNick.trim().charAt(0) || "A").toUpperCase();

  // Safe SSR initial dimensions (renders 370x555 card cleanly before hydration)
  const [viewport, setViewport] = useState({ width: 402, height: 844 });
  const [movieIdx, setMovieIdx] = useState(0);
  const [isDetailsView, setIsDetailsView] = useState(false);
  const [copied, setCopied] = useState(false);

  const [dragX, setDragX] = useState(0);
  const [cardMode, setCardMode] = useState<CardMotionMode>("idle");
  const [isDragging, setIsDragging] = useState(false);

  const isCommittingRef = useRef(false);
  const commitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const gestureRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    vx: 0,
    totalMoved: 0,
    isHorizontalDrag: false,
    isVerticalScroll: false,
  });

  useEffect(() => {
    const updateSize = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  useEffect(() => {
    return () => {
      if (commitTimerRef.current) clearTimeout(commitTimerRef.current);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const compactHeader = viewport.width < 420;
  const movie = MOVIES_DATABASE[movieIdx % MOVIES_DATABASE.length];
  const nextMovie = MOVIES_DATABASE[(movieIdx + 1) % MOVIES_DATABASE.length];

  // Responsive card sizing so the whole arena fits on short screens
  const dockReserve = 150;
  const cardAreaHeight = viewport.height - 64 - dockReserve;
  let cardWidth = Math.min(viewport.width - 32, 370);
  let cardHeight = cardWidth * 1.5;
  if (cardHeight > cardAreaHeight && cardAreaHeight > 0) {
    cardHeight = cardAreaHeight;
    cardWidth = cardHeight / 1.5;
  }

  const toggleFlip = useCallback(() => {
    if (isCommittingRef.current) return;
    setIsDetailsView((prev) => !prev);
  }, []);

  const resetCard = useCallback(() => {
    setCardMode("reset");
    setMovieIdx((idx) => idx + 1);
    setIsDetailsView(false);
    setDragX(0);
    requestAnimationFrame(() => {
      setCardMode("idle");
      isCommittingRef.current = false;
    });
  }, []);

  const commitSwipe = useCallback(
    (direction: SwipeDirection) => {
      if (isCommittingRef.current) return;
      isCommittingRef.current = true;
      setIsDragging(false);

      const distance = Math.max(cardWidth * 1.6, viewport.width);
      setCardMode("commit");
      setDragX(direction === "pass" ? -distance : distance);

      if (commitTimerRef.current) clearTimeout(commitTimerRef.current);
      commitTimerRef.current = setTimeout(() => {
        if (direction === "watch") {
          // Unanimous match reached – celebrate on the results screen.
          const qs = new URLSearchParams();
          qs.set("code", roomCode);
          qs.set("nick", userNick);
          if (limitParam) qs.set("limit", limitParam);
          if (modeParam) qs.set("mode", modeParam);
          router.push(`/results?${qs.toString()}`);
          return;
        }
        resetCard();
      }, 280);
    },
    [
      cardWidth,
      limitParam,
      modeParam,
      resetCard,
      roomCode,
      router,
      userNick,
      viewport.width,
    ]
  );

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (isCommittingRef.current) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;

    const target = e.target as HTMLElement | null;
    if (target?.closest("[data-no-swipe='true']")) return;

    const now = performance.now();
    gestureRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastTime: now,
      vx: 0,
      totalMoved: 0,
      isHorizontalDrag: false,
      isVerticalScroll: false,
    };
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const g = gestureRef.current;
    if (!g.active || e.pointerId !== g.pointerId || isCommittingRef.current) {
      return;
    }

    const dx = e.clientX - g.startX;
    const dy = e.clientY - g.startY;
    g.totalMoved = Math.max(g.totalMoved, Math.hypot(dx, dy));

    if (!g.isHorizontalDrag && !g.isVerticalScroll) {
      if (isDetailsView && Math.abs(dy) > 8 && Math.abs(dy) >= Math.abs(dx)) {
        g.isVerticalScroll = true;
        return;
      }
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.1) {
        g.isHorizontalDrag = true;
        setIsDragging(true);
        setCardMode("drag");
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Pointer capture may fail if pointer already released
        }
      }
    }

    if (g.isHorizontalDrag) {
      const now = performance.now();
      const dt = Math.max(now - g.lastTime, 1);
      g.vx = (e.clientX - g.lastX) / dt;
      g.lastX = e.clientX;
      g.lastTime = now;
      setDragX(dx);
    }
  };

  const finishPointer = (
    e: ReactPointerEvent<HTMLDivElement>,
    isCancel: boolean
  ) => {
    const g = gestureRef.current;
    if (!g.active || e.pointerId !== g.pointerId) return;

    if (g.isHorizontalDrag) {
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore capture release errors
      }
    }

    const dx = e.clientX - g.startX;
    const wasHorizontal = g.isHorizontalDrag;
    const wasVertical = g.isVerticalScroll;
    const moved = g.totalMoved;
    const vx = g.vx;

    g.active = false;
    setIsDragging(false);

    if (isCommittingRef.current) return;

    if (wasHorizontal && !isCancel) {
      const shouldCommit = Math.abs(dx) > 120 || Math.abs(vx) > 0.8;
      if (shouldCommit) {
        commitSwipe(dx < 0 ? "pass" : "watch");
      } else {
        setCardMode("spring");
        setDragX(0);
      }
      return;
    }

    if (wasHorizontal && isCancel) {
      setCardMode("spring");
      setDragX(0);
      return;
    }

    if (!isCancel && !wasVertical && moved < 8 && !isDetailsView) {
      toggleFlip();
    }
  };

  const copyRoom = () => {
    if (
      typeof navigator !== "undefined" &&
      navigator.clipboard &&
      navigator.clipboard.writeText
    ) {
      navigator.clipboard.writeText(roomCode).catch(() => {});
    }
    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  const goToLobby = () => {
    const qs = new URLSearchParams({
      code: roomCode,
      nick: userNick,
    });
    router.push(`/lobby?${qs.toString()}`);
  };

  // Map drag distance to card rotation and stamp opacity
  const clampedRatio = Math.max(-1, Math.min(1, dragX / Math.max(cardWidth, 1)));
  const rotateDeg = clampedRatio * 12;
  const passStampOpacity = dragX < -30 ? Math.min(1, (-dragX - 30) / 110) : 0;
  const watchStampOpacity = dragX > 30 ? Math.min(1, (dragX - 30) / 110) : 0;

  const cardTransition =
    cardMode === "drag" || cardMode === "reset"
      ? "none"
      : cardMode === "commit"
        ? "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)"
        : "transform 300ms cubic-bezier(0.2, 0.8, 0.2, 1)";

  const stampTransition =
    cardMode === "drag" || cardMode === "reset"
      ? "none"
      : "opacity 180ms ease";

  const bebas = typography.headlineLg.fontFamily;
  const spaceSemibold = typography.headlineSm.fontFamily;
  const spaceBold = typography.headlineMd.fontFamily;
  const inter = typography.bodyMd.fontFamily;

  return (
    <div
      className="h-screen h-dvh flex flex-col overflow-hidden"
      style={{ backgroundColor: colors.surface }}
    >
      {/* ─── HEADER ─── */}
      <header
        className="z-50 border-b shrink-0"
        style={{
          backgroundColor: "rgba(18,20,20,0.95)",
          borderBottomColor: "rgba(52,53,53,0.4)",
        }}
      >
        <div className="h-16 w-full max-w-[448px] lg:max-w-[1200px] mx-auto px-4 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={goToLobby}
            aria-label="Back to lobby"
            className="cursor-pointer transition-opacity hover:opacity-85 active:opacity-75"
          >
            <span
              className="uppercase block"
              style={{
                fontFamily: bebas,
                color: colors.primaryContainer,
                fontSize: 30,
                lineHeight: "32px",
                letterSpacing: "2px",
              }}
            >
              SWIPEFLIX
            </span>
          </button>

          <div className="flex items-center gap-2 shrink min-w-0">
            <button
              type="button"
              onClick={copyRoom}
              aria-label="Copy room code"
              className="min-h-[40px] px-3 rounded-full flex items-center gap-1.5 border shrink min-w-0 cursor-pointer transition-all active:scale-[0.97] active:opacity-85"
              style={{
                backgroundColor: "rgba(41,42,42,0.8)",
                borderColor: "rgba(94,63,59,0.3)",
              }}
            >
              <MaterialIcon
                name="tag"
                size={15}
                color={colors.primaryContainer}
              />
              <span
                className="truncate uppercase font-semibold shrink min-w-0"
                style={{
                  fontFamily: spaceSemibold,
                  fontSize: 12,
                  lineHeight: "16px",
                  color: "#ffffff",
                  letterSpacing: "1px",
                }}
              >
                {roomCode}
              </span>
              <MaterialIcon
                name={copied ? "check" : "content_copy"}
                size={13}
                color="rgba(255,255,255,0.5)"
              />
            </button>

            <div
              className="min-h-[40px] px-3 rounded-full flex items-center gap-1.5 border shrink-0"
              style={{
                backgroundColor: "rgba(27,28,28,0.9)",
                borderColor: "rgba(94,63,59,0.3)",
              }}
            >
              <div
                className="w-2 h-2 rounded-full animate-pulse-dot"
                style={{ backgroundColor: colors.primaryContainer }}
              />
              <span
                className="font-bold text-white"
                style={{
                  fontFamily: spaceBold,
                  fontSize: 12,
                  lineHeight: "16px",
                }}
              >
                4/4
              </span>
              {!compactHeader && (
                <span
                  className="uppercase font-semibold"
                  style={{
                    fontFamily: spaceSemibold,
                    fontSize: 10,
                    lineHeight: "14px",
                    color: "rgba(255,255,255,0.6)",
                    letterSpacing: "1px",
                  }}
                >
                  READY
                </span>
              )}
            </div>

            <div
              className="w-8 h-8 rounded-full flex items-center justify-center border shrink-0"
              style={{
                backgroundColor: colors.surfaceContainerHigh,
                borderColor: colors.outlineVariant,
              }}
            >
              <span
                className="font-bold text-white"
                style={{
                  fontFamily: spaceBold,
                  fontSize: 12,
                  lineHeight: "16px",
                }}
              >
                {userInitial}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* ─── MAIN ─── */}
      <main
        className="flex-1 relative overflow-hidden w-full flex flex-col"
        style={{ backgroundColor: colors.surface }}
      >
        {/* Ambient crimson glow */}
        <div
          className="pointer-events-none absolute -top-12 left-0 right-0 flex flex-col items-center"
          aria-hidden="true"
        >
          <div
            className="w-[320px] h-[320px] rounded-full"
            style={{ backgroundColor: "rgba(229,9,20,0.10)" }}
          />
          <div
            className="absolute top-[40px] left-1/2 -translate-x-1/2 w-[240px] h-[240px] rounded-full"
            style={{ backgroundColor: "rgba(229,9,20,0.10)" }}
          />
          <div
            className="absolute top-[90px] left-1/2 -translate-x-1/2 w-[140px] h-[140px] rounded-full"
            style={{ backgroundColor: "rgba(229,9,20,0.10)" }}
          />
        </div>

        {/* CARD ARENA */}
        <div className="flex-1 w-full flex items-center justify-center px-4 pt-1 relative z-10 min-h-0">
          <div
            className="relative"
            style={{ width: cardWidth, height: cardHeight }}
          >
            {/* Stack previews under the active card */}
            <div
              className="pointer-events-none absolute top-0 left-0 rounded-[24px] overflow-hidden"
              style={{
                width: cardWidth,
                height: cardHeight,
                backgroundColor: colors.surfaceContainerLowest,
                opacity: 0.4,
                transform: "translateY(-20px) scale(0.88)",
              }}
            />
            <div
              className="pointer-events-none absolute top-0 left-0 rounded-[24px] overflow-hidden"
              style={{
                width: cardWidth,
                height: cardHeight,
                backgroundColor: colors.surfaceContainerLow,
                opacity: 0.7,
                transform: "translateY(-10px) scale(0.94)",
              }}
            >
              <img
                src={nextMovie.poster}
                alt={nextMovie.title}
                className="absolute inset-0 w-full h-full object-cover"
                draggable={false}
              />
              <div
                className="absolute inset-0"
                style={{ backgroundColor: "rgba(0,0,0,0.65)" }}
              />
            </div>

            {/* THE MAIN ACTIVE CARD */}
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={(e) => finishPointer(e, false)}
              onPointerCancel={(e) => finishPointer(e, true)}
              className="relative rounded-[24px] border select-none"
              style={{
                width: cardWidth,
                height: cardHeight,
                borderColor: "rgba(94,63,59,0.3)",
                backgroundColor: "#161719",
                boxShadow: "0 20px 45px rgba(0,0,0,0.75)",
                transform: `translateX(${dragX}px) rotate(${rotateDeg}deg)`,
                transition: cardTransition,
                touchAction: isDetailsView ? "pan-y" : "none",
                cursor: isDragging
                  ? "grabbing"
                  : isDetailsView
                    ? "default"
                    : "grab",
              }}
            >
              {/* Swipe stamps */}
              <div
                className="pointer-events-none absolute top-6 right-5 z-30 flex items-center gap-1.5 px-4 py-1.5 rounded-[8px] border"
                style={{
                  opacity: passStampOpacity,
                  transition: stampTransition,
                  backgroundColor: "rgba(220,38,38,0.92)",
                  borderColor: "rgba(239,68,68,0.5)",
                  boxShadow: "0 8px 12px rgba(0,0,0,0.35)",
                  transform: "rotate(12deg)",
                }}
              >
                <MaterialIcon name="close" size={20} color="#ffffff" />
                <span
                  className="uppercase font-bold text-white"
                  style={{
                    fontFamily: bebas,
                    fontSize: 24,
                    lineHeight: "26px",
                    letterSpacing: "1px",
                  }}
                >
                  PASS
                </span>
              </div>

              <div
                className="pointer-events-none absolute top-6 left-5 z-30 flex items-center gap-1.5 px-4 py-1.5 rounded-[8px] border"
                style={{
                  opacity: watchStampOpacity,
                  transition: stampTransition,
                  backgroundColor: "rgba(5,150,105,0.92)",
                  borderColor: "rgba(16,185,129,0.5)",
                  boxShadow: "0 8px 12px rgba(0,0,0,0.35)",
                  transform: "rotate(-12deg)",
                }}
              >
                <MaterialIcon name="favorite" size={20} color="#ffffff" />
                <span
                  className="uppercase font-bold text-white"
                  style={{
                    fontFamily: bebas,
                    fontSize: 24,
                    lineHeight: "26px",
                    letterSpacing: "1px",
                  }}
                >
                  WATCH
                </span>
              </div>

              {/* Flip layer */}
              <div
                className="w-full h-full relative rounded-[24px]"
                style={{ perspective: "1000px" }}
              >
                <div
                  className="w-full h-full relative rounded-[24px]"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: `rotateY(${isDetailsView ? 180 : 0}deg)`,
                    transition: "transform 300ms cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                >
                  {/* ─── FRONT: POSTER VIEW ─── */}
                  <div
                    role="button"
                    tabIndex={isDetailsView ? -1 : 0}
                    aria-label="Flip card for details"
                    onKeyDown={(e) => {
                      if (!isDetailsView && (e.key === "Enter" || e.key === " ")) {
                        e.preventDefault();
                        toggleFlip();
                      }
                    }}
                    className="absolute inset-0 rounded-[24px] overflow-hidden outline-none"
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      transform: "rotateY(0deg)",
                      pointerEvents: isDetailsView ? "none" : "auto",
                    }}
                  >
                    <img
                      src={movie.poster}
                      alt={movie.title}
                      className="absolute inset-0 w-full h-full object-cover"
                      draggable={false}
                    />

                    {/* Top vignette */}
                    <div
                      className="pointer-events-none absolute top-0 left-0 right-0 h-[112px]"
                      style={{
                        background:
                          "linear-gradient(to bottom, rgba(12,14,20,0.8) 0%, rgba(12,14,20,0.3) 50%, rgba(12,14,20,0) 100%)",
                      }}
                    />

                    {/* Bottom scrim + metadata */}
                    <div
                      className="pointer-events-none absolute left-0 right-0 bottom-0 pt-[84px] pb-[22px] px-5"
                      style={{
                        background:
                          "linear-gradient(to bottom, rgba(12,14,20,0) 0%, rgba(12,14,20,0.9) 55%, #0c0e14 100%)",
                      }}
                    >
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <div
                          className="px-2 py-0.5 rounded-[4px]"
                          style={{ backgroundColor: "rgba(56,57,57,0.75)" }}
                        >
                          <span
                            className="font-bold uppercase text-white block"
                            style={{
                              fontFamily: spaceBold,
                              fontSize: 10,
                              lineHeight: "14px",
                              letterSpacing: "1px",
                            }}
                          >
                            {movie.cert}
                          </span>
                        </div>
                        <span
                          className="font-medium"
                          style={{
                            fontFamily: spaceSemibold,
                            fontSize: 12,
                            lineHeight: "16px",
                            color: "rgba(255,255,255,0.7)",
                          }}
                        >
                          {movie.year}
                        </span>
                        <div
                          className="w-1 h-1 rounded-full"
                          style={{ backgroundColor: "rgba(255,255,255,0.4)" }}
                        />
                        <span
                          className="font-medium"
                          style={{
                            fontFamily: spaceSemibold,
                            fontSize: 12,
                            lineHeight: "16px",
                            color: "rgba(255,255,255,0.7)",
                          }}
                        >
                          {movie.runtime}
                        </span>
                        <div
                          className="ml-auto flex items-center gap-1 px-2.5 py-0.5 rounded-[6px] border"
                          style={{
                            backgroundColor: "rgba(41,42,42,0.8)",
                            borderColor: "rgba(94,63,59,0.3)",
                          }}
                        >
                          <MaterialIcon name="star" size={13} color="#facc15" />
                          <span
                            className="font-bold text-white"
                            style={{
                              fontFamily: spaceBold,
                              fontSize: 12,
                              lineHeight: "16px",
                            }}
                          >
                            {movie.rating}
                          </span>
                        </div>
                      </div>

                      <h2
                        className="uppercase text-white mb-2 line-clamp-2"
                        style={{
                          fontFamily: bebas,
                          fontSize: 36,
                          lineHeight: "38px",
                          letterSpacing: "-0.5px",
                        }}
                      >
                        {movie.title}
                      </h2>

                      <div className="flex items-center flex-wrap gap-1.5 mb-1">
                        {movie.genres.map((genre) => (
                          <div
                            key={genre}
                            className="px-2 py-0.5 rounded-full border"
                            style={{
                              backgroundColor: "rgba(41,42,42,0.9)",
                              borderColor: "rgba(94,63,59,0.3)",
                            }}
                          >
                            <span
                              className="uppercase font-semibold text-white block"
                              style={{
                                fontFamily: spaceSemibold,
                                fontSize: 11,
                                lineHeight: "15px",
                                letterSpacing: "0.5px",
                              }}
                            >
                              {genre}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Participant pill */}
                    <div
                      className="pointer-events-none absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full border"
                      style={{
                        backgroundColor: "rgba(12,14,20,0.8)",
                        borderColor: "rgba(94,63,59,0.3)",
                      }}
                    >
                      <MaterialIcon
                        name="group"
                        size={16}
                        color={colors.primaryContainer}
                      />
                      <span
                        className="font-bold text-white"
                        style={{
                          fontFamily: spaceBold,
                          fontSize: 12,
                          lineHeight: "16px",
                        }}
                      >
                        4/4
                      </span>
                    </div>
                  </div>

                  {/* ─── BACK: DETAILS VIEW ─── */}
                  <div
                    className="absolute inset-0 rounded-[24px] overflow-hidden p-4 flex flex-col"
                    style={{
                      backgroundColor: "rgba(31,32,32,0.97)",
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                      pointerEvents: isDetailsView ? "auto" : "none",
                    }}
                  >
                    <img
                      src={movie.bgImg}
                      alt=""
                      className="absolute inset-0 w-full h-full object-cover opacity-15 blur-md scale-110 pointer-events-none"
                      draggable={false}
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{ backgroundColor: "rgba(18,20,20,0.55)" }}
                    />

                    {/* Top view bar */}
                    <div
                      className="relative z-20 flex items-center justify-between gap-1.5 pb-2 border-b shrink-0"
                      style={{ borderBottomColor: "rgba(255,255,255,0.05)" }}
                    >
                      <button
                        type="button"
                        data-no-swipe="true"
                        onClick={toggleFlip}
                        aria-label="Flip back to movie poster"
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border shrink min-w-0 cursor-pointer transition-all active:scale-[0.97] active:opacity-80"
                        style={{
                          backgroundColor: "rgba(52,53,53,0.8)",
                          borderColor: "rgba(255,255,255,0.1)",
                        }}
                      >
                        <MaterialIcon
                          name="flip_to_back"
                          size={15}
                          color={colors.primaryContainer}
                        />
                        <span
                          className="uppercase font-semibold text-white truncate"
                          style={{
                            fontFamily: spaceSemibold,
                            fontSize: 11,
                            lineHeight: "15px",
                            letterSpacing: "1px",
                          }}
                        >
                          Details View
                        </span>
                      </button>

                      <div
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border shrink-0"
                        style={{
                          backgroundColor: "rgba(41,42,42,0.9)",
                          borderColor: "rgba(255,255,255,0.1)",
                        }}
                      >
                        <MaterialIcon
                          name="group"
                          size={15}
                          color={colors.primaryContainer}
                        />
                        <span
                          className="font-semibold text-white"
                          style={{
                            fontFamily: spaceSemibold,
                            fontSize: 11,
                            lineHeight: "15px",
                            letterSpacing: "0.5px",
                          }}
                        >
                          4/4 Connected
                        </span>
                      </div>
                    </div>

                    {/* Scrollable details */}
                    <div
                      key={movie.id}
                      className="relative z-20 flex-1 overflow-y-auto hide-scrollbar pt-2 pb-3 flex flex-col gap-3"
                    >
                      <div>
                        <div className="flex items-baseline justify-between gap-2">
                          <h3
                            className="uppercase text-white line-clamp-2 shrink min-w-0"
                            style={{
                              fontFamily: bebas,
                              fontSize: cardWidth < 340 ? 26 : 30,
                              lineHeight: cardWidth < 340 ? "28px" : "32px",
                              letterSpacing: "1px",
                            }}
                          >
                            {movie.title}
                          </h3>
                          <span
                            className="shrink-0"
                            style={{
                              fontFamily: bebas,
                              fontSize: 20,
                              lineHeight: "24px",
                              color: "#e50914",
                              letterSpacing: "1px",
                            }}
                          >
                            {movie.year}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 mt-0.5">
                          <div className="flex items-center gap-1 shrink min-w-0">
                            <MaterialIcon
                              name="movie_edit"
                              size={14}
                              color={colors.primaryContainer}
                            />
                            <span
                              className="truncate"
                              style={{
                                fontFamily: inter,
                                fontSize: 12,
                                lineHeight: "16px",
                                color: "rgba(255,255,255,0.7)",
                              }}
                            >
                              {movie.director}
                            </span>
                          </div>
                          <div
                            className="w-1 h-1 rounded-full shrink-0"
                            style={{ backgroundColor: "rgba(255,255,255,0.4)" }}
                          />
                          <div className="flex items-center gap-1 shrink-0">
                            <MaterialIcon
                              name="schedule"
                              size={14}
                              color={colors.primaryContainer}
                            />
                            <span
                              style={{
                                fontFamily: inter,
                                fontSize: 12,
                                lineHeight: "16px",
                                color: "rgba(255,255,255,0.7)",
                              }}
                            >
                              {movie.runtime}
                            </span>
                          </div>
                        </div>

                        {/* Full genre list */}
                        <div className="flex items-center flex-wrap gap-1.5 mt-2">
                          {movie.genres.map((genre) => (
                            <div
                              key={genre}
                              className="px-2 py-0.5 rounded-full border"
                              style={{
                                backgroundColor: "rgba(41,42,42,0.9)",
                                borderColor: "rgba(94,63,59,0.3)",
                              }}
                            >
                              <span
                                className="uppercase font-semibold text-white block"
                                style={{
                                  fontFamily: spaceSemibold,
                                  fontSize: 11,
                                  lineHeight: "15px",
                                  letterSpacing: "0.5px",
                                }}
                              >
                                {genre}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Rating & Certification */}
                      <div className="flex gap-2">
                        <div
                          className="flex-[7] flex items-center gap-2 rounded-[12px] p-2 border min-w-0"
                          style={{
                            backgroundColor: "#212327",
                            borderColor: "rgba(255,255,255,0.05)",
                          }}
                        >
                          <div
                            className="w-8 h-8 rounded-[8px] flex items-center justify-center shrink-0"
                            style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
                          >
                            <MaterialIcon
                              name="star"
                              size={18}
                              color="#fbbf24"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-baseline gap-1">
                              <span
                                className="font-bold text-white"
                                style={{
                                  fontFamily: inter,
                                  fontSize: 14,
                                  lineHeight: "18px",
                                }}
                              >
                                {movie.rating}
                              </span>
                              <span
                                style={{
                                  fontFamily: inter,
                                  fontSize: 11,
                                  lineHeight: "14px",
                                  color: "rgba(255,255,255,0.5)",
                                }}
                              >
                                /10
                              </span>
                            </div>
                            <p
                              className="truncate"
                              style={{
                                fontFamily: inter,
                                fontSize: 11,
                                lineHeight: "14px",
                                color: "rgba(255,255,255,0.5)",
                              }}
                            >
                              {movie.votesCount}
                            </p>
                          </div>
                        </div>

                        <div
                          className="flex-[5] flex flex-col items-center justify-center rounded-[12px] p-2 border"
                          style={{
                            backgroundColor: "#212327",
                            borderColor: "rgba(255,255,255,0.05)",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: bebas,
                              fontSize: 12,
                              lineHeight: "14px",
                              color: "rgba(255,255,255,0.6)",
                              letterSpacing: "1px",
                            }}
                          >
                            CERTIFICATION
                          </span>
                          <span
                            style={{
                              fontFamily: bebas,
                              fontSize: 16,
                              lineHeight: "20px",
                              color: "#e50914",
                              letterSpacing: "1px",
                            }}
                          >
                            {movie.cert}
                          </span>
                        </div>
                      </div>

                      {/* Synopsis */}
                      <div
                        className="flex flex-col gap-1 rounded-[12px] p-3 border"
                        style={{
                          backgroundColor: "#1a1b1e",
                          borderColor: "rgba(255,255,255,0.05)",
                        }}
                      >
                        <div className="flex items-center gap-1.5">
                          <MaterialIcon
                            name="auto_stories"
                            size={15}
                            color={colors.primaryContainer}
                          />
                          <span
                            style={{
                              fontFamily: bebas,
                              fontSize: 14,
                              lineHeight: "16px",
                              color: "#e50914",
                              letterSpacing: "1px",
                            }}
                          >
                            SYNOPSIS
                          </span>
                        </div>
                        <p
                          style={{
                            fontFamily: inter,
                            fontSize: 12,
                            lineHeight: "18px",
                            color: "rgba(255,255,255,0.8)",
                          }}
                        >
                          {movie.synopsis}
                        </p>
                      </div>

                      {/* Key Cast */}
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-1.5">
                          <MaterialIcon
                            name="groups"
                            size={15}
                            color={colors.primaryContainer}
                          />
                          <span
                            style={{
                              fontFamily: bebas,
                              fontSize: 14,
                              lineHeight: "16px",
                              color: "rgba(255,255,255,0.7)",
                              letterSpacing: "1px",
                            }}
                          >
                            KEY CAST
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {movie.cast.map((actor) => (
                            <div
                              key={actor.name}
                              className="flex items-center gap-2 p-1.5 rounded-[8px] border min-w-0"
                              style={{
                                backgroundColor: "#212327",
                                borderColor: "rgba(255,255,255,0.05)",
                              }}
                            >
                              <div
                                className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
                                style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                              >
                                <span
                                  className="font-bold"
                                  style={{
                                    fontFamily: inter,
                                    fontSize: 10,
                                    lineHeight: "12px",
                                    color: "#e50914",
                                  }}
                                >
                                  {actor.init}
                                </span>
                              </div>
                              <span
                                className="truncate font-medium"
                                style={{
                                  fontFamily: inter,
                                  fontSize: 12,
                                  lineHeight: "16px",
                                  color: "rgba(255,255,255,0.9)",
                                }}
                              >
                                {actor.name}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* TMDB attribution (spec §7) */}
                      <p
                        className="text-center px-2 pt-0.5"
                        style={{
                          fontFamily: inter,
                          fontSize: 9,
                          lineHeight: "13px",
                          color: "rgba(255,255,255,0.35)",
                          letterSpacing: "0.2px",
                        }}
                      >
                        This product uses the TMDB API but is not endorsed or
                        certified by TMDB.
                      </p>
                    </div>

                    {/* Bottom hints */}
                    <div
                      className="relative z-20 pt-2 flex items-center justify-between border-t shrink-0"
                      style={{ borderTopColor: "rgba(255,255,255,0.05)" }}
                    >
                      <div className="flex items-center gap-1">
                        <MaterialIcon
                          name="arrow_back"
                          size={13}
                          color="rgba(255,255,255,0.6)"
                        />
                        <span
                          style={{
                            fontFamily: inter,
                            fontSize: 11,
                            lineHeight: "14px",
                            color: "rgba(255,255,255,0.6)",
                          }}
                        >
                          Pass
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span
                          className="font-semibold"
                          style={{
                            fontFamily: inter,
                            fontSize: 11,
                            lineHeight: "14px",
                            color: "#e50914",
                          }}
                        >
                          Match
                        </span>
                        <MaterialIcon
                          name="arrow_forward"
                          size={13}
                          color={colors.primaryContainer}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CONTROLS DOCK */}
        <div className="w-full max-w-[448px] lg:max-w-[760px] mx-auto px-4 pt-3 pb-4 flex flex-col items-center gap-2.5 relative z-20 shrink-0">
          <div className="flex items-start justify-center gap-6">
            {/* Pass */}
            <button
              type="button"
              onClick={() => commitSwipe("pass")}
              aria-label="Pass on this movie"
              className="flex flex-col items-center gap-1 cursor-pointer transition-transform active:scale-90"
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center border"
                style={{
                  backgroundColor: colors.surfaceContainerHigh,
                  borderColor: "rgba(94,63,59,0.3)",
                  boxShadow: "0 8px 12px rgba(0,0,0,0.35)",
                }}
              >
                <MaterialIcon name="close" size={28} color="#f87171" />
              </div>
              <span
                className="uppercase"
                style={{
                  fontFamily: bebas,
                  fontSize: 15,
                  lineHeight: "16px",
                  color: "rgba(255,255,255,0.7)",
                  letterSpacing: "1px",
                }}
              >
                PASS
              </span>
            </button>

            {/* Flip */}
            <button
              type="button"
              onClick={toggleFlip}
              aria-label="Flip card for details"
              className="flex flex-col items-center gap-1 cursor-pointer transition-transform active:scale-90"
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center border"
                style={{
                  backgroundColor: "rgba(52,53,53,0.9)",
                  borderColor: "rgba(94,63,59,0.3)",
                  boxShadow: "0 6px 10px rgba(0,0,0,0.3)",
                }}
              >
                <MaterialIcon name="sync" size={22} color="#ffffff" />
              </div>
              <span
                className="uppercase"
                style={{
                  fontFamily: bebas,
                  fontSize: 15,
                  lineHeight: "16px",
                  color: "rgba(255,255,255,0.7)",
                  letterSpacing: "1px",
                }}
              >
                {isDetailsView ? "POSTER" : "FLIP"}
              </span>
            </button>

            {/* Watch */}
            <button
              type="button"
              onClick={() => commitSwipe("watch")}
              aria-label="Vote want to watch"
              className="flex flex-col items-center gap-1 cursor-pointer transition-transform active:scale-95"
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor: colors.primaryContainer,
                  boxShadow: "0 0 20px rgba(229,9,20,0.45)",
                }}
              >
                <MaterialIcon name="favorite" size={32} color="#ffffff" />
              </div>
              <span
                className="uppercase font-normal"
                style={{
                  fontFamily: bebas,
                  fontSize: 15,
                  lineHeight: "16px",
                  color: colors.primaryContainer,
                  letterSpacing: "1px",
                }}
              >
                WATCH
              </span>
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 pt-1 px-2 w-full">
            <MaterialIcon
              name="swipe_left"
              size={14}
              color="rgba(255,255,255,0.5)"
            />
            <span
              className="flex-1 uppercase font-semibold text-center"
              style={{
                fontFamily: spaceSemibold,
                fontSize: 10,
                lineHeight: "14px",
                color: "rgba(255,255,255,0.6)",
                letterSpacing: "1px",
              }}
            >
              Tap Buttons or Flip for Details • Unanimous Match Triggers Win
            </span>
            <MaterialIcon
              name="swipe_right"
              size={14}
              color="rgba(255,255,255,0.5)"
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default function SwipingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#121414]" />}>
      <SwipingContent />
    </Suspense>
  );
}
