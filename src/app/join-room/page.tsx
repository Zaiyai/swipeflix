"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "@/theme/ThemeProvider";
import { FAIcon, IonIcon, OcticonIcon } from "@/components/Icons";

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

export default function JoinRoomPage() {
  const router = useRouter();
  const { colors, typography } = useTheme();

  const [code, setCode] = useState("");
  const [nick, setNick] = useState("");
  const [showHelp, setShowHelp] = useState(false);

  const initialChar = (nick.trim().charAt(0) || "?").toUpperCase();

  const handleJoin = (targetCode?: string) => {
    const cleanCode = (targetCode ?? code).trim().toUpperCase();
    if (!cleanCode) return;
    const qs = new URLSearchParams({
      code: cleanCode,
      nick: nick.trim() || "Guest Explorer",
    });
    // Joiners land in the guest lobby (host-only controls hidden)
    router.push(`/guest-lobby?${qs.toString()}`);
  };

  const handlePaste = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.readText) {
        const text = await navigator.clipboard.readText();
        const cleaned = text.trim().toUpperCase();
        if (cleaned) {
          setCode(cleaned.slice(0, 9));
          return;
        }
      }
    } catch {
      // Clipboard access denied or unavailable; fall back to sample code
    }
    setCode("FLIX-8429");
  };

  const handleCreateRoom = () => {
    const newCode = "FLIX-" + Math.floor(1000 + Math.random() * 9000);
    const qs = new URLSearchParams({
      code: newCode,
      nick: nick.trim() || "Guest Explorer",
    });
    router.push(`/lobby?${qs.toString()}`);
  };

  const openHelp = () => setShowHelp(true);
  const closeHelp = () => setShowHelp(false);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: colors.surface }}
    >
      {/* ─── HEADER ─── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md"
        style={{ backgroundColor: `${colors.surface}CC` }}
      >
        <div className="max-w-[448px] lg:max-w-[1200px] mx-auto w-full h-16 px-4 flex items-center justify-between gap-3">
          {/* Brand Wordmark */}
          <span
            className="uppercase font-bold"
            style={{
              fontFamily: typography.headlineLg.fontFamily,
              color: colors.primaryContainer,
              fontSize: 30,
              letterSpacing: "2px",
              lineHeight: "36px",
            }}
          >
            SWIPEFLIX
          </span>

          {/* Help & Info Trigger */}
          <button
            type="button"
            onClick={openHelp}
            className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-opacity hover:opacity-90 active:opacity-80"
            style={{ backgroundColor: `${colors.surfaceContainerHigh}99` }}
            aria-label="Help & Info"
          >
            <span
              style={{
                color: colors.onSurfaceVariant,
                fontSize: 20,
                fontWeight: 600,
                lineHeight: "24px",
              }}
            >
              ?
            </span>
          </button>
        </div>
      </header>

      {/* ─── MAIN CONTENT ─── */}
      <main className="flex-1 w-full max-w-[448px] lg:max-w-[1080px] mx-auto px-4 pt-[72px] pb-6 flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(420px,480px)] lg:grid-rows-[auto_auto] lg:items-center lg:content-center lg:gap-x-16 lg:gap-y-6 lg:px-8 lg:pt-20 lg:pb-8">
        {/* ─── Title Section ─── */}
        <div className="flex flex-col items-center mt-2 lg:col-start-1 lg:row-start-1 lg:items-start lg:mt-0">
          {/* Badge pill */}
          <div
            className="px-[10px] py-[2px] rounded-full mb-2"
            style={{ backgroundColor: colors.surfaceContainerHigh }}
          >
            <span
              className="uppercase font-bold block"
              style={{
                color: colors.primaryContainer,
                fontFamily: typography.labelMd.fontFamily,
                fontSize: 12,
                letterSpacing: "1.2px",
                lineHeight: "16px",
              }}
            >
              MATCH &amp; WATCH
            </span>
          </div>

          {/* Headline */}
          <h1
            className="uppercase text-white"
            style={{
              fontFamily: typography.headlineLg.fontFamily,
              fontSize: 36,
              letterSpacing: "1.5px",
              lineHeight: "42px",
            }}
          >
            JOIN SESSION
          </h1>

          {/* Subtitle */}
          <p
            className="text-center mt-1 max-w-[260px] lg:max-w-[380px] lg:text-left"
            style={{
              color: "rgba(255,255,255,0.6)",
              fontSize: 12,
              lineHeight: "16px",
            }}
          >
            Enter your party room code to start swiping movies together.
          </p>
        </div>

        {/* ─── Avatar Section ─── */}
        <div className="flex flex-col items-center -my-1 lg:col-start-1 lg:row-start-2 lg:items-center">
          <div
            className="relative w-16 h-16 lg:w-20 lg:h-20 rounded-full border-2 flex items-center justify-center"
            style={{
              backgroundColor: colors.surfaceContainerHigh,
              borderColor: `${colors.primaryContainer}80`,
            }}
          >
            <span
              className="font-bold text-[24px] lg:text-[32px] leading-7 lg:leading-9"
              style={{
                color: colors.primaryContainer,
                fontFamily: typography.labelMd.fontFamily,
              }}
            >
              {initialChar}
            </span>
            {/* Face badge */}
            <div
              className="absolute -bottom-1 -right-1 w-5 h-5 lg:w-6 lg:h-6 rounded-full flex items-center justify-center"
              style={{ backgroundColor: colors.primaryContainer }}
            >
              <span
                className="text-[12px] lg:text-[14px] leading-none"
                style={{ color: "#ffffff" }}
              >
                ☺
              </span>
            </div>
          </div>
          <span
            className="mt-1 font-medium"
            style={{
              fontFamily: typography.labelMd.fontFamily,
              color: "rgba(255,255,255,0.7)",
              fontSize: 12,
              letterSpacing: "0.6px",
              lineHeight: "16px",
            }}
          >
            {nick.trim() || "Guest Explorer"}
          </span>
        </div>

        {/* ─── Form Card ─── */}
        <div
          className="rounded-xl p-4 border flex flex-col gap-[14px] lg:col-start-2 lg:row-start-1"
          style={{
            backgroundColor: colors.surfaceContainerLow,
            borderColor: `${colors.outlineVariant}4D`,
          }}
        >
          {/* Room Code Field */}
          <div>
            <div className="flex justify-between items-center mb-[6px]">
              <label
                htmlFor="room-code-input"
                className="uppercase font-bold"
                style={{
                  fontFamily: typography.labelMd.fontFamily,
                  fontSize: 12,
                  letterSpacing: "1.2px",
                  color: "rgba(255,255,255,0.7)",
                  lineHeight: "16px",
                }}
              >
                ROOM CODE
              </label>
              <button
                type="button"
                onClick={handlePaste}
                className="flex items-center gap-1 cursor-pointer hover:opacity-85 active:opacity-75 transition-opacity"
              >
                <OcticonIcon
                  name="paste"
                  size={16}
                  color={colors.primaryContainer}
                />
                <span
                  className="font-bold"
                  style={{
                    color: colors.primaryContainer,
                    fontSize: 12,
                    lineHeight: "16px",
                  }}
                >
                  Paste Code
                </span>
              </button>
            </div>
            <div className="relative">
              <input
                id="room-code-input"
                type="text"
                maxLength={9}
                placeholder="FLIX-8429"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                autoCapitalize="characters"
                autoCorrect="off"
                spellCheck={false}
                className="w-full border rounded-xl px-[14px] py-[10px] text-center uppercase outline-none focus:border-white/40 placeholder:text-white/30"
                style={{
                  backgroundColor: colors.surfaceContainerHighest,
                  borderColor: `${colors.outlineVariant}80`,
                  color: "#ffffff",
                  fontFamily: typography.labelMd.fontFamily,
                  fontSize: 18,
                  fontWeight: 700,
                  letterSpacing: "3px",
                  lineHeight: "24px",
                }}
              />
            </div>
          </div>

          {/* Nickname Field */}
          <div>
            <div className="flex justify-between items-center mb-[6px]">
              <label
                htmlFor="nickname-input"
                className="uppercase font-bold"
                style={{
                  fontFamily: typography.labelMd.fontFamily,
                  fontSize: 12,
                  letterSpacing: "1.2px",
                  color: "rgba(255,255,255,0.7)",
                  lineHeight: "16px",
                }}
              >
                YOUR NICKNAME
              </label>
              <span
                style={{
                  fontSize: 12,
                  color: "rgba(255,255,255,0.5)",
                  lineHeight: "16px",
                }}
              >
                {nick.length}/12
              </span>
            </div>
            <input
              id="nickname-input"
              type="text"
              maxLength={12}
              placeholder="e.g. CinemaLover"
              value={nick}
              onChange={(e) => setNick(e.target.value)}
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              className="w-full border rounded-xl px-[14px] py-[10px] outline-none focus:border-white/40 placeholder:text-white/40"
              style={{
                backgroundColor: colors.surfaceContainerHighest,
                borderColor: `${colors.outlineVariant}80`,
                color: "#ffffff",
                fontSize: 14,
                lineHeight: "20px",
              }}
            />
          </div>

          {/* Recent Room Pill */}
          <div
            className="flex items-center justify-between p-2 rounded-xl border"
            style={{
              backgroundColor: colors.surfaceContainer,
              borderColor: `${colors.outlineVariant}33`,
            }}
          >
            <div className="flex items-center gap-2">
              <FAIcon
                name="clock-rotate-left"
                size={16}
                color={colors.primaryContainer}
              />
              <div className="flex flex-col">
                <span
                  className="font-semibold text-white"
                  style={{
                    fontSize: 12,
                    lineHeight: "16px",
                  }}
                >
                  Recent Room
                </span>
                <span
                  style={{
                    fontSize: 11,
                    color: "rgba(255,255,255,0.6)",
                    lineHeight: "14px",
                  }}
                >
                  FLIX-8429 • Movie Night
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleJoin("FLIX-8429")}
              className="px-[10px] py-1 rounded-lg cursor-pointer hover:opacity-85 active:opacity-75 transition-opacity"
              style={{ backgroundColor: colors.surfaceContainerHighest }}
            >
              <span
                className="font-bold"
                style={{
                  color: colors.primaryContainer,
                  fontFamily: typography.labelMd.fontFamily,
                  fontSize: 12,
                  lineHeight: "16px",
                }}
              >
                Rejoin
              </span>
            </button>
          </div>
        </div>

        {/* ─── Bottom Actions ─── */}
        <div className="mt-2 flex flex-col gap-2 lg:col-start-2 lg:row-start-2 lg:mt-0">
          {/* Enter Lobby (Primary CTA) */}
          <button
            type="button"
            onClick={() => handleJoin()}
            className="btn-press w-full py-[14px] rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all"
            style={{
              backgroundColor: colors.primaryContainer,
              boxShadow: "0 4px 8px rgba(229, 9, 20, 0.2)",
            }}
          >
            <IonIcon name="enter-outline" size={24} color="#ffffff" />
            <span
              className="uppercase font-bold text-white"
              style={{
                fontFamily: typography.headlineLg.fontFamily,
                fontSize: 24,
                letterSpacing: "2px",
                lineHeight: "28px",
              }}
            >
              ENTER LOBBY
            </span>
          </button>

          {/* Divider */}
          <div className="flex items-center gap-2 my-1">
            <div className="flex-1 h-px bg-white/10" />
            <span
              className="uppercase font-semibold"
              style={{
                fontFamily: typography.labelMd.fontFamily,
                fontSize: 11,
                letterSpacing: "1.2px",
                color: "rgba(255,255,255,0.5)",
                lineHeight: "14px",
              }}
            >
              OR HOST A PARTY
            </span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Create a Room (Secondary CTA) */}
          <button
            type="button"
            onClick={handleCreateRoom}
            className="btn-press w-full py-3 rounded-xl border flex items-center justify-center gap-2 cursor-pointer transition-all"
            style={{
              backgroundColor: colors.surfaceContainerHigh,
              borderColor: "rgba(255,255,255,0.1)",
            }}
          >
            <FAIcon name="plus" size={20} color={colors.primaryContainer} />
            <span
              className="uppercase font-bold text-white"
              style={{
                fontFamily: typography.headlineLg.fontFamily,
                fontSize: 20,
                letterSpacing: "1.5px",
                lineHeight: "24px",
              }}
            >
              CREATE A ROOM
            </span>
          </button>

          {/* Footer note */}
          <p
            className="text-center mt-1"
            style={{
              fontSize: 11,
              color: "rgba(255,255,255,0.5)",
              lineHeight: "15px",
            }}
          >
            Need to join instead? Ask your party host for their 4-digit or 8-character code.
          </p>
        </div>
      </main>

      {/* ─── HELP & INFO MODAL ─── */}
      {showHelp && (
        <div
          className="modal-backdrop fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="help-modal-title"
        >
          {/* Tapping the scrim dismisses the modal */}
          <button
            type="button"
            onClick={closeHelp}
            className="absolute inset-0 w-full h-full cursor-default"
            aria-label="Close Help & Info"
          />

          <div
            className="modal-card relative w-full max-w-[380px] rounded-2xl border p-6 flex flex-col gap-5"
            style={{
              backgroundColor: colors.surfaceContainer,
              borderColor: `${colors.outlineVariant}33`,
              boxShadow: "0 16px 28px rgba(0, 0, 0, 0.55)",
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3">
              <h2
                id="help-modal-title"
                className="flex-1 uppercase text-white"
                style={{
                  fontFamily: typography.headlineLg.fontFamily,
                  fontSize: 22,
                  letterSpacing: "1.2px",
                  lineHeight: "26px",
                }}
              >
                HOW SWIPEFLIX WORKS
              </h2>
              <button
                type="button"
                onClick={closeHelp}
                className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer hover:opacity-80 active:opacity-70 transition-opacity"
                style={{ backgroundColor: colors.surfaceContainerHigh }}
                aria-label="Close"
              >
                <IonIcon name="close" size={18} color={colors.onSurface} />
              </button>
            </div>

            {/* 3-Step Guide */}
            <div className="flex flex-col gap-4">
              {HELP_STEPS.map((step, index) => (
                <div key={step.title} className="flex items-start gap-3">
                  <div
                    className="w-9 h-9 rounded-[10px] border flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: colors.surfaceContainerHigh,
                      borderColor: `${colors.primaryContainer}4D`,
                    }}
                  >
                    <span
                      style={{
                        color: colors.primaryContainer,
                        fontFamily: typography.headlineLg.fontFamily,
                        fontSize: 20,
                        lineHeight: "22px",
                        letterSpacing: "0.5px",
                      }}
                    >
                      {`0${index + 1}`}
                    </span>
                  </div>
                  <div className="flex-1 flex flex-col gap-[2px]">
                    <span
                      className="text-white"
                      style={{
                        fontFamily: typography.headlineSm.fontFamily,
                        fontSize: 15,
                        lineHeight: "20px",
                      }}
                    >
                      {step.title}
                    </span>
                    <span
                      style={{
                        fontFamily: typography.bodyMd.fontFamily,
                        fontSize: 13,
                        color: "rgba(255,255,255,0.65)",
                        lineHeight: "18px",
                      }}
                    >
                      {step.description}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Primary CTA */}
            <button
              type="button"
              onClick={closeHelp}
              className="btn-press w-full py-[13px] rounded-xl flex items-center justify-center mt-[2px] cursor-pointer transition-all"
              style={{ backgroundColor: colors.primaryContainer }}
            >
              <span
                className="uppercase text-white"
                style={{
                  fontFamily: typography.headlineLg.fontFamily,
                  fontSize: 20,
                  letterSpacing: "1.5px",
                  lineHeight: "24px",
                }}
              >
                GOT IT, LET&apos;S WATCH
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
