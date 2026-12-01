// Guest Lobby Room Screen – same design as lobby, without host controls
// Route: /guest-lobby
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

function GuestLobbyContent() {
  const { colors, typography } = useTheme();
  const router = useRouter();
  const searchParams = useSearchParams();

  const roomCode = searchParams.get("code") || "FLIX-8429";
  const userNick = searchParams.get("nick") || "Alex";
  const userInitial = (userNick.trim().charAt(0) || "A").toUpperCase();

  const [showExitModal, setShowExitModal] = useState(false);
  const [copyToast, setCopyToast] = useState({ visible: false, trigger: 0 });

  const limitParam = searchParams.get("limit");
  const deckSize = limitParam ? parseInt(limitParam, 10) || 20 : 20;
  const gameMode =
    searchParams.get("mode") === "all-deck" ? "all-deck" : "first-match";

  const players: Player[] = [
    { name: userNick, initial: userInitial, isHost: false, status: "Ready" },
    { name: "Jordan", initial: "J", isHost: true, status: "Host" },
    { name: "Sam", initial: "S", isHost: false, status: "Ready" },
    { name: "Maya", initial: "M", isHost: false, status: "Ready" },
  ];

  const copyLink = useCallback(() => {
    if (
      typeof navigator !== "undefined" &&
      navigator.clipboard &&
      navigator.clipboard.writeText
    ) {
      navigator.clipboard.writeText(roomCode).catch(() => {});
    }
    setCopyToast((current) => ({ visible: true, trigger: current.trigger + 1 }));
  }, [roomCode]);

  const dismissCopyToast = useCallback(() => {
    setCopyToast((current) => ({ ...current, visible: false }));
  }, []);

  const handleLeaveRoom = () => {
    setShowExitModal(false);
    router.replace("/join-room");
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: colors.surface }}
    >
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
              className="font-bold uppercase"
              style={{
                fontFamily: typography.headlineLg.fontFamily,
                color: colors.primaryContainer,
                fontSize: 28,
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
              className="min-h-[36px] px-[10px] rounded-full flex items-center gap-[5px] border btn-press-sm cursor-pointer"
              style={{
                backgroundColor: colors.surfaceContainer,
                borderColor: colors.surfaceContainerHighest,
              }}
              aria-label="Copy Room ID"
            >
              <MaterialIcon
                name="tag"
                size={15}
                color={colors.primaryContainer}
              />
              <span
                className="text-white font-semibold uppercase"
                style={{
                  fontFamily: typography.bodyMd.fontFamily,
                  fontSize: 12,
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

            {/* Ready Status Pill (4/4) */}
            <div
              className="min-h-[36px] px-[10px] rounded-full flex items-center gap-[6px] border"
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
                className="text-white font-semibold"
                style={{
                  fontFamily: typography.bodyMd.fontFamily,
                  fontSize: 12,
                }}
              >
                4/4
              </span>
            </div>

            {/* Leave Room Trigger */}
            <button
              type="button"
              onClick={() => setShowExitModal(true)}
              className="w-9 h-9 rounded-full flex items-center justify-center border btn-press-sm cursor-pointer"
              style={{
                backgroundColor: colors.surfaceContainer,
                borderColor: colors.surfaceContainerHighest,
              }}
              aria-label="Leave Room"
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
      <main className="flex-1 overflow-y-auto px-4 pt-[76px] pb-6 lg:flex lg:flex-col lg:justify-center">
        <div className="max-w-[448px] lg:max-w-[840px] w-full mx-auto flex flex-col gap-4 relative lg:grid lg:grid-cols-2 lg:items-start lg:gap-6">
          {/* Top Ambient Crimson Glow */}
          <div
            className="absolute -top-6 left-1/2 -translate-x-1/2 w-[256px] h-[120px] rounded-full pointer-events-none blur-2xl"
            style={{ backgroundColor: "rgba(229, 9, 20, 0.16)" }}
          />

          {/* ─── 1. ROOM ACCESS CODE HERO CARD ─── */}
          <div
            className="rounded-2xl p-4 flex flex-col items-center border overflow-hidden relative mt-1 lg:col-start-1 lg:row-start-1"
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
              className="uppercase font-semibold mb-1"
              style={{
                fontFamily: typography.bodyMd.fontFamily,
                fontSize: 11,
                color: "rgba(255, 255, 255, 0.6)",
                letterSpacing: "2px",
              }}
            >
              ROOM ACCESS CODE
            </span>

            <span
              className="text-white mb-3"
              style={{
                fontFamily: typography.headlineLg.fontFamily,
                fontSize: 48,
                letterSpacing: "2px",
                lineHeight: "52px",
              }}
            >
              {roomCode}
            </span>

            {/* Full-width copy link action (no host controls) */}
            <button
              type="button"
              onClick={copyLink}
              className="w-full flex items-center justify-center gap-[6px] py-3 px-[10px] rounded-xl btn-press cursor-pointer"
              style={{
                backgroundColor: colors.primaryContainer,
                boxShadow: "0 4px 8px rgba(229, 9, 20, 0.3)",
              }}
            >
              <IonIcon name="copy-outline" size={18} color="#ffffff" />
              <span
                className="text-white font-semibold truncate"
                style={{
                  fontFamily: typography.bodyMd.fontFamily,
                  fontSize: 13,
                }}
              >
                Tap to Copy Link
              </span>
            </button>
          </div>

          {/* ─── 2. RULES PREVIEW (HOST-DEFINED) ─── */}
          <div
            className="flex items-center justify-between p-3 rounded-xl border relative lg:col-start-1 lg:row-start-2"
            style={{
              backgroundColor: colors.surfaceContainerLow,
              borderColor: colors.surfaceContainerHighest + "99",
            }}
          >
            <div className="flex items-center gap-[10px] flex-1">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                style={{ backgroundColor: "rgba(229, 9, 20, 0.15)" }}
              >
                <MaterialIcon
                  name="tune"
                  size={18}
                  color={colors.primaryContainer}
                />
              </div>
              <div className="flex flex-col">
                <span
                  className="text-white font-semibold"
                  style={{
                    fontFamily: typography.headlineSm.fontFamily,
                    fontSize: 12,
                    lineHeight: "16px",
                  }}
                >
                  {deckSize} Movies •{" "}
                  {gameMode === "first-match"
                    ? "Unanimous Sprint"
                    : "All Deck Marathon"}
                </span>
                <span
                  style={{
                    fontSize: 11,
                    color: "rgba(255, 255, 255, 0.5)",
                    lineHeight: "14px",
                  }}
                >
                  Set by the host
                </span>
              </div>
            </div>
          </div>

          {/* ─── 3. WATCH PARTY ATTENDEES (CINEMA ARMCHAIR SEATING) ─── */}
          <div
            className="rounded-2xl p-4 border overflow-hidden flex flex-col items-center relative lg:col-start-2 lg:row-start-1 lg:row-span-2"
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
                  className="w-7 h-7 rounded-lg border flex items-center justify-center"
                  style={{
                    backgroundColor: "rgba(229, 9, 20, 0.20)",
                    borderColor: "rgba(229, 9, 20, 0.30)",
                  }}
                >
                  <MaterialIcon
                    name="groups"
                    size={18}
                    color={colors.primaryContainer}
                  />
                </div>
                <span
                  className="text-white"
                  style={{
                    fontFamily: typography.headlineLg.fontFamily,
                    fontSize: 20,
                    letterSpacing: "1px",
                    lineHeight: "24px",
                  }}
                >
                  WATCH PARTY
                </span>
              </div>

              {/* Status pill 4 of 8 Ready */}
              <div
                className="flex items-center gap-[6px] px-[10px] py-1 rounded-full border"
                style={{
                  backgroundColor: colors.surfaceContainer,
                  borderColor: colors.surfaceContainerHighest,
                }}
              >
                <span
                  className="w-2 h-2 rounded-full animate-pulse-dot"
                  style={{ backgroundColor: colors.primaryContainer }}
                />
                <span
                  className="font-medium"
                  style={{
                    fontFamily: typography.bodyMd.fontFamily,
                    fontSize: 11,
                    color: "rgba(255, 255, 255, 0.8)",
                  }}
                >
                  4 of 8 Ready
                </span>
              </div>
            </div>

            {/* Horizontal Seating Row */}
            <div className="w-full overflow-x-auto hide-scrollbar">
              <div className="flex items-end justify-center gap-3 py-2 px-1 min-w-max mx-auto">
                {players.map((player, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col items-center w-[60px] shrink-0"
                  >
                    {/* Cinema Armchair Graphic */}
                    <div className="flex flex-col items-center relative">
                      {/* Armchair backrest */}
                      <div
                        className="w-[56px] h-[64px] rounded-t-[16px] border p-1 flex flex-col items-center relative"
                        style={{
                          background:
                            "linear-gradient(to bottom, #800a12, #50060c, #260306)",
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
                            style={{
                              backgroundColor: colors.surfaceContainerHighest,
                            }}
                          >
                            <span
                              className="text-white font-bold"
                              style={{
                                fontFamily: typography.bodyMd.fontFamily,
                                fontSize: 16,
                              }}
                            >
                              {player.initial}
                            </span>
                          </div>
                        </div>

                        {/* Left Armrest */}
                        <div
                          className="absolute bottom-1 -left-[3px] w-[6px] h-[20px] rounded-[3px] border"
                          style={{
                            backgroundColor: "#5a060d",
                            borderColor: "rgba(255, 255, 255, 0.1)",
                          }}
                        />

                        {/* Right Armrest */}
                        <div
                          className="absolute bottom-1 -right-[3px] w-[6px] h-[20px] rounded-[3px] border"
                          style={{
                            backgroundColor: "#5a060d",
                            borderColor: "rgba(255, 255, 255, 0.1)",
                          }}
                        />
                      </div>

                      {/* Bottom Cushion Base */}
                      <div
                        className="w-[48px] h-[10px] rounded-b-[6px]"
                        style={{ backgroundColor: "#400408" }}
                      />
                    </div>

                    {/* Player Label */}
                    <span
                      className="font-medium max-w-[58px] mt-[6px] text-center truncate"
                      style={{
                        fontFamily: typography.bodyMd.fontFamily,
                        fontSize: 12,
                        color: "rgba(255, 255, 255, 0.9)",
                      }}
                    >
                      {player.name}
                    </span>
                    <span
                      className="uppercase text-center"
                      style={{
                        fontSize: 10,
                        letterSpacing: "0.5px",
                        color: player.isHost
                          ? colors.primaryContainer
                          : "rgba(255, 255, 255, 0.7)",
                        fontWeight: player.isHost ? 700 : 500,
                        fontFamily: typography.bodyMd.fontFamily,
                      }}
                    >
                      {player.status}
                    </span>
                  </div>
                ))}

                {/* Open Invite Seat (Seat 5) */}
                <button
                  type="button"
                  onClick={copyLink}
                  className="flex flex-col items-center w-[60px] shrink-0 opacity-75 hover:opacity-100 active:opacity-100 transition-opacity cursor-pointer"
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
                        style={{
                          backgroundColor: colors.surfaceBright + "66",
                        }}
                      />
                      <div
                        className="absolute bottom-1 -right-[3px] w-[5px] h-4 rounded-[2.5px]"
                        style={{
                          backgroundColor: colors.surfaceBright + "66",
                        }}
                      />
                    </div>

                    {/* Open Base Cushion */}
                    <div
                      className="w-[48px] h-2 rounded-b-[6px]"
                      style={{ backgroundColor: colors.surfaceContainerHigh }}
                    />
                  </div>

                  <span
                    className="mt-[6px] font-medium"
                    style={{
                      fontFamily: typography.bodyMd.fontFamily,
                      fontSize: 11,
                      color: "rgba(255, 255, 255, 0.7)",
                    }}
                  >
                    Seat 5
                  </span>
                  <span
                    className="uppercase"
                    style={{
                      fontFamily: typography.bodyMd.fontFamily,
                      fontSize: 9,
                      color: "rgba(255, 255, 255, 0.4)",
                      letterSpacing: "0.8px",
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
              <span
                className="w-2 h-2 rounded-full animate-pulse-dot"
                style={{ backgroundColor: colors.primaryContainer }}
              />
              <span
                style={{
                  fontFamily: typography.bodyMd.fontFamily,
                  fontSize: 12,
                  color: "rgba(255, 255, 255, 0.7)",
                  letterSpacing: "0.3px",
                }}
              >
                Waiting for friends to tap the link...
              </span>
            </div>
          </div>

          {/* ─── 4. WAITING FOR HOST STATUS ─── */}
          <div className="flex flex-col gap-2 pt-1 items-center lg:col-span-2 lg:mx-auto lg:w-full lg:max-w-[480px]">
            <span
              className="text-center"
              style={{
                fontFamily: typography.bodyMd.fontFamily,
                fontSize: 14,
                color: "rgba(255, 255, 255, 0.6)",
                letterSpacing: "0.3px",
              }}
            >
              waiting for host to start...
            </span>

            {/* Helper reassurance */}
            <div className="flex items-center justify-center gap-[6px]">
              <IonIcon
                name="shield-checkmark-outline"
                size={14}
                color="rgba(255, 255, 255, 0.6)"
              />
              <span
                className="text-center"
                style={{
                  fontFamily: typography.bodyMd.fontFamily,
                  fontSize: 11,
                  color: "rgba(255, 255, 255, 0.6)",
                }}
              >
                No accounts required • The host starts when the group is ready
              </span>
            </div>
          </div>

          {/* ─── 5. TMDB COMPLIANCE FOOTER ─── */}
          <div className="flex items-center justify-center pt-2">
            <p
              className="uppercase"
              style={{
                fontFamily: typography.bodyMd.fontFamily,
                fontSize: 11,
                color: "rgba(255, 255, 255, 0.4)",
                letterSpacing: "0.8px",
              }}
            >
              POWERED BY{" "}
              <span
                className="font-bold"
                style={{
                  fontFamily: typography.bodyMd.fontFamily,
                  fontSize: 12,
                  color: "rgba(255, 255, 255, 0.7)",
                }}
              >
                TMDB
              </span>{" "}
              • Movie data &amp; high-res posters
            </p>
          </div>
        </div>
      </main>

      {/* ─── 6. LEAVE ROOM CONFIRMATION MODAL ─── */}
      {showExitModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-5 modal-backdrop"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.82)" }}
          onClick={() => setShowExitModal(false)}
        >
          <div
            className="w-full max-w-[360px] rounded-2xl p-6 border flex flex-col items-center gap-3 modal-card"
            style={{
              backgroundColor: colors.surfaceContainer,
              borderColor: colors.surfaceContainerHighest,
              boxShadow: "0 12px 24px rgba(0, 0, 0, 0.5)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2
              className="text-white uppercase"
              style={{
                fontFamily: typography.headlineLg.fontFamily,
                fontSize: 30,
                letterSpacing: "1.5px",
              }}
            >
              LEAVE ROOM?
            </h2>

            <p
              className="text-center"
              style={{
                fontFamily: typography.bodyMd.fontFamily,
                fontSize: 14,
                color: "rgba(255, 255, 255, 0.7)",
                lineHeight: "20px",
              }}
            >
              {/* If you leave now, you won't be able to participate in this watch party session unless re-invited. */}
            </p>

            <div className="flex gap-3 w-full mt-2">
              <button
                type="button"
                onClick={() => setShowExitModal(false)}
                className="flex-1 py-3 px-4 rounded-xl flex items-center justify-center btn-press cursor-pointer"
                style={{ backgroundColor: colors.surfaceContainerHigh }}
              >
                <span
                  className="font-semibold text-white"
                  style={{
                    fontFamily: typography.bodyMd.fontFamily,
                    fontSize: 12,
                  }}
                >
                  Cancel
                </span>
              </button>

              <button
                type="button"
                onClick={handleLeaveRoom}
                className="flex-1 py-3 px-4 rounded-xl flex items-center justify-center btn-press cursor-pointer"
                style={{ backgroundColor: colors.primaryContainer }}
              >
                <span
                  className="font-semibold text-white"
                  style={{
                    fontFamily: typography.bodyMd.fontFamily,
                    fontSize: 12,
                  }}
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

export default function GuestLobbyPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#121414]" />}>
      <GuestLobbyContent />
    </Suspense>
  );
}
