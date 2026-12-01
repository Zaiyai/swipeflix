"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { IonIcon, MaterialIcon } from "@/components/Icons";
import { useTheme } from "@/theme/ThemeProvider";

function RulesContent() {
  const { colors, typography } = useTheme();
  const router = useRouter();
  const searchParams = useSearchParams();

  const codeParam = searchParams.get("code");
  const nickParam = searchParams.get("nick");
  const limitParam = searchParams.get("limit");
  const modeParam = searchParams.get("mode");

  const roomCode = codeParam || "FLIX-8429";
  const userNick = nickParam || "Alex";
  const userInitial = (userNick.trim().charAt(0) || "M").toUpperCase();

  const initialLimit = limitParam ? parseInt(limitParam, 10) : 20;
  const initialMode = modeParam === "all-deck" ? "all-deck" : "first-match";

  const [limit, setLimit] = useState<number>(
    Number.isNaN(initialLimit) ? 20 : Math.max(10, Math.min(30, initialLimit))
  );
  const [mode, setMode] = useState<"first-match" | "all-deck">(initialMode);
  const [savedAlert, setSavedAlert] = useState(false);
  const [copied, setCopied] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  // Percentage for current limit: min 10, max 30, range 20
  const pct = Math.max(0, Math.min(100, ((limit - 10) / 20) * 100));

  const navigateBackToLobby = () => {
    const qs = new URLSearchParams();
    if (codeParam) qs.set("code", codeParam);
    if (nickParam) qs.set("nick", nickParam);
    if (limitParam) qs.set("limit", limitParam);
    if (modeParam) qs.set("mode", modeParam);
    const query = qs.toString();
    router.push(query ? `/lobby?${query}` : "/lobby");
  };

  const handleCopyRoom = () => {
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

  const handleSave = () => {
    setSavedAlert(true);
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      const qs = new URLSearchParams({
        code: roomCode,
        nick: userNick,
        limit: limit.toString(),
        mode,
      });
      router.replace(`/lobby?${qs.toString()}`);
    }, 600);
  };

  const updateLimitFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const relX = clientX - rect.left;
    const clampedPct = Math.max(0, Math.min(1, relX / rect.width));
    const newLimit = Math.round(10 + clampedPct * 20);
    setLimit(newLimit);
  };

  const handleSliderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateLimitFromClientX(e.clientX);
  };

  const handleSliderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updateLimitFromClientX(e.clientX);
  };

  const handleSliderPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleSliderKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      setLimit((prev) => Math.max(10, prev - 1));
    } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      setLimit((prev) => Math.min(30, prev + 1));
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: colors.surface }}
    >
      {/* ─── UNIVERSAL APP HEADER ─── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-md"
        style={{
          backgroundColor: "rgba(17, 19, 25, 0.92)",
          borderBottomColor: colors.surfaceContainerHighest + "66",
        }}
      >
        <div className="h-16 max-w-[440px] lg:max-w-[1200px] w-full mx-auto px-4 flex items-center justify-between">
          {/* Header Left: Back Button + Brand Wordmark */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={navigateBackToLobby}
              className="w-10 h-10 rounded-full flex items-center justify-center border mr-[2px] transition-all active:opacity-80 active:scale-[0.92]"
              style={{
                backgroundColor: colors.surfaceContainer,
                borderColor: colors.surfaceContainerHighest,
              }}
              aria-label="Back"
            >
              <MaterialIcon name="arrow_back" size={20} color="#ffffff" />
            </button>

            <button
              type="button"
              onClick={navigateBackToLobby}
              className="text-left transition-opacity hover:opacity-90"
            >
              <span
                className="text-[26px] leading-none block"
                style={{
                  fontFamily: typography.headlineLg.fontFamily,
                  color: colors.primaryContainer,
                  letterSpacing: "1.5px",
                }}
              >
                SWIPEFLIX
              </span>
            </button>
          </div>

          {/* Header Right Actions */}
          <div className="flex items-center gap-2">
            {/* Copy Room Pill */}
            <button
              type="button"
              onClick={handleCopyRoom}
              className="min-h-[38px] flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all active:opacity-80 active:scale-[0.96]"
              style={{
                backgroundColor: colors.surfaceContainer,
                borderColor: colors.surfaceContainerHighest,
              }}
              aria-label="Copy Room ID"
            >
              <MaterialIcon name="tag" size={15} color={colors.primaryContainer} />
              <span
                className="text-white text-[12px] font-semibold"
                style={{
                  fontFamily: typography.bodyMd.fontFamily,
                  letterSpacing: "0.8px",
                }}
              >
                {roomCode}
              </span>
              <IonIcon
                name={copied ? "checkmark" : "copy-outline"}
                size={14}
                color="rgba(255, 255, 255, 0.6)"
              />
            </button>

            {/* Ready Status Pill (4/4) */}
            <div
              className="min-h-[38px] flex items-center gap-1.5 px-3 rounded-full border"
              style={{
                backgroundColor: colors.surfaceContainerLow,
                borderColor: colors.surfaceContainerHighest,
              }}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse-dot"
                style={{ backgroundColor: colors.primaryContainer }}
              />
              <span
                className="text-white text-[12px] font-semibold"
                style={{ fontFamily: typography.bodyMd.fontFamily }}
              >
                4/4
              </span>
            </div>

            {/* User Initial Avatar */}
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
              style={{
                backgroundColor: colors.primaryContainer,
                boxShadow: "0 2px 4px rgba(0, 0, 0, 0.3)",
              }}
            >
              <span
                className="text-white text-[14px] font-bold"
                style={{ fontFamily: typography.headlineLg.fontFamily }}
              >
                {userInitial}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* ─── MAIN CONTENT ─── */}
      <main className="flex-1 flex flex-col items-center pt-[80px] pb-6 overflow-y-auto">
        <div className="w-full max-w-[440px] lg:max-w-[880px] px-4 flex flex-col gap-5">
          {/* Section Header */}
          <div className="flex flex-col gap-1 mt-1">
            <h1
              className="text-[34px] text-white"
              style={{
                fontFamily: typography.headlineLg.fontFamily,
                letterSpacing: "0.8px",
                lineHeight: "38px",
              }}
            >
              Deck Rules
            </h1>
            <p
              className="text-[14px]"
              style={{
                fontFamily: typography.bodyMd.fontFamily,
                color: "rgba(255, 255, 255, 0.70)",
                lineHeight: "20px",
              }}
            >
              Customize how your watch party swipes and picks tonight&apos;s feature.
            </p>
          </div>

          {/* ─── 1. MOVIE LIMIT SELECTOR CARD ─── */}
          <section
            className="flex flex-col gap-4 p-4 rounded-xl border"
            style={{
              backgroundColor: colors.surfaceContainerLow,
              borderColor: "rgba(255, 255, 255, 0.05)",
              boxShadow: "0 4px 8px rgba(0, 0, 0, 0.25)",
            }}
          >
            {/* Top row: Counter Label + +/- Steppers */}
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span
                  className="text-[24px] text-white"
                  style={{
                    fontFamily: typography.headlineLg.fontFamily,
                    letterSpacing: "0.8px",
                    lineHeight: "28px",
                  }}
                >
                  {limit} Movies
                </span>
                <span
                  className="text-[12px] mt-[2px]"
                  style={{
                    fontFamily: typography.bodySm.fontFamily,
                    color: "rgba(255, 255, 255, 0.70)",
                  }}
                >
                  Trending TMDB Premiere Deck
                </span>
              </div>

              <div className="flex items-center gap-2">
                {/* Decrease Button */}
                <button
                  type="button"
                  onClick={() => setLimit((prev) => Math.max(10, prev - 1))}
                  className="w-10 h-10 rounded-full flex items-center justify-center border transition-all active:scale-90 hover:brightness-110"
                  style={{
                    backgroundColor: colors.surfaceContainerHigh,
                    borderColor: "rgba(255, 255, 255, 0.05)",
                    boxShadow: "0 1px 2px rgba(0, 0, 0, 0.2)",
                  }}
                  aria-label="Decrease movie limit"
                >
                  <MaterialIcon name="remove" size={20} color="#ffffff" />
                </button>

                {/* Increase Button */}
                <button
                  type="button"
                  onClick={() => setLimit((prev) => Math.min(30, prev + 1))}
                  className="w-10 h-10 rounded-full flex items-center justify-center border transition-all active:scale-90 hover:brightness-110"
                  style={{
                    backgroundColor: colors.surfaceContainerHigh,
                    borderColor: "rgba(255, 255, 255, 0.05)",
                    boxShadow: "0 1px 2px rgba(0, 0, 0, 0.2)",
                  }}
                  aria-label="Increase movie limit"
                >
                  <MaterialIcon name="add" size={20} color="#ffffff" />
                </button>
              </div>
            </div>

            {/* Slider Bar & Thumb */}
            <div className="flex flex-col gap-2 pt-1">
              <div
                ref={trackRef}
                role="slider"
                tabIndex={0}
                aria-label="Movie limit slider"
                aria-valuemin={10}
                aria-valuemax={30}
                aria-valuenow={limit}
                onPointerDown={handleSliderPointerDown}
                onPointerMove={handleSliderPointerMove}
                onPointerUp={handleSliderPointerEnd}
                onPointerCancel={handleSliderPointerEnd}
                onKeyDown={handleSliderKeyDown}
                className="relative w-full h-6 flex items-center cursor-pointer select-none touch-none"
              >
                {/* Background Track */}
                <div
                  className="w-full h-2 rounded overflow-hidden"
                  style={{ backgroundColor: colors.surfaceContainerHighest }}
                >
                  {/* Active Crimson Fill */}
                  <div
                    className="h-full rounded"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: colors.primaryContainer,
                    }}
                  />
                </div>

                {/* Draggable Glowing Thumb */}
                <div
                  className="absolute w-5 h-5 rounded-full flex items-center justify-center pointer-events-none"
                  style={{
                    left: `${pct}%`,
                    marginLeft: "-10px",
                    backgroundColor: colors.primaryContainer,
                    boxShadow: "0 0 8px rgba(229, 9, 20, 0.8)",
                  }}
                >
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>
              </div>

              {/* Preset Markers (10 Quick, 20 Standard, 30 Marathon) */}
              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() => setLimit(10)}
                  className="flex flex-col items-start min-h-[36px] justify-center transition-opacity hover:opacity-85"
                  aria-label="Set limit to 10 Quick"
                >
                  <span
                    className="text-[12px] font-bold"
                    style={{
                      fontFamily: typography.labelMd.fontFamily,
                      color: limit === 10 ? colors.primaryContainer : "#ffffff",
                    }}
                  >
                    10
                  </span>
                  <span
                    className="text-[12px] mt-[1px]"
                    style={{
                      fontFamily: typography.bodySm.fontFamily,
                      color: "rgba(255, 255, 255, 0.60)",
                    }}
                  >
                    Quick
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setLimit(20)}
                  className="flex flex-col items-center min-h-[36px] justify-center transition-opacity hover:opacity-85"
                  aria-label="Set limit to 20 Standard"
                >
                  <span
                    className="text-[12px] font-bold"
                    style={{
                      fontFamily: typography.labelMd.fontFamily,
                      color: limit === 20 ? colors.primaryContainer : "#ffffff",
                    }}
                  >
                    20
                  </span>
                  <span
                    className="text-[12px] mt-[1px]"
                    style={{
                      fontFamily: typography.bodySm.fontFamily,
                      color: "rgba(255, 255, 255, 0.60)",
                    }}
                  >
                    Standard
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setLimit(30)}
                  className="flex flex-col items-end min-h-[36px] justify-center transition-opacity hover:opacity-85"
                  aria-label="Set limit to 30 Marathon"
                >
                  <span
                    className="text-[12px] font-bold"
                    style={{
                      fontFamily: typography.labelMd.fontFamily,
                      color: limit === 30 ? colors.primaryContainer : "#ffffff",
                    }}
                  >
                    30
                  </span>
                  <span
                    className="text-[12px] mt-[1px]"
                    style={{
                      fontFamily: typography.bodySm.fontFamily,
                      color: "rgba(255, 255, 255, 0.60)",
                    }}
                  >
                    Marathon
                  </span>
                </button>
              </div>
            </div>
          </section>

          {/* ─── 2. GAME RESOLUTION MODE SELECTOR ─── */}
          <section className="flex flex-col gap-2">
            <h2
              className="text-[24px] text-white"
              style={{
                fontFamily: typography.headlineLg.fontFamily,
                letterSpacing: "0.8px",
              }}
            >
              Game Resolution Mode
            </h2>

            <div className="flex gap-3 w-full">
              {/* Option 1: First Match */}
              <button
                type="button"
                onClick={() => setMode("first-match")}
                className="flex-1 min-w-0 flex flex-col items-start gap-2 p-[14px] rounded-xl border-2 text-left transition-all active:scale-[0.96]"
                style={{
                  backgroundColor:
                    mode === "first-match"
                      ? colors.surfaceContainer
                      : colors.surfaceContainerLow,
                  borderColor:
                    mode === "first-match" ? colors.primaryContainer : "transparent",
                  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.25)",
                }}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{
                    backgroundColor:
                      mode === "first-match"
                        ? colors.primaryContainer
                        : colors.surfaceContainerHighest,
                    boxShadow: "0 2px 3px rgba(0, 0, 0, 0.3)",
                  }}
                >
                  <MaterialIcon
                    name="bolt"
                    size={20}
                    color={
                      mode === "first-match" ? "#ffffff" : "rgba(255, 255, 255, 0.6)"
                    }
                  />
                </div>

                <div className="w-full flex flex-col gap-[2px]">
                  <div className="flex items-center justify-between w-full gap-1">
                    <span
                      className="text-[17px] text-white truncate flex-1"
                      style={{
                        fontFamily: typography.headlineLg.fontFamily,
                        letterSpacing: "0.5px",
                      }}
                    >
                      First Match
                    </span>
                    {mode === "first-match" && (
                      <MaterialIcon
                        name="check_circle"
                        size={18}
                        color={colors.primaryContainer}
                      />
                    )}
                  </div>
                  <span
                    className="text-[12px] line-clamp-2"
                    style={{
                      fontFamily: typography.bodySm.fontFamily,
                      color: "rgba(255, 255, 255, 0.60)",
                      lineHeight: "16px",
                    }}
                  >
                    Instant win when everyone likes
                  </span>
                </div>
              </button>

              {/* Option 2: All Deck */}
              <button
                type="button"
                onClick={() => setMode("all-deck")}
                className="flex-1 min-w-0 flex flex-col items-start gap-2 p-[14px] rounded-xl border-2 text-left transition-all active:scale-[0.96]"
                style={{
                  backgroundColor:
                    mode === "all-deck"
                      ? colors.surfaceContainer
                      : colors.surfaceContainerLow,
                  borderColor:
                    mode === "all-deck" ? colors.primaryContainer : "transparent",
                  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.25)",
                }}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{
                    backgroundColor:
                      mode === "all-deck"
                        ? colors.primaryContainer
                        : colors.surfaceContainerHighest,
                    boxShadow: "0 2px 3px rgba(0, 0, 0, 0.3)",
                  }}
                >
                  <MaterialIcon
                    name="flag"
                    size={20}
                    color={
                      mode === "all-deck" ? "#ffffff" : "rgba(255, 255, 255, 0.6)"
                    }
                  />
                </div>

                <div className="w-full flex flex-col gap-[2px]">
                  <div className="flex items-center justify-between w-full gap-1">
                    <span
                      className="text-[17px] text-white truncate flex-1"
                      style={{
                        fontFamily: typography.headlineLg.fontFamily,
                        letterSpacing: "0.5px",
                      }}
                    >
                      All Deck
                    </span>
                    {mode === "all-deck" && (
                      <MaterialIcon
                        name="check_circle"
                        size={18}
                        color={colors.primaryContainer}
                      />
                    )}
                  </div>
                  <span
                    className="text-[12px] line-clamp-2"
                    style={{
                      fontFamily: typography.bodySm.fontFamily,
                      color: "rgba(255, 255, 255, 0.60)",
                      lineHeight: "16px",
                    }}
                  >
                    Swipe all, rank best group scores
                  </span>
                </div>
              </button>
            </div>
          </section>

          {/* ─── 3. INFO CALLOUT BANNER ─── */}
          <div
            className="flex items-start gap-3 p-[14px] rounded-xl border"
            style={{
              backgroundColor: colors.surfaceContainerLow,
              borderColor: "rgba(255, 255, 255, 0.05)",
              boxShadow: "0 2px 4px rgba(0, 0, 0, 0.15)",
            }}
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center mt-[2px] shrink-0"
              style={{ backgroundColor: "rgba(229, 9, 20, 0.20)" }}
            >
              <MaterialIcon
                name="celebration"
                size={18}
                color={colors.primaryContainer}
              />
            </div>
            <p
              className="flex-1 text-[12px]"
              style={{
                fontFamily: typography.bodyMd.fontFamily,
                color: "rgba(255, 255, 255, 0.70)",
                lineHeight: "18px",
              }}
            >
              {mode === "first-match" ? (
                <>
                  <span
                    className="text-white font-semibold"
                    style={{ fontFamily: typography.headlineSm.fontFamily }}
                  >
                    Unanimous Sprint:{" "}
                  </span>
                  As soon as all joined friends swipe right on the exact same movie, the
                  confetti celebration triggers instantly!
                </>
              ) : (
                <>
                  <span
                    className="text-white font-semibold"
                    style={{ fontFamily: typography.headlineSm.fontFamily }}
                  >
                    Full Deck Showdown:{" "}
                  </span>
                  Everyone swipes through the entire deck, then the highest-scoring group
                  favorites are ranked on the podium.
                </>
              )}
            </p>
          </div>

          {/* ─── 4. SAVE CTA BUTTON ─── */}
          <div className="pt-2 pb-6">
            <button
              type="button"
              onClick={handleSave}
              className="w-full min-h-[52px] px-6 py-3 rounded-full flex items-center justify-center gap-2 transition-all active:scale-[0.98] active:bg-[#b80710] hover:brightness-110"
              style={{
                backgroundColor: colors.primaryContainer,
                boxShadow: "0 4px 16px rgba(229, 9, 20, 0.4)",
              }}
              aria-label={savedAlert ? "Rules Saved!" : "Save & Back to Lobby"}
            >
              <MaterialIcon name="check" size={20} color="#ffffff" className="font-bold" />
              <span
                className="text-[20px] text-white"
                style={{
                  fontFamily: typography.headlineLg.fontFamily,
                  letterSpacing: "1.2px",
                }}
              >
                {savedAlert ? "Rules Saved!" : "Save & Back to Lobby"}
              </span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function RulesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#121414]" />}>
      <RulesContent />
    </Suspense>
  );
}
