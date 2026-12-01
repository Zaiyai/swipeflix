"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { MaterialIcon } from "@/components/Icons";
import { useTheme } from "@/theme/ThemeProvider";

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

function ResultsContent() {
  const { colors, typography } = useTheme();
  const router = useRouter();
  const searchParams = useSearchParams();

  const roomCode = searchParams.get("code") || "FLIX-8429";
  const userNick = searchParams.get("nick") || "Alex";
  const limitParam = searchParams.get("limit");
  const modeParam = searchParams.get("mode");

  const bebas = typography.headlineLg.fontFamily;
  const spaceBold = typography.headlineMd.fontFamily;
  const spaceSemibold = typography.headlineSm.fontFamily;
  const inter = typography.bodyMd.fontFamily;

  const winnerConsensus = Math.round(
    (WINNER.votes / WINNER.totalVotes) * 100
  );

  const buildQueryString = () => {
    const qs = new URLSearchParams();
    qs.set("code", roomCode);
    qs.set("nick", userNick);
    if (limitParam) qs.set("limit", limitParam);
    if (modeParam) qs.set("mode", modeParam);
    return qs.toString();
  };

  const goToLobby = () => {
    router.push(`/lobby?${buildQueryString()}`);
  };

  const keepSwiping = () => {
    router.push(`/swiping?${buildQueryString()}`);
  };

  return (
    <div
      className="min-h-screen flex flex-col overflow-x-hidden"
      style={{ backgroundColor: colors.surface }}
    >
      {/* ─── TOP NAVIGATION BAR ─── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-md"
        style={{
          backgroundColor: "rgba(18,20,20,0.95)",
          borderBottomColor: "rgba(34,34,34,0.8)",
        }}
      >
        <div className="h-16 w-full max-w-[448px] lg:max-w-[1200px] mx-auto px-4 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={goToLobby}
            aria-label="Back to lobby"
            className="flex items-center gap-[6px] shrink-0 cursor-pointer bg-transparent border-0 p-0"
          >
            <MaterialIcon
              name="movie"
              size={26}
              color={colors.primaryContainer}
            />
            <span
              className="uppercase font-bold"
              style={{
                fontFamily: bebas,
                color: colors.primaryContainer,
                fontSize: 28,
                lineHeight: "32px",
                letterSpacing: "2px",
              }}
            >
              SWIPEFLIX
            </span>
          </button>

          <div className="flex items-center gap-2 shrink min-w-0">
            <div
              className="min-h-[38px] px-3 py-1 rounded-full flex items-center gap-[6px] border shrink min-w-0"
              style={{
                backgroundColor: "#191b22",
                borderColor: "#282a30",
              }}
            >
              <MaterialIcon
                name="tag"
                size={14}
                color={colors.primaryContainer}
              />
              <span
                className="truncate font-bold shrink"
                style={{
                  fontFamily: spaceSemibold,
                  color: "#e2e2eb",
                  fontSize: 12,
                  lineHeight: "16px",
                  letterSpacing: "0.4px",
                }}
              >
                {roomCode}
              </span>
            </div>

            <div
              className="min-h-[38px] px-[10px] rounded-full flex items-center gap-[6px] border shrink-0"
              style={{
                backgroundColor: "#191b22",
                borderColor: "#282a30",
              }}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse-dot shrink-0"
                style={{ backgroundColor: colors.primaryContainer }}
              />
              <span
                className="font-bold text-white"
                style={{
                  fontFamily: spaceSemibold,
                  fontSize: 12,
                  lineHeight: "16px",
                }}
              >
                {TOTAL_PLAYERS}/{TOTAL_PLAYERS}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* ─── MAIN CONTENT ─── */}
      <main className="flex-1 overflow-y-auto px-4 pt-[84px] pb-10">
        <div className="w-full max-w-[448px] lg:max-w-[960px] mx-auto flex flex-col gap-5 relative lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-8 lg:gap-y-5">
          {/* Subtle cinematic glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 w-[320px] h-[288px] rounded-[160px] blur-3xl"
            style={{ backgroundColor: "rgba(229,9,20,0.12)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[256px] -right-8 w-[256px] h-[256px] rounded-[128px] blur-3xl"
            style={{ backgroundColor: "rgba(229,9,20,0.10)" }}
          />

          {/* ─── 1. CELEBRATION HEADER ─── */}
          <section className="flex flex-col items-center gap-[6px] pt-1 relative z-[1] lg:col-span-2">
            <div
              className="flex items-center gap-[6px] px-[14px] py-1 rounded-full border"
              style={{
                backgroundColor: "rgba(229,9,20,0.15)",
                borderColor: "rgba(229,9,20,0.3)",
              }}
            >
              <MaterialIcon
                name="celebration"
                size={15}
                color={colors.primaryContainer}
              />
              <span
                className="uppercase font-bold"
                style={{
                  fontFamily: spaceSemibold,
                  fontSize: 11,
                  lineHeight: "14px",
                  color: "#e50914",
                  letterSpacing: "1.6px",
                }}
              >
                UNANIMOUS MATCH
              </span>
              <MaterialIcon
                name="auto_awesome"
                size={15}
                color={colors.primaryContainer}
              />
            </div>

            <h1
              className="mt-1 uppercase text-center text-white"
              style={{
                fontFamily: bebas,
                fontSize: 40,
                lineHeight: "44px",
                letterSpacing: "1.2px",
              }}
            >
              IT&apos;S A{" "}
              <span style={{ color: colors.primaryContainer }}>MATCH!</span>
            </h1>

            <p
              className="text-center"
              style={{
                fontFamily: inter,
                fontSize: 14,
                lineHeight: "20px",
                color: "#e5bdc0",
              }}
            >
              All{" "}
              <strong
                className="font-bold text-white"
                style={{ fontFamily: spaceBold }}
              >
                {TOTAL_PLAYERS}
              </strong>{" "}
              players swiped right on the champion
            </p>
          </section>

          {/* ─── 2. WINNER SPOTLIGHT CARD ─── */}
          <div
            className="rounded-[16px] p-[1px] relative z-[1] lg:col-start-1 lg:row-start-2"
            style={{
              background:
                "linear-gradient(to bottom, rgba(229,9,20,0.6), #282a30, #191b22)",
              boxShadow: "0 16px 28px rgba(0, 0, 0, 0.55)",
            }}
          >
            <div className="rounded-[15px] bg-[#191b22] overflow-hidden border border-[#282a30]">
              {/* Poster hero */}
              <div className="w-full h-[320px] bg-[#0c0e14] relative">
                <img
                  src={WINNER.poster}
                  alt={WINNER.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to bottom, rgba(25,27,34,0) 0%, rgba(25,27,34,0.3) 70%, #191b22 100%)",
                  }}
                />

                {/* Top badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-1 px-3 py-1 rounded-full"
                    style={{
                      backgroundColor: colors.primaryContainer,
                      boxShadow: "0 4px 8px rgba(229, 9, 20, 0.4)",
                    }}
                  >
                    <MaterialIcon
                      name="military_tech"
                      size={14}
                      color="#fff"
                    />
                    <span
                      className="uppercase font-bold text-white"
                      style={{
                        fontFamily: spaceBold,
                        fontSize: 12,
                        lineHeight: "16px",
                        letterSpacing: "0.8px",
                      }}
                    >
                      #1 WINNER
                    </span>
                  </div>

                  <div
                    className="flex items-center gap-1 px-[10px] py-1 rounded-full border"
                    style={{
                      backgroundColor: "rgba(17,19,25,0.8)",
                      borderColor: "rgba(255,255,255,0.1)",
                    }}
                  >
                    <MaterialIcon name="star" size={14} color="#fbbf24" />
                    <span
                      className="font-bold text-white"
                      style={{
                        fontFamily: spaceBold,
                        fontSize: 12,
                        lineHeight: "16px",
                      }}
                    >
                      {WINNER.rating}
                    </span>
                    <span
                      style={{
                        fontFamily: inter,
                        fontSize: 10,
                        lineHeight: "14px",
                        color: "#ac888b",
                      }}
                    >
                      /10
                    </span>
                  </div>
                </div>

                {/* Votes footer overlay */}
                <div className="absolute bottom-3 left-3 right-3">
                  <div
                    className="w-full py-2 px-3 rounded-[12px] border flex items-center justify-between gap-2"
                    style={{
                      backgroundColor: "rgba(17,19,25,0.9)",
                      borderColor: "#282a30",
                    }}
                  >
                    <div className="flex items-center gap-[2px]">
                      {Array.from({ length: TOTAL_PLAYERS }).map((_, idx) => (
                        <MaterialIcon
                          key={idx}
                          name="favorite"
                          size={17}
                          color={colors.primaryContainer}
                        />
                      ))}
                    </div>
                    <span
                      className="uppercase"
                      style={{
                        fontFamily: bebas,
                        color: colors.primaryContainer,
                        fontSize: 16,
                        lineHeight: "20px",
                        letterSpacing: "1px",
                      }}
                    >
                      {WINNER.votes} / {WINNER.totalVotes} VOTES (
                      {winnerConsensus}%)
                    </span>
                  </div>
                </div>
              </div>

              {/* Winner metadata */}
              <div className="p-4 flex flex-col gap-2">
                <div className="flex items-baseline justify-between gap-2">
                  <h2
                    className="truncate uppercase text-white"
                    style={{
                      fontFamily: bebas,
                      fontSize: 24,
                      lineHeight: "28px",
                      letterSpacing: "0.8px",
                    }}
                  >
                    {WINNER.title}
                  </h2>
                  <span
                    className="font-medium shrink-0"
                    style={{
                      fontFamily: spaceSemibold,
                      fontSize: 12,
                      lineHeight: "16px",
                      color: "#ac888b",
                    }}
                  >
                    {WINNER.year}
                  </span>
                </div>

                <div className="flex items-center gap-2 min-w-0">
                  <div className="px-[6px] py-[2px] rounded-[4px] bg-[#282a30] border border-[#33343b] shrink-0">
                    <span
                      className="font-semibold text-white"
                      style={{
                        fontFamily: spaceSemibold,
                        fontSize: 11,
                        lineHeight: "14px",
                      }}
                    >
                      {WINNER.cert}
                    </span>
                  </div>
                  <span
                    className="shrink-0"
                    style={{
                      fontFamily: inter,
                      fontSize: 12,
                      lineHeight: "16px",
                      color: "#ac888b",
                    }}
                  >
                    {WINNER.runtime}
                  </span>
                  <span
                    className="shrink-0"
                    style={{
                      fontFamily: inter,
                      fontSize: 12,
                      lineHeight: "16px",
                      color: "#ac888b",
                    }}
                  >
                    •
                  </span>
                  <span
                    className="truncate"
                    style={{
                      fontFamily: inter,
                      fontSize: 12,
                      lineHeight: "16px",
                      color: "#ac888b",
                    }}
                  >
                    {WINNER.genres}
                  </span>
                </div>

                <div className="mt-2 flex flex-col gap-[6px]">
                  <div className="w-full h-2 rounded-full bg-[#111319] border border-[#282a30] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#e50914]"
                      style={{
                        width: `${winnerConsensus}%`,
                        boxShadow: "0 0 10px rgba(229, 9, 20, 0.6)",
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="uppercase font-semibold"
                      style={{
                        fontFamily: spaceSemibold,
                        fontSize: 11,
                        lineHeight: "14px",
                        color: "#ac888b",
                        letterSpacing: "1px",
                      }}
                    >
                      GROUP CONSENSUS
                    </span>
                    <span
                      className="font-bold"
                      style={{
                        fontFamily: spaceBold,
                        fontSize: 12,
                        lineHeight: "16px",
                        color: "#e50914",
                      }}
                    >
                      {WINNER.votes} of {WINNER.totalVotes} Swiped Right
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ─── 3. ACTIONS ─── */}
          <div className="flex flex-row gap-3 relative z-[1] lg:col-start-1 lg:row-start-3">
            <button
              type="button"
              onClick={goToLobby}
              className="btn-press flex-1 min-h-[48px] py-3 px-4 rounded-[12px] border flex items-center justify-center gap-[6px] cursor-pointer transition-transform"
              style={{
                backgroundColor: colors.surfaceContainer,
                borderColor: "#282a30",
              }}
            >
              <MaterialIcon name="replay" size={18} color="#ffffff" />
              <span
                className="uppercase text-white"
                style={{
                  fontFamily: bebas,
                  fontSize: 18,
                  lineHeight: "22px",
                  letterSpacing: "1px",
                }}
              >
                New Session
              </span>
            </button>

            <button
              type="button"
              onClick={keepSwiping}
              className="btn-press flex-1 min-h-[48px] py-3 px-4 rounded-[12px] border-0 flex items-center justify-center gap-[6px] cursor-pointer transition-transform"
              style={{
                backgroundColor: colors.primaryContainer,
                boxShadow: "0 6px 12px rgba(229, 9, 20, 0.35)",
              }}
            >
              <MaterialIcon name="view_carousel" size={18} color="#ffffff" />
              <span
                className="uppercase text-white"
                style={{
                  fontFamily: bebas,
                  fontSize: 18,
                  lineHeight: "22px",
                  letterSpacing: "1px",
                }}
              >
                Keep Swiping
              </span>
            </button>
          </div>

          {/* ─── 4. RUNNER-UP LEADERBOARD ─── */}
          <section className="flex flex-col gap-3 mt-1 relative z-[1] lg:col-start-2 lg:row-start-2 lg:row-span-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <MaterialIcon
                  name="leaderboard"
                  size={20}
                  color={colors.primaryContainer}
                />
                <h3
                  className="font-bold text-white"
                  style={{
                    fontFamily: spaceBold,
                    fontSize: 18,
                    lineHeight: "24px",
                    letterSpacing: "-0.2px",
                  }}
                >
                  Runner-Up Movies
                </h3>
              </div>
              <span
                className="uppercase font-semibold shrink-0"
                style={{
                  fontFamily: spaceSemibold,
                  fontSize: 11,
                  lineHeight: "14px",
                  color: "#ac888b",
                  letterSpacing: "1px",
                }}
              >
                RANKED BY VOTES
              </span>
            </div>

            <div className="flex flex-col gap-[10px]">
              {RUNNER_UPS.map((movie) => {
                const isContender = movie.votes >= 3;
                const percent = Math.round(
                  (movie.votes / movie.totalVotes) * 100
                );

                return (
                  <div
                    key={movie.rank}
                    className="w-full rounded-[12px] bg-[#191b22] border border-[#282a30] p-3 flex flex-col gap-2"
                    style={{
                      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.35)",
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-[8px] bg-[#282a30] border border-[#33343b] flex items-center justify-center shrink-0">
                        <span
                          className="font-bold"
                          style={{
                            fontFamily: spaceSemibold,
                            fontSize: 12,
                            lineHeight: "16px",
                            color: isContender
                              ? "#ffffff"
                              : "rgba(172,136,139,1)",
                          }}
                        >
                          #{movie.rank}
                        </span>
                      </div>

                      <div className="w-12 h-16 rounded-[6px] overflow-hidden bg-[#0c0e14] border border-[#282a30] shrink-0 relative">
                        <img
                          src={movie.poster}
                          alt={movie.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col gap-[2px]">
                        <div className="flex items-center justify-between gap-1">
                          <span
                            className="truncate uppercase text-white"
                            style={{
                              fontFamily: bebas,
                              fontSize: 16,
                              lineHeight: "20px",
                              letterSpacing: "0.5px",
                            }}
                          >
                            {movie.title}
                          </span>
                          <div
                            className="px-2 py-[2px] rounded-full border shrink-0"
                            style={
                              isContender
                                ? {
                                    backgroundColor: "rgba(229,9,20,0.15)",
                                    borderColor: "rgba(229,9,20,0.3)",
                                  }
                                : {
                                    backgroundColor: "#282a30",
                                    borderColor: "#33343b",
                                  }
                            }
                          >
                            <span
                              className="font-bold"
                              style={{
                                fontFamily: spaceSemibold,
                                fontSize: 11,
                                lineHeight: "14px",
                                color: isContender
                                  ? colors.primaryContainer
                                  : "rgba(172,136,139,1)",
                              }}
                            >
                              {movie.votes}/{movie.totalVotes} Votes
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-[6px] min-w-0">
                          <span
                            className="shrink-0"
                            style={{
                              fontFamily: inter,
                              fontSize: 12,
                              lineHeight: "16px",
                              color: "#ac888b",
                            }}
                          >
                            {movie.year}
                          </span>
                          <span
                            className="shrink-0"
                            style={{
                              fontFamily: inter,
                              fontSize: 12,
                              lineHeight: "16px",
                              color: "#ac888b",
                            }}
                          >
                            •
                          </span>
                          <span
                            className="truncate"
                            style={{
                              fontFamily: inter,
                              fontSize: 12,
                              lineHeight: "16px",
                              color: "#ac888b",
                            }}
                          >
                            {movie.detail}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="w-full pl-10 pr-[2px] flex items-center gap-2">
                      <div className="flex-1 h-[6px] rounded-full bg-[#111319] border border-[#282a30] overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${percent}%`,
                            backgroundColor: isContender
                              ? colors.primaryContainer
                              : "rgba(229,9,20,0.8)",
                          }}
                        />
                      </div>
                      <span
                        className="font-bold shrink-0"
                        style={{
                          fontFamily: spaceBold,
                          fontSize: 11,
                          lineHeight: "14px",
                          color: "#ac888b",
                        }}
                      >
                        {percent}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ─── 5. TMDB ATTRIBUTION FOOTER ─── */}
          <footer className="flex flex-col items-center justify-center gap-2 pt-6 border-t border-[#222222] relative z-[1] lg:col-span-2">
            <div className="flex items-center justify-center gap-2">
              <MaterialIcon
                name="verified"
                size={18}
                color={colors.primaryContainer}
              />
              <span
                className="uppercase font-bold"
                style={{
                  fontFamily: spaceBold,
                  fontSize: 11,
                  lineHeight: "14px",
                  color: "#e50914",
                  letterSpacing: "1.6px",
                }}
              >
                UNANIMOUS CONSENSUS
              </span>
              <MaterialIcon
                name="verified"
                size={18}
                color={colors.primaryContainer}
              />
            </div>
            <p
              className="max-w-[320px] text-center"
              style={{
                fontFamily: inter,
                fontSize: 11,
                lineHeight: "17px",
                color: "#ac888b",
              }}
            >
              This product uses the TMDB API but is not endorsed or certified by
              TMDB.
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#121414]" />}>
      <ResultsContent />
    </Suspense>
  );
}
