"use client";

import { Suspense, useCallback, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import CopyLinkToast from "@/components/CopyLinkToast";
import { IonIcon, MaterialIcon } from "@/components/Icons";
import { useTheme } from "@/theme/ThemeProvider";

interface Player {
  name: string;
  initial: string;
  isHost: boolean;
  status: string;
}

function LobbyContent() {
  const { colors, typography } = useTheme();
  const router = useRouter();
  const searchParams = useSearchParams();

  const roomCode = searchParams.get("code") || "FLIX-8429";
  const userNick = searchParams.get("nick") || "Alex";
  const userInitial = (userNick.trim().charAt(0) || "A").toUpperCase();

  const [showExitModal, setShowExitModal] = useState(false);
  const [copyToast, setCopyToast] = useState({ visible: false, trigger: 0 });

  const limitParam = searchParams.get("limit");
  const modeParam = searchParams.get("mode");
  const deckSize = limitParam ? parseInt(limitParam, 10) || 20 : 20;
  const gameMode = modeParam === "all-deck" ? "all-deck" : "first-match";

  const players: Player[] = [
    { name: userNick, initial: userInitial, isHost: true, status: "Host" },
    // { name: "Jordan", initial: "J", isHost: false, status: "Ready" },
    // { name: "Sam", initial: "S", isHost: false, status: "Ready" },
    // { name: "Maya", initial: "M", isHost: false, status: "Ready" },
  ];

  const copyLink = useCallback(() => {
    if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(roomCode).catch(() => {});
    }
    setCopyToast((current) => ({ visible: true, trigger: current.trigger + 1 }));
  }, [roomCode]);

  const dismissCopyToast = useCallback(() => {
    setCopyToast((current) => ({ ...current, visible: false }));
  }, []);

  const handleHostControls = () => {
    const qs = new URLSearchParams({
      code: roomCode,
      nick: userNick,
      limit: deckSize.toString(),
      mode: gameMode,
    });
    router.push(`/rules?${qs.toString()}`);
  };

  const handleStartSwiping = () => {
    const qs = new URLSearchParams({
      code: roomCode,
      nick: userNick,
      limit: deckSize.toString(),
      mode: gameMode,
    });
    router.push(`/swiping?${qs.toString()}`);
  };

  const handleLeaveRoom = () => {
    setShowExitModal(false);
    router.replace("/join-room");
  };

  return (
    <div className="min-h-screen w-full" style={{ backgroundColor: colors.surface }}>
      {/* ─── UNIVERSAL TOP HEADER ─── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-md"
        style={{
          backgroundColor: "rgba(17, 19, 25, 0.92)",
          borderBottomColor: colors.surfaceContainerHighest + "66",
        }}
      >
        <div className="h-16 max-w-[448px] lg:max-w-[1200px] w-full mx-auto px-4 flex items-center justify-between">
          {/* Brand Wordmark */}
          <div className="flex items-center">
            <span
              className="text-[28px] font-bold uppercase"
              style={{
                fontFamily: typography.headlineLg.fontFamily,
                color: colors.primaryContainer,
                letterSpacing: "2px",
                lineHeight: "32px",
              }}
            >
              SWIPEFLIX
            </span>
          </div>

          {/* Header Right Actions */}
          <div className="flex items-center gap-2">
            {/* Copy Room Pill */}
            <button
              type="button"
              onClick={copyLink}
              aria-label="Copy Room ID"
              className="min-h-[36px] px-[10px] rounded-full flex items-center gap-[5px] border transition-all active:opacity-80 active:scale-[0.96]"
              style={{
                backgroundColor: colors.surfaceContainer,
                borderColor: colors.surfaceContainerHighest,
              }}
            >
              <MaterialIcon name="tag" size={15} color={colors.primaryContainer} />
              <span
                className="text-[12px] text-white font-semibold uppercase"
                style={{
                  fontFamily: typography.bodyMd.fontFamily,
                  letterSpacing: "0.8px",
                }}
              >
                {roomCode}
              </span>
              <IonIcon
                name="copy-outline"
                size={14}
                color="rgba(255, 255, 255, 0.6)"
              />
            </button>

            {/* Ready Status Pill */}
            <div
              className="min-h-[36px] px-[10px] rounded-full flex items-center gap-[6px] border"
              style={{
                backgroundColor: colors.surfaceContainerLow,
                borderColor: colors.surfaceContainerHighest,
              }}
            >
              <div
                className="w-2 h-2 rounded-full animate-pulse-dot"
                style={{ backgroundColor: colors.primaryContainer }}
              />
              <span
                className="text-[12px] text-white font-semibold"
                style={{ fontFamily: typography.bodyMd.fontFamily }}
              >
                {players.length}/8
              </span>
            </div>

            {/* Leave Room Trigger */}
            <button
              type="button"
              onClick={() => setShowExitModal(true)}
              aria-label="Leave Room"
              className="w-9 h-9 rounded-full flex items-center justify-center border transition-all active:opacity-80 active:scale-95"
              style={{
                backgroundColor: colors.surfaceContainer,
                borderColor: colors.surfaceContainerHighest,
              }}
            >
              <IonIcon
                name="log-out-outline"
                size={18}
                color="rgba(255, 255, 255, 0.7)"
              />
            </button>
          </div>
        </div>
      </header>

      {/* ─── MAIN CONTENT ─── */}
      <main className="w-full overflow-y-auto px-4 pt-[76px] pb-6 lg:min-h-screen lg:flex lg:flex-col lg:justify-center">
        <div className="max-w-[448px] lg:max-w-[1000px] w-full mx-auto flex flex-col gap-4 relative lg:grid lg:grid-cols-2 lg:items-start lg:gap-6">
          {/* Top Ambient Crimson Glow */}
          <div
            className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 w-64 h-[120px] rounded-[128px] blur-2xl"
            style={{ backgroundColor: "rgba(229, 9, 20, 0.16)" }}
          />

          {/* ─── 1. ROOM ACCESS CODE HERO CARD ─── */}
          <section
            className="rounded-[16px] p-4 flex flex-col items-center border overflow-hidden relative mt-1 lg:col-start-1 lg:row-start-1"
            style={{
              backgroundColor: colors.surfaceContainerLow,
              borderColor: colors.surfaceContainerHighest + "99",
              boxShadow: "0 8px 16px rgba(0, 0, 0, 0.4)",
            }}
          >
            {/* Top red accent line gradient */}
            <div
              className="absolute top-0 left-0 right-0 h-[2px] opacity-80"
              style={{
                background: `linear-gradient(to right, transparent, ${colors.primaryContainer}, transparent)`,
              }}
            />

            <span
              className="text-[11px] uppercase font-semibold mb-1"
              style={{
                color: "rgba(255, 255, 255, 0.6)",
                letterSpacing: "2px",
                fontFamily: typography.bodyMd.fontFamily,
              }}
            >
              ROOM ACCESS CODE
            </span>

            <span
              className="text-[48px] text-white mb-3"
              style={{
                fontFamily: typography.headlineLg.fontFamily,
                letterSpacing: "2px",
                lineHeight: "52px",
              }}
            >
              {roomCode}
            </span>

            {/* Dual action buttons */}
            <div className="w-full flex flex-row gap-[10px]">
              {/* Tap to copy link */}
              <button
                type="button"
                onClick={copyLink}
                className="flex-1 flex items-center justify-center gap-[6px] py-3 px-[10px] rounded-[12px] transition-all active:opacity-90 active:scale-[0.98]"
                style={{
                  backgroundColor: colors.primaryContainer,
                  boxShadow: "0 4px 8px rgba(229, 9, 20, 0.3)",
                }}
              >
                <IonIcon name="copy-outline" size={18} color="#ffffff" />
                <span
                  className="text-white text-[13px] font-semibold truncate"
                  style={{ fontFamily: typography.bodyMd.fontFamily }}
                >
                  Tap to Copy Link
                </span>
              </button>

              {/* Host controls */}
              <button
                type="button"
                onClick={handleHostControls}
                className="flex-1 flex items-center justify-center gap-[6px] py-3 px-[10px] rounded-[12px] border transition-all active:opacity-90 active:scale-[0.98]"
                style={{
                  backgroundColor: colors.surfaceContainer,
                  borderColor: colors.surfaceContainerHighest,
                }}
              >
                <MaterialIcon
                  name="tune"
                  size={18}
                  color={colors.primaryContainer}
                />
                <span
                  className="text-white text-[13px] font-semibold truncate"
                  style={{ fontFamily: typography.bodyMd.fontFamily }}
                >
                  Host Controls
                </span>
              </button>
            </div>
          </section>

          {/* ─── 2. RULES PREVIEW PILL ─── */}
          <button
            type="button"
            onClick={handleHostControls}
            className="w-full flex items-center justify-between p-3 rounded-[12px] border text-left transition-colors active:border-[#e50914]/40 lg:col-start-1 lg:row-start-2"
            style={{
              backgroundColor: colors.surfaceContainerLow,
              borderColor: colors.surfaceContainerHighest + "99",
            }}
          >
            <div className="flex items-center gap-[10px] flex-1">
              <div
                className="w-8 h-8 rounded-[8px] flex items-center justify-center shrink-0"
                style={{ backgroundColor: "rgba(229, 9, 20, 0.15)" }}
              >
                <MaterialIcon name="tune" size={18} color={colors.primaryContainer} />
              </div>
              <div className="flex flex-col">
                <span
                  className="text-[12px] text-white font-semibold"
                  style={{
                    fontFamily: typography.headlineSm.fontFamily,
                    lineHeight: "16px",
                  }}
                >
                  {deckSize} Movies •{" "}
                  {gameMode === "first-match" ? "Unanimous Sprint" : "All Deck Marathon"}
                </span>
                <span
                  className="text-[11px]"
                  style={{
                    color: "rgba(255, 255, 255, 0.5)",
                    lineHeight: "14px",
                  }}
                >
                  Tap to edit deck &amp; win conditions
                </span>
              </div>
            </div>
            <IonIcon
              name="chevron-forward"
              size={18}
              color="rgba(255, 255, 255, 0.4)"
            />
          </button>

          {/* ─── 3. WATCH PARTY ATTENDEES (CINEMA ARMCHAIR SEATING) ─── */}
          <section
            className="rounded-[16px] p-4 border overflow-hidden flex flex-col items-center lg:col-start-2 lg:row-start-1 lg:row-span-2"
            style={{
              backgroundColor: colors.surfaceContainerLow,
              borderColor: colors.surfaceContainerHighest + "99",
              boxShadow: "0 8px 16px rgba(0, 0, 0, 0.4)",
            }}
          >
            {/* Watch party header */}
            <div className="flex items-center justify-between w-full mb-3">
              <div className="flex items-center gap-2">
                <div
                  className="w-7 h-7 rounded-[8px] border flex items-center justify-center"
                  style={{
                    backgroundColor: "rgba(229, 9, 20, 0.20)",
                    borderColor: "rgba(229, 9, 20, 0.30)",
                  }}
                >
                  <MaterialIcon name="groups" size={18} color={colors.primaryContainer} />
                </div>
                <h2
                  className="text-[20px] text-white"
                  style={{
                    fontFamily: typography.headlineLg.fontFamily,
                    letterSpacing: "1px",
                    lineHeight: "24px",
                  }}
                >
                  WATCH PARTY
                </h2>
              </div>

              {/* Status pill */}
              <div
                className="flex items-center gap-[6px] px-[10px] py-1 rounded-full border"
                style={{
                  backgroundColor: colors.surfaceContainer,
                  borderColor: colors.surfaceContainerHighest,
                }}
              >
                <div
                  className="w-2 h-2 rounded-full animate-pulse-dot"
                  style={{ backgroundColor: colors.primaryContainer }}
                />
                <span
                  className="text-[11px] font-medium"
                  style={{
                    color: "rgba(255, 255, 255, 0.8)",
                    fontFamily: typography.bodyMd.fontFamily,
                  }}
                >
                  {players.length} of 8 Ready
                </span>
              </div>
            </div>

            {/* Horizontal Seating Row */}
            <div className="w-full overflow-x-auto hide-scrollbar">
              <div className="flex items-end justify-center gap-3 py-2 px-1 min-w-max mx-auto">
                {players.map((player, idx) => (
                  <div key={idx} className="flex flex-col items-center w-[60px] shrink-0">
                    {/* Cinema Armchair Graphic */}
                    <div className="flex flex-col items-center relative">
                      {/* Armchair backrest */}
                      <div
                        className="w-[56px] h-[64px] rounded-t-[16px] border p-1 flex flex-col items-center relative"
                        style={{
                          background: "linear-gradient(to bottom, #800a12, #50060c, #260306)",
                          borderColor: "rgba(229, 9, 20, 0.4)",
                          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.5)",
                        }}
                      >
                        {/* Top headrest decorative strip */}
                        <div
                          className="w-8 h-2 rounded-[4px] mb-1 opacity-70"
                          style={{ backgroundColor: "rgba(229, 9, 20, 0.4)" }}
                        />

                        {/* Circular Avatar */}
                        <div
                          className="w-10 h-10 rounded-full border-2 overflow-hidden"
                          style={{
                            borderColor: player.isHost
                              ? colors.primaryContainer
                              : colors.surfaceContainerHighest,
                          }}
                        >
                          <div
                            className="w-full h-full flex items-center justify-center"
                            style={{ backgroundColor: colors.surfaceContainerHighest }}
                          >
                            <span
                              className="text-[16px] font-bold text-white"
                              style={{ fontFamily: typography.bodyMd.fontFamily }}
                            >
                              {player.initial}
                            </span>
                          </div>
                        </div>

                        {/* Left Armrest */}
                        <div
                          className="absolute bottom-1 -left-[3px] w-[6px] h-5 rounded-[3px] border"
                          style={{
                            backgroundColor: "#5a060d",
                            borderColor: "rgba(255, 255, 255, 0.1)",
                          }}
                        />

                        {/* Right Armrest */}
                        <div
                          className="absolute bottom-1 -right-[3px] w-[6px] h-5 rounded-[3px] border"
                          style={{
                            backgroundColor: "#5a060d",
                            borderColor: "rgba(255, 255, 255, 0.1)",
                          }}
                        />
                      </div>

                      {/* Bottom Cushion Base */}
                      <div
                        className="w-12 h-[10px] rounded-b-[6px]"
                        style={{ backgroundColor: "#400408" }}
                      />
                    </div>

                    {/* Player Label */}
                    <span
                      className="text-[12px] font-medium max-w-[58px] mt-[6px] text-center truncate"
                      style={{
                        color: "rgba(255, 255, 255, 0.9)",
                        fontFamily: typography.bodyMd.fontFamily,
                      }}
                    >
                      {player.name}
                    </span>
                    <span
                      className="text-[10px] uppercase text-center"
                      style={{
                        color: player.isHost
                          ? colors.primaryContainer
                          : "rgba(255, 255, 255, 0.7)",
                        fontWeight: player.isHost ? 700 : 500,
                        letterSpacing: "0.5px",
                        fontFamily: typography.bodyMd.fontFamily,
                      }}
                    >
                      {player.status}
                    </span>
                  </div>
                ))}

                {/* Open Invite Seat (Seat {players.length + 1}) */}
                <button
                  type="button"
                  onClick={copyLink}
                  className="flex flex-col items-center w-[60px] shrink-0 opacity-75 hover:opacity-100 active:opacity-100 transition-opacity"
                >
                  <div className="flex flex-col items-center relative">
                    {/* Dashed Inactive Armchair Back */}
                    <div
                      className="w-[56px] h-[64px] rounded-t-[16px] border border-dashed p-1 flex flex-col items-center justify-center relative"
                      style={{
                        backgroundColor: colors.surfaceContainer,
                        borderColor: colors.outline + "4D",
                      }}
                    >
                      <div
                        className="w-8 h-[6px] rounded-[3px] mb-[6px] opacity-40"
                        style={{ backgroundColor: colors.surfaceBright }}
                      />

                      {/* Plus Icon Circle */}
                      <div
                        className="w-9 h-9 rounded-full border border-dashed flex items-center justify-center"
                        style={{
                          backgroundColor: colors.surfaceContainerHigh + "99",
                          borderColor: colors.outlineVariant + "80",
                        }}
                      >
                        <IonIcon
                          name="add"
                          size={18}
                          color="rgba(255, 255, 255, 0.5)"
                        />
                      </div>

                      {/* Armrests */}
                      <div
                        className="absolute bottom-1 -left-[3px] w-[5px] h-4 rounded-[2.5px]"
                        style={{ backgroundColor: colors.surfaceBright + "66" }}
                      />
                      <div
                        className="absolute bottom-1 -right-[3px] w-[5px] h-4 rounded-[2.5px]"
                        style={{ backgroundColor: colors.surfaceBright + "66" }}
                      />
                    </div>

                    {/* Open Base Cushion */}
                    <div
                      className="w-12 h-2 rounded-b-[6px]"
                      style={{ backgroundColor: colors.surfaceContainerHigh }}
                    />
                  </div>

                  <span
                    className="text-[11px] mt-[6px] font-medium"
                    style={{
                      color: "rgba(255, 255, 255, 0.7)",
                      fontFamily: typography.bodyMd.fontFamily,
                    }}
                  >
                    Seat {players.length + 1}
                  </span>
                  <span
                    className="text-[9px] uppercase"
                    style={{
                      color: "rgba(255, 255, 255, 0.4)",
                      letterSpacing: "0.8px",
                      fontFamily: typography.bodyMd.fontFamily,
                    }}
                  >
                    OPEN
                  </span>
                </button>
              </div>
            </div>

            {/* Waiting for friends footer line */}
            <div
              className="pt-3 mt-2 flex items-center justify-center gap-2 border-t w-full"
              style={{ borderTopColor: colors.surfaceContainer + "99" }}
            >
              <div
                className="w-2 h-2 rounded-full animate-pulse-dot"
                style={{ backgroundColor: colors.primaryContainer }}
              />
              <span
                className="text-[12px]"
                style={{
                  color: "rgba(255, 255, 255, 0.7)",
                  letterSpacing: "0.3px",
                  fontFamily: typography.bodyMd.fontFamily,
                }}
              >
                Waiting for friends to tap the link...
              </span>
            </div>
          </section>

          {/* ─── 4. START SWIPING CTA ─── */}
          <div className="flex flex-col gap-2 pt-1 lg:col-span-2 lg:mx-auto lg:w-full lg:max-w-[480px]">
            <button
              type="button"
              onClick={handleStartSwiping}
              className="w-full min-h-[56px] py-[14px] px-6 rounded-[16px] flex items-center justify-center gap-2 transition-all active:opacity-90 active:scale-[0.98]"
              style={{
                backgroundColor: colors.primaryContainer,
                boxShadow: "0 6px 12px rgba(229, 9, 20, 0.35)",
              }}
            >
              <span
                className="text-[22px] text-white uppercase"
                style={{
                  fontFamily: typography.headlineLg.fontFamily,
                  letterSpacing: "1.5px",
                }}
              >
                START SWIPING
              </span>
              <IonIcon name="arrow-forward" size={20} color="#ffffff" />
            </button>

            {/* Helper reassurance */}
            <div className="flex items-center justify-center gap-[6px]">
              <IonIcon
                name="shield-checkmark-outline"
                size={14}
                color="rgba(255, 255, 255, 0.6)"
              />
              <span
                className="text-[11px] text-center"
                style={{
                  color: "rgba(255, 255, 255, 0.6)",
                  fontFamily: typography.bodyMd.fontFamily,
                }}
              >
                No accounts required • Host starts when group is ready
              </span>
            </div>
          </div>

          {/* ─── 5. TMDB COMPLIANCE FOOTER ─── */}
          <footer className="flex items-center justify-center pt-2">
            <p
              className="text-[11px] uppercase"
              style={{
                color: "rgba(255, 255, 255, 0.4)",
                letterSpacing: "0.8px",
                fontFamily: typography.bodyMd.fontFamily,
              }}
            >
              POWERED BY{" "}
              <span
                className="text-[12px] font-bold"
                style={{
                  color: "rgba(255, 255, 255, 0.7)",
                  fontFamily: typography.bodyMd.fontFamily,
                }}
              >
                TMDB
              </span>{" "}
              • Movie data &amp; high-res posters
            </p>
          </footer>
        </div>
      </main>

      {/* ─── 6. LEAVE ROOM CONFIRMATION MODAL ─── */}
      {showExitModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-5 modal-backdrop"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.82)" }}
          onClick={() => setShowExitModal(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-[360px] rounded-[16px] p-6 border flex flex-col items-center gap-3 modal-card"
            style={{
              backgroundColor: colors.surfaceContainer,
              borderColor: colors.surfaceContainerHighest,
              boxShadow: "0 12px 24px rgba(0, 0, 0, 0.5)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2
              className="text-[30px] text-white uppercase"
              style={{
                fontFamily: typography.headlineLg.fontFamily,
                letterSpacing: "1.5px",
              }}
            >
              LEAVE ROOM?
            </h2>

            <p
              className="text-[14px] text-center"
              style={{
                color: "rgba(255, 255, 255, 0.7)",
                lineHeight: "20px",
                fontFamily: typography.bodyMd.fontFamily,
              }}
            >
              {/* If you leave now, you won't be able to participate in this watch party session unless re-invited. */}
            </p>

            <div className="flex flex-row gap-3 w-full mt-2">
              <button
                type="button"
                onClick={() => setShowExitModal(false)}
                className="flex-1 py-3 px-4 rounded-[12px] flex items-center justify-center transition-opacity active:opacity-80"
                style={{ backgroundColor: colors.surfaceContainerHigh }}
              >
                <span
                  className="text-[12px] font-semibold text-white"
                  style={{ fontFamily: typography.bodyMd.fontFamily }}
                >
                  Cancel
                </span>
              </button>

              <button
                type="button"
                onClick={handleLeaveRoom}
                className="flex-1 py-3 px-4 rounded-[12px] flex items-center justify-center transition-opacity active:opacity-85"
                style={{ backgroundColor: colors.primaryContainer }}
              >
                <span
                  className="text-[12px] font-semibold text-white"
                  style={{ fontFamily: typography.bodyMd.fontFamily }}
                >
                  Leave Party
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      <CopyLinkToast
        visible={copyToast.visible}
        trigger={copyToast.trigger}
        onDismiss={dismissCopyToast}
      />
    </div>
  );
}

export default function LobbyPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#121414]" />}>
      <LobbyContent />
    </Suspense>
  );
}
