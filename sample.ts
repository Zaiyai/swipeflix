<!DOCTYPE html>
<html class="dark" lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
  <title>Swipeflix - Group Movie Matcher</title>
  
  <!-- Critical Material Symbols CDN link as specified -->
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet">
  
  <!-- Typography Fonts -->
  <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
  
  <style>
    @layer base {
      html, body {
        width: 100%;
        min-height: 100%;
        margin: 0;
        padding: 0;
        background-color: #111319;
        color: #e2e2eb;
        font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
      }
      .pb-safe { padding-bottom: env(safe-area-inset-bottom, 0px); }
      .pt-safe { padding-top: env(safe-area-inset-top, 0px); }
    }
    ::-webkit-scrollbar { display: none; }
    .font-bebas { font-family: 'Bebas Neue', cursive, sans-serif; }
    .font-space { font-family: 'Space Grotesk', sans-serif; }
    .font-inter { font-family: 'Inter', sans-serif; }
  </style>

  <!-- Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      darkMode: "class",
      theme: {
        extend: {
          colors: {
            "primary": "#ff3366",
            "netflix-red": "#e50914",
            "background": "#111319",
            "surface": "#111319",
            "surface-container-lowest": "#0c0e14",
            "surface-container-low": "#191b22",
            "surface-container": "#1e1f26",
            "surface-container-high": "#282a30",
            "surface-container-highest": "#33343b",
            "on-surface": "#e2e2eb",
            "on-surface-variant": "#e5bdc0",
            "outline": "#ac888b",
            "outline-variant": "#5c3f42"
          },
          borderRadius: {
            DEFAULT: "0.375rem",
            md: "0.375rem",
            lg: "0.5rem",
            xl: "0.75rem",
            '2xl': "1rem",
            '3xl': "1.5rem"
          },
          fontFamily: {
            sans: ['Space Grotesk', 'sans-serif'],
            display: ['Bebas Neue', 'sans-serif'],
            body: ['Inter', 'sans-serif']
          }
        }
      }
    };
  </script>

  <!-- Required React / Router / Babel CDNs -->
  <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <script src="https://unpkg.com/history@5/umd/history.development.js"></script>
  <script src="https://unpkg.com/react-router@6.3.0/umd/react-router.development.js"></script>
  <script src="https://unpkg.com/react-router-dom@6.3.0/umd/react-router-dom.development.js"></script>
  <script src="https://unpkg.com/babel-standalone@6/babel.min.js"></script>
<style>
    body {
      min-height: max(884px, 100dvh);
    }
  </style>
  </head>
<body class="bg-[#111319] text-[#e2e2eb] min-h-screen">
  <div id="root"></div>

  <script type="text/babel">
    const { useState, useEffect } = React;
    const { createRoot } = ReactDOM;
    const { MemoryRouter, Routes, Route, Link, useNavigate, useLocation } = ReactRouterDOM;

    // --- Mock Data ---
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
        synopsis: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the known universe, he endeavors to prevent a terrible future only he can foresee.",
        cast: [
          { name: "Timothée Chalamet", init: "TC" },
          { name: "Zendaya", init: "ZD" },
          { name: "Rebecca Ferguson", init: "RF" },
          { name: "Javier Bardem", init: "JB" }
        ],
        poster: "https://lh3.googleusercontent.com/aida-public/AB6AXuAyMCiKZaCXhc2wya3QX5QEeA-VTY65jZGNb_pXnVidj4CrE3Sx0yZXpDnJSx-wmxNerniLchy0C4zf-FD8_k8xNNgzvGXob5PYHZZnZyczDS2jh2Ppb_3pyVEBWDGHgveOUFg8i4dW7vMPE711czbBS4r5e-H_oKlUFY_Fe5hkpK1hVCOX7zvmQetPr38tPY_cFS91EP5fafLtyTNe1IrbPoSQPAdRMSs0HcYVP-E",
        bgImg: "https://lh3.googleusercontent.com/aida-public/AB6AXuDN5NAAhuKeohyBJmjUsreN7oowBNGm_In_ftzNl8Rq16CUqvQjxWN7wHSfepX9YfD3Bu947Y3JWYjWf7mZoPw7Kepba0yfG3EFBtt-8F1wZdOGhp5tdh8g3eNgyquk3ieD-V6IRbOnVqIglT1yGsXsmWLkp0ScTtKAsJqI_nXeKG3PlaJbXJ544WR8orX8402YB9Q6SkWcVl8F2h-HYa6Nt1UVAF6rvQ1ymJrRFXc"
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
        synopsis: "Tashi, a tennis player turned coach, has transformed her husband into a grand slam champion. To jolt him out of a losing streak, she enters him into a challenger event where he faces her former flame.",
        cast: [
          { name: "Zendaya", init: "ZD" },
          { name: "Josh O'Connor", init: "JO" },
          { name: "Mike Faist", init: "MF" }
        ],
        poster: "https://lh3.googleusercontent.com/aida-public/AB6AXuCsXmxLAon0EJaWUIi1kco22iZDuZiePNrCqyTx3IZETpwbRstLR8ojne6GLmkfG43t3GwWkjze7JFShq-6jidYsb-aJcmMMqazmKgQV_Z4rsV2cSKB436dLBkWAGfJ09k07XCMjvAcAp6yulXtyHecz4GtxIUW6cJxuPHax6s6b12mk_P4b7jIDtZBrXqUwMWqcuz9CZF0_z8LTwzSYeM5kksQ6SQO9HN4wxgM6R8",
        bgImg: "https://lh3.googleusercontent.com/aida-public/AB6AXuCsXmxLAon0EJaWUIi1kco22iZDuZiePNrCqyTx3IZETpwbRstLR8ojne6GLmkfG43t3GwWkjze7JFShq-6jidYsb-aJcmMMqazmKgQV_Z4rsV2cSKB436dLBkWAGfJ09k07XCMjvAcAp6yulXtyHecz4GtxIUW6cJxuPHax6s6b12mk_P4b7jIDtZBrXqUwMWqcuz9CZF0_z8LTwzSYeM5kksQ6SQO9HN4wxgM6R8"
      }
    ];

    // --- App Level Shared State Context or Props ---
    const initialAppState = {
      roomCode: "FLIX-8429",
      nickname: "Alex",
      deckSize: 20,
      mode: "first-match", // "first-match" or "all-deck"
      players: [
        { name: "Alex", initial: "A", isHost: true, status: "Host" },
        { name: "Jordan", initial: "J", isHost: false, status: "Ready" },
        { name: "Sam", initial: "S", isHost: false, status: "Ready" },
        { name: "Maya", initial: "M", isHost: false, status: "Ready" }
      ],
      currentMovieIdx: 0
    };

    // --- Universal App Header Component ---
    function Header({ roomCode, userInitial = "A", onLeave, showBack = false, onBack }) {
      const [copied, setCopied] = useState(false);

      const copyRoom = () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      };

      return (
        <header className="fixed top-0 inset-x-0 z-50 bg-[#111319]/90 backdrop-blur-xl border-b border-surface-container-highest/40 pt-safe">
          <div className="h-16 px-4 flex items-center justify-between gap-2 max-w-md mx-auto w-full">
            <div className="flex items-center gap-2 shrink-0">
              {showBack && (
                <button 
                  onClick={onBack} 
                  type="button" 
                  aria-label="Back" 
                  className="w-10 h-10 rounded-full bg-[#1e1f26] hover:bg-[#282a30] text-white flex items-center justify-center transition-colors border border-surface-container-highest mr-1"
                >
                  <span className="material-symbols-outlined text-[20px]">arrow_back</span>
                </button>
              )}
              <Link to="/lobby" className="flex items-center gap-1.5 focus:outline-none">
                <span className="font-bebas text-3xl tracking-wider text-[#e50914] uppercase leading-none select-none flex items-center gap-1">
                  SWIPEFLIX
                </span>
              </Link>
            </div>

            <div className="flex items-center gap-2">
              <button 
                onClick={copyRoom} 
                className="min-h-[38px] px-3 py-1 rounded-full bg-surface-container hover:bg-surface-container-high transition-colors flex items-center gap-1.5 border border-surface-container-highest cursor-pointer active:scale-95" 
                type="button"
                title="Copy Room ID"
              >
                <span className="material-symbols-outlined text-[15px] text-[#e50914]">tag</span>
                <span className="text-[12px] text-white tracking-wider uppercase font-semibold font-inter">
                  {roomCode}
                </span>
                <span className="material-symbols-outlined text-[15px] text-white/60">
                  {copied ? 'check' : 'content_copy'}
                </span>
              </button>

              <div className="flex items-center gap-1.5 min-h-[38px] px-3 rounded-full bg-surface-container-low border border-surface-container-highest">
                <div className="w-2 h-2 rounded-full bg-[#e50914] animate-pulse"></div>
                <span className="text-[12px] text-white font-semibold font-inter">4/4</span>
              </div>

              {onLeave ? (
                <button 
                  onClick={onLeave} 
                  aria-label="Leave Room" 
                  className="w-9 h-9 rounded-full bg-surface-container hover:bg-surface-container-high active:scale-95 transition-all flex items-center justify-center text-white/70 hover:text-white shrink-0 border border-surface-container-highest" 
                  title="Leave Room" 
                  type="button"
                >
                  <span className="material-symbols-outlined text-[18px]">logout</span>
                </button>
              ) : (
                <div className="w-8 h-8 rounded-full bg-[#e50914] text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-md font-bebas">
                  {userInitial}
                </div>
              )}
            </div>
          </div>
        </header>
      );
    }

    // --- Screen 5: Join Session Page ---
    function JoinScreen({ appState, setAppState }) {
      const navigate = useNavigate();
      const [code, setCode] = useState(appState.roomCode || "");
      const [nick, setNick] = useState(appState.nickname || "");

      const handleJoin = (targetCode = code) => {
        const cleanCode = (targetCode || "").trim().toUpperCase();
        if (!cleanCode) return;
        setAppState(prev => ({
          ...prev,
          roomCode: cleanCode,
          nickname: nick.trim() || "Guest Explorer"
        }));
        navigate("/lobby");
      };

      const handlePaste = async () => {
        try {
          if (navigator.clipboard && navigator.clipboard.readText) {
            const text = await navigator.clipboard.readText();
            if (text) {
              setCode(text.trim().toUpperCase().substring(0, 9));
              return;
            }
          }
        } catch (e) {}
        setCode("FLIX-8429");
      };

      const initialChar = (nick.trim().charAt(0) || "?").toUpperCase();

      return (
        <div className="min-h-screen bg-[#121414] text-[#e3e2e2] flex flex-col font-inter">
          <header className="fixed top-0 inset-x-0 z-50 bg-surface/80 backdrop-blur-xl pt-safe shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
            <div className="h-16 px-4 flex items-center justify-between gap-2 max-w-md mx-auto w-full">
              <div className="flex items-center shrink-0">
                <span className="font-bebas text-3xl tracking-wider text-[#e50914] font-bold uppercase leading-none select-none">
                  SWIPEFLIX
                </span>
              </div>
              <button 
                onClick={() => alert("Swipeflix is a movie matching game. Share a code, swipe together with friends, and find what to watch!")} 
                aria-label="Help & Info" 
                className="w-10 h-10 rounded-full bg-surface-container-high/60 hover:bg-surface-container-highest active:scale-95 transition-all flex items-center justify-center text-on-surface-variant hover:text-white"
                type="button"
              >
                <span className="material-symbols-outlined text-[20px]">help_outline</span>
              </button>
            </div>
          </header>

          <main className="flex-1 flex flex-col justify-between px-4 pt-20 pb-6 max-w-md mx-auto w-full">
            <div className="flex flex-col gap-4">
              <div className="text-center mt-2">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-surface-container-high text-[#e50914] text-xs font-bold uppercase tracking-wider mb-2 font-space">
                  MATCH & WATCH
                </span>
                <h1 className="font-bebas text-4xl uppercase tracking-wide text-white leading-none m-0">
                  JOIN SESSION
                </h1>
                <p className="text-white/60 text-xs mt-1 max-w-xs mx-auto leading-snug">
                  Enter your party room code to start swiping movies together.
                </p>
              </div>

              <div className="flex flex-col items-center justify-center -my-1">
                <div className="relative flex items-center justify-center w-14 h-14 rounded-full bg-surface-container-high border-2 border-[#e50914]/50 shadow-inner">
                  <span className="text-2xl text-[#e50914] font-bold font-space">{initialChar}</span>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#e50914] text-white flex items-center justify-center shadow-sm">
                    <span className="material-symbols-outlined text-[12px]">face</span>
                  </div>
                </div>
                <span className="text-white/70 text-xs font-space mt-1 tracking-wide font-medium">
                  {nick.trim() || "Guest Explorer"}
                </span>
              </div>

              <div className="bg-surface-container-low rounded-xl p-4 border border-outline-variant/30 flex flex-col gap-3.5 shadow-sm">
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-xs uppercase tracking-wider text-white/70 font-bold font-space">Room Code</label>
                    <button 
                      onClick={handlePaste} 
                      type="button" 
                      className="text-[#e50914] text-xs font-bold hover:underline flex items-center gap-1 active:scale-95 transition-transform"
                    >
                      <span className="material-symbols-outlined text-[14px]">content_paste</span>Paste Code
                    </button>
                  </div>
                  <div className="relative">
                    <input 
                      type="text" 
                      maxLength="9" 
                      placeholder="FLIX-8429" 
                      value={code} 
                      onChange={(e) => setCode(e.target.value.toUpperCase())}
                      className="w-full bg-surface-container-highest border border-outline-variant/50 focus:border-[#e50914] focus:outline-none rounded-xl px-3.5 py-2.5 text-center font-space text-lg font-bold tracking-widest uppercase text-white placeholder:text-white/30 transition-colors shadow-inner"
                    />
                    <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none text-[20px]">tag</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-xs uppercase tracking-wider text-white/70 font-bold font-space">Your Nickname</label>
                    <span className="text-xs text-white/50">{nick.length}/12</span>
                  </div>
                  <div className="relative">
                    <input 
                      type="text" 
                      maxLength="12" 
                      placeholder="e.g. CinemaLover" 
                      value={nick} 
                      onChange={(e) => setNick(e.target.value)}
                      className="w-full bg-surface-container-highest border border-outline-variant/50 focus:border-[#e50914] focus:outline-none rounded-xl px-3.5 py-2.5 font-space text-sm text-white placeholder:text-white/40 transition-colors shadow-inner"
                    />
                    <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none text-[20px]">badge</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-2 rounded-xl bg-surface-container border border-outline-variant/20">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px] text-[#e50914]">history</span>
                    <div className="text-left">
                      <p className="text-xs leading-tight text-white font-semibold">Recent Room</p>
                      <p className="text-[11px] text-white/60 leading-tight">FLIX-8429 • Movie Night</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleJoin("FLIX-8429")} 
                    type="button" 
                    className="px-2.5 py-1 rounded-lg bg-surface-container-highest hover:bg-surface-bright text-xs text-[#e50914] font-space font-bold transition-colors"
                  >
                    Rejoin
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2 mt-6 pb-safe">
              <button 
                onClick={() => handleJoin()} 
                type="button" 
                className="w-full bg-[#e50914] hover:bg-[#b80710] active:scale-[0.98] text-white font-bebas text-2xl uppercase tracking-wider py-3 px-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#e50914]/20 transition-all cursor-pointer"
              >
                <span className="material-symbols-outlined text-[22px]">login</span>
                Enter Lobby
              </button>

              <div className="flex items-center gap-2 my-1">
                <div className="flex-1 h-[1px] bg-white/10"></div>
                <span className="text-[11px] uppercase tracking-wider text-white/50 font-space font-semibold">or host a party</span>
                <div className="flex-1 h-[1px] bg-white/10"></div>
              </div>

              <button 
                onClick={() => {
                  setAppState(prev => ({ ...prev, roomCode: "FLIX-" + Math.floor(1000 + Math.random() * 9000) }));
                  navigate("/lobby");
                }} 
                type="button" 
                className="w-full bg-surface-container-high hover:bg-surface-container-highest active:scale-[0.98] border border-white/10 hover:border-[#e50914]/60 text-white font-bebas text-xl uppercase tracking-wider py-2.5 px-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                <span className="material-symbols-outlined text-[20px] text-[#e50914]">add_circle</span>
                Create a Room
              </button>

              <p className="text-center text-[11px] text-white/50 mt-1">
                Need to join instead? Ask your party host for their 4-digit or 8-character code.
              </p>
            </div>
          </main>
        </div>
      );
    }

    // --- Screen 1: Lobby Screen ---
    function LobbyScreen({ appState, setAppState }) {
      const navigate = useNavigate();
      const [copied, setCopied] = useState(false);
      const [showExitModal, setShowExitModal] = useState(false);

      const copyLink = () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      };

      return (
        <div className="bg-surface text-on-surface font-inter min-h-screen flex flex-col">
          <Header 
            roomCode={appState.roomCode} 
            userInitial={appState.nickname ? appState.nickname[0].toUpperCase() : "A"} 
            onLeave={() => setShowExitModal(true)} 
          />

          <main className="flex flex-col relative w-full flex-1 pt-16 bg-surface">
            <div className="flex flex-col w-full pb-8 px-4 space-y-4 max-w-md mx-auto relative select-none">
              {/* Top Glow Aura */}
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-64 h-32 bg-[#e50914]/20 blur-[64px] pointer-events-none rounded-full"></div>

              {/* Room Code Card */}
              <section className="relative bg-surface-container-low rounded-xl p-4 shadow-xl overflow-hidden flex flex-col items-center text-center border border-surface-container-highest/60 mt-3">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#e50914] to-transparent opacity-80"></div>
                <span className="text-[11px] text-white/60 tracking-widest uppercase mb-1 font-semibold font-inter">
                  Room Access Code
                </span>
                <h2 className="text-[36px] leading-tight font-normal text-white tracking-wider mb-3 font-bebas">
                  {appState.roomCode}
                </h2>
                <div className="w-full grid grid-cols-2 gap-2.5">
                  <button 
                    onClick={copyLink} 
                    className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-[#e50914] hover:bg-[#b00710] text-white active:scale-[0.98] transition-all cursor-pointer shadow-md text-[13px] font-semibold font-inter" 
                    type="button"
                  >
                    <span className="material-symbols-outlined text-white text-[18px]">
                      {copied ? 'done' : 'content_copy'}
                    </span>
                    <span className="truncate">{copied ? 'Link Copied!' : 'Tap to Copy Link'}</span>
                  </button>

                  <button 
                    onClick={() => navigate("/rules")} 
                    className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-surface-container hover:bg-surface-container-high active:scale-[0.98] transition-all border border-surface-container-highest cursor-pointer text-[13px] font-semibold text-white font-inter" 
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[#e50914] text-[18px]">tune</span>
                    <span className="truncate">Host Controls</span>
                  </button>
                </div>
              </section>

              {/* Rules Preview Pill */}
              <div 
                onClick={() => navigate("/rules")} 
                className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low border border-surface-container-highest/60 cursor-pointer hover:border-[#e50914]/40 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#e50914]/15 flex items-center justify-center text-[#e50914]">
                    <span className="material-symbols-outlined text-[18px]">tune</span>
                  </div>
                  <div>
                    <p className="text-xs text-white font-semibold font-space">
                      {appState.deckSize} Movies • {appState.mode === "first-match" ? "Unanimous Sprint" : "All Deck Marathon"}
                    </p>
                    <p className="text-[11px] text-white/50">Tap to edit deck & win conditions</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-white/40 text-[18px]">chevron_right</span>
              </div>

              {/* Watch Party Attendees Grid */}
              <section className="bg-surface-container-low rounded-xl p-4 shadow-xl relative overflow-hidden flex flex-col items-center border border-surface-container-highest/60">
                <div className="flex items-center justify-between w-full mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-[#e50914]/20 border border-[#e50914]/30 flex items-center justify-center">
                      <span className="material-symbols-outlined text-[#e50914] text-[18px]">groups</span>
                    </div>
                    <h3 className="text-[20px] text-white tracking-wide uppercase font-bebas">Watch Party</h3>
                  </div>
                  <div className="flex items-center gap-1.5 bg-surface-container px-3 py-1 rounded-full border border-surface-container-highest shadow-inner">
                    <span className="w-2 h-2 rounded-full bg-[#e50914] animate-pulse"></span>
                    <span className="text-[11px] text-white/80 font-medium font-inter">4 of 8 Ready</span>
                  </div>
                </div>

                <div className="w-full flex flex-col items-center gap-4 py-1 relative">
                  <div className="w-full overflow-x-auto py-2 px-1 scroll-smooth flex items-end gap-3 snap-x justify-start">
                    {appState.players.map((player, idx) => (
                      <div key={idx} className="flex flex-col items-center group relative shrink-0 snap-center">
                        <div className="relative flex flex-col items-center">
                          <div className="w-14 h-16 rounded-t-2xl bg-gradient-to-b from-[#800a12] via-[#50060c] to-[#260306] border border-[#e50914]/40 p-1 flex flex-col items-center shadow-lg relative">
                            <div className="w-8 h-2 rounded-full bg-[#e50914]/40 mb-1 opacity-70"></div>
                            <div className={`relative w-10 h-10 rounded-full ${player.isHost ? 'ring-2 ring-[#e50914]' : 'ring-2 ring-surface-container-highest'} shadow-md`}>
                              <div className="w-full h-full rounded-full bg-surface-container-highest flex items-center justify-center text-[16px] font-bold text-white font-inter">
                                {player.initial}
                              </div>
                            </div>
                            <div className="absolute -left-1 bottom-1 w-1.5 h-5 rounded-full bg-[#5a060d] border border-white/10"></div>
                            <div className="absolute -right-1 bottom-1 w-1.5 h-5 rounded-full bg-[#5a060d] border border-white/10"></div>
                          </div>
                          <div className="w-12 h-2.5 bg-[#400408] rounded-b-md shadow-md"></div>
                        </div>
                        <span className="text-[12px] font-medium text-white/90 truncate max-w-[58px] mt-1.5 font-inter">
                          {player.name}
                        </span>
                        <span className={`text-[10px] ${player.isHost ? 'text-[#e50914] font-semibold' : 'text-white/70'} uppercase tracking-wider font-inter`}>
                          {player.status}
                        </span>
                      </div>
                    ))}

                    {/* Open Invite Seat */}
                    <div 
                      onClick={copyLink} 
                      className="flex flex-col items-center text-center opacity-70 hover:opacity-100 transition-opacity cursor-pointer shrink-0 snap-center"
                    >
                      <div className="relative flex flex-col items-center">
                        <div className="w-14 h-16 rounded-t-2xl bg-surface-container border border-dashed border-outline/30 p-1 flex flex-col items-center justify-center shadow-inner relative">
                          <div className="w-8 h-1.5 rounded-full bg-surface-bright mb-1.5 opacity-40"></div>
                          <div className="w-9 h-9 rounded-full bg-surface-container-high/60 border border-dashed border-outline-variant flex items-center justify-center text-white/50">
                            <span className="material-symbols-outlined text-[18px] animate-pulse">add</span>
                          </div>
                          <div className="absolute -left-1 bottom-1 w-1 h-4 rounded-full bg-surface-bright/40"></div>
                          <div className="absolute -right-1 bottom-1 w-1 h-4 rounded-full bg-surface-bright/40"></div>
                        </div>
                        <div className="w-12 h-2 bg-surface-container-high rounded-b-md"></div>
                      </div>
                      <span className="text-[11px] text-white/70 mt-1.5 font-medium font-inter">Seat 5</span>
                      <span className="text-[9px] text-white/40 uppercase tracking-wider font-inter">Open</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 flex items-center justify-center gap-2 text-white/60 border-t border-surface-container/60 w-full mt-2">
                  <span className="w-2 h-2 rounded-full bg-[#e50914] animate-pulse"></span>
                  <span className="text-[12px] tracking-wide text-white/70 font-normal font-inter">
                    Waiting for friends to tap the link...
                  </span>
                </div>
              </section>

              {/* Start CTA */}
              <div className="pt-2 space-y-2">
                <button 
                  onClick={() => navigate("/swipe")} 
                  className="w-full min-h-[56px] py-3 px-6 rounded-2xl bg-[#e50914] hover:bg-[#b00710] text-white flex items-center justify-center gap-2 shadow-xl active:scale-[0.98] transition-all cursor-pointer tracking-wider uppercase font-bebas text-[22px]" 
                  type="button"
                >
                  <span>Start Swiping</span>
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </button>
                <div className="flex items-center justify-center gap-1.5 text-center text-white/60">
                  <span className="material-symbols-outlined text-[14px]">verified_user</span>
                  <p className="text-[11px] font-normal text-white/60 font-inter">
                    No accounts required • Host starts when group is ready
                  </p>
                </div>
              </div>

              {/* Footer */}
              <footer className="pt-2 flex items-center justify-center gap-2 text-white/40 font-inter text-[11px]">
                <span className="uppercase tracking-widest font-medium">Powered by</span>
                <span className="text-[12px] tracking-tight text-white/70 font-bold">TMDB</span>
                <span>• Movie data & high-res posters</span>
              </footer>
            </div>
          </main>

          {/* Leave Room Modal */}
          {showExitModal && (
            <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-surface-container rounded-2xl max-w-sm w-full p-6 border border-surface-container-highest shadow-2xl flex flex-col gap-4 text-center">
                <h3 className="text-3xl text-white font-normal tracking-wide font-bebas">LEAVE ROOM?</h3>
                <p className="text-sm text-white/70 font-inter">
                  If you leave now, you won't be able to participate in this watch party session unless re-invited.
                </p>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  <button 
                    onClick={() => setShowExitModal(false)} 
                    className="py-2.5 px-4 rounded-xl bg-surface-container-high hover:bg-surface-bright text-white text-xs font-semibold font-inter transition-all" 
                    type="button"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={() => {
                      setShowExitModal(false);
                      navigate("/");
                    }} 
                    className="py-2.5 px-4 rounded-xl bg-[#e50914] hover:bg-[#b00710] text-white text-xs font-semibold font-inter transition-all" 
                    type="button"
                  >
                    Leave Party
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      );
    }

    // --- Screen 4: Host Deck Rules Screen ---
    function RulesScreen({ appState, setAppState }) {
      const navigate = useNavigate();
      const [limit, setLimit] = useState(appState.deckSize);
      const [mode, setMode] = useState(appState.mode);
      const [savedAlert, setSavedAlert] = useState(false);

      const handleSave = () => {
        setAppState(prev => ({
          ...prev,
          deckSize: limit,
          mode: mode
        }));
        setSavedAlert(true);
        setTimeout(() => {
          navigate("/lobby");
        }, 600);
      };

      const pct = ((limit - 10) / 20) * 100;

      return (
        <div className="bg-surface text-on-surface font-inter min-h-screen flex flex-col">
          <Header 
            roomCode={appState.roomCode} 
            userInitial="M" 
            showBack={true} 
            onBack={() => navigate("/lobby")} 
          />

          <main className="flex flex-col relative w-full flex-1 pt-16 bg-surface">
            <div className="flex flex-col w-full px-4 py-4 gap-5 max-w-md mx-auto">
              {/* Section Header */}
              <div className="flex items-start justify-between">
                <div className="flex flex-col">
                  <h1 className="text-[34px] tracking-wide text-white mt-1 leading-tight font-bebas">
                    Deck Rules
                  </h1>
                  <p className="text-sm text-white/70 font-normal">
                    Customize how your watch party swipes and picks tonight's feature.
                  </p>
                </div>
              </div>

              {/* Movie Limit Selector Card */}
              <section className="flex flex-col gap-4 p-4 rounded-xl bg-[#1b1c1c] border border-white/5 shadow-md">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="font-bebas text-2xl text-white font-bold tracking-wide">
                      {limit} Movies
                    </span>
                    <span className="text-xs font-normal text-white/70">
                      Trending TMDB Premiere Deck
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setLimit(Math.max(10, limit - 1))}
                      aria-label="Decrease movie limit" 
                      className="w-10 h-10 rounded-full bg-[#292a2a] hover:bg-[#343535] text-white flex items-center justify-center transition-transform active:scale-90 border border-white/5 shadow-sm" 
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[20px]">remove</span>
                    </button>
                    <button 
                      onClick={() => setLimit(Math.min(30, limit + 1))}
                      aria-label="Increase movie limit" 
                      className="w-10 h-10 rounded-full bg-[#292a2a] hover:bg-[#343535] text-white flex items-center justify-center transition-transform active:scale-90 border border-white/5 shadow-sm" 
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[20px]">add</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-2 pt-1">
                  <div className="relative w-full h-6 flex items-center">
                    <div className="w-full h-2 rounded-full bg-[#343535] overflow-hidden">
                      <div className="h-full bg-[#e50914] rounded-full transition-all duration-150" style={{ width: `${pct}%` }}></div>
                    </div>
                    <input 
                      type="range" 
                      min="10" 
                      max="30" 
                      step="1" 
                      value={limit} 
                      onChange={(e) => setLimit(Number(e.target.value))}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <div 
                      className="pointer-events-none absolute w-5 h-5 rounded-full bg-[#e50914] shadow-[0_0_12px_rgba(229,9,20,0.6)] -translate-x-1/2 transition-all duration-150 flex items-center justify-center" 
                      style={{ left: `${pct}%` }}
                    >
                      <div className="w-2 h-2 rounded-full bg-white"></div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-white/70">
                    <button onClick={() => setLimit(10)} className="flex flex-col items-start min-h-[36px] justify-center text-left" type="button">
                      <span className={`text-xs font-bold font-space ${limit === 10 ? 'text-[#e50914]' : 'text-white'}`}>10</span>
                      <span className="text-xs text-white/60">Quick</span>
                    </button>
                    <button onClick={() => setLimit(20)} className="flex flex-col items-center min-h-[36px] justify-center text-center" type="button">
                      <span className={`text-xs font-bold font-space ${limit === 20 ? 'text-[#e50914]' : 'text-white'}`}>20</span>
                      <span className="text-xs text-white/60">Standard</span>
                    </button>
                    <button onClick={() => setLimit(30)} className="flex flex-col items-end min-h-[36px] justify-center text-right" type="button">
                      <span className={`text-xs font-bold font-space ${limit === 30 ? 'text-[#e50914]' : 'text-white'}`}>30</span>
                      <span className="text-xs text-white/60">Marathon</span>
                    </button>
                  </div>
                </div>
              </section>

              {/* Game Resolution Mode Selector */}
              <section className="flex flex-col gap-2">
                <h2 className="text-white font-bold tracking-wide font-bebas text-2xl">
                  Game Resolution Mode
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => setMode("first-match")} 
                    className={`flex flex-col items-start gap-2 p-3.5 rounded-xl border-2 transition-all active:scale-95 text-left ${mode === 'first-match' ? 'bg-[#1f2020] border-[#e50914] shadow-xl text-white' : 'bg-[#1b1c1c] border-transparent text-white/80'}`} 
                    type="button"
                  >
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center shadow-md ${mode === 'first-match' ? 'bg-[#e50914] text-white' : 'bg-[#343535] text-white/60'}`}>
                      <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
                    </div>
                    <div className="flex flex-col w-full">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-base text-white font-bold truncate font-bebas">First Match</span>
                        {mode === 'first-match' && (
                          <span className="material-symbols-outlined text-[18px] text-[#e50914]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                        )}
                      </div>
                      <p className="text-xs text-white/60 font-normal line-clamp-2">Instant win when everyone likes</p>
                    </div>
                  </button>

                  <button 
                    onClick={() => setMode("all-deck")} 
                    className={`flex flex-col items-start gap-2 p-3.5 rounded-xl border-2 transition-all active:scale-95 text-left ${mode === 'all-deck' ? 'bg-[#1f2020] border-[#e50914] shadow-xl text-white' : 'bg-[#1b1c1c] border-transparent text-white/80'}`} 
                    type="button"
                  >
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center shadow-md ${mode === 'all-deck' ? 'bg-[#e50914] text-white' : 'bg-[#343535] text-white/60'}`}>
                      <span className="material-symbols-outlined text-[20px]">flag</span>
                    </div>
                    <div className="flex flex-col w-full">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-base text-white font-bold truncate font-bebas">All Deck</span>
                        {mode === 'all-deck' && (
                          <span className="material-symbols-outlined text-[18px] text-[#e50914]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                        )}
                      </div>
                      <p className="text-xs text-white/60 font-normal line-clamp-2">Swipe all, rank best group scores</p>
                    </div>
                  </button>
                </div>
              </section>

              {/* Info Callout Banner */}
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-surface-container-low border border-white/5 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-[#e50914]/20 text-[#e50914] flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>celebration</span>
                </div>
                <p className="text-xs text-white/70 leading-relaxed font-inter">
                  {mode === 'first-match' ? (
                    <span><strong className="text-white font-space">Unanimous Sprint:</strong> As soon as all joined friends swipe right on the exact same movie, the confetti celebration triggers instantly!</span>
                  ) : (
                    <span><strong className="text-white font-space">Full Deck Showdown:</strong> Everyone swipes through the entire deck, then the highest-scoring group favorites are ranked on the podium.</span>
                  )}
                </p>
              </div>

              {/* Save CTA Button */}
              <div className="pt-2 pb-6">
                <button 
                  onClick={handleSave} 
                  className="w-full min-h-[52px] px-6 py-3 rounded-full bg-[#e50914] hover:bg-[#b80710] text-white font-bold text-xl flex items-center justify-center gap-2 shadow-[0_4px_16px_rgba(229,9,20,0.4)] transition-all active:scale-95 font-bebas tracking-wider" 
                  type="button"
                >
                  <span className="material-symbols-outlined text-[20px] font-bold">check</span>
                  <span>{savedAlert ? "Rules Saved!" : "Save & Back to Lobby"}</span>
                </button>
              </div>
            </div>
          </main>
        </div>
      );
    }

    // --- Screen 2 & Screen 3: Swipe Stack Arena & Detail View ---
    function SwipeScreen({ appState, setAppState }) {
      const navigate = useNavigate();
      const [isDetailsView, setIsDetailsView] = useState(false);
      const [swipeFeedback, setSwipeFeedback] = useState(null); // 'pass' or 'watch'
      const movie = MOVIES_DATABASE[appState.currentMovieIdx % MOVIES_DATABASE.length];

      const handlePass = () => {
        setSwipeFeedback('pass');
        setTimeout(() => {
          setSwipeFeedback(null);
          // Advance card or trigger match
          setAppState(prev => ({ ...prev, currentMovieIdx: prev.currentMovieIdx + 1 }));
        }, 350);
      };

      const handleWatch = () => {
        setSwipeFeedback('watch');
        setTimeout(() => {
          setSwipeFeedback(null);
          // If Dune: Part Two is matched, take to screen 6 match celebration!
          navigate("/match");
        }, 350);
      };

      const toggleFlip = () => {
        setIsDetailsView(prev => !prev);
      };

      return (
        <div className="bg-[#121414] text-on-surface font-inter min-h-screen flex flex-col select-none">
          {/* Header */}
          <header className="fixed top-0 inset-x-0 z-50 bg-[#121414]/90 backdrop-blur-xl pt-safe shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
            <div className="h-16 px-4 flex items-center justify-between gap-2 max-w-md mx-auto w-full">
              <div className="flex items-center gap-2 shrink-0">
                <Link to="/lobby" className="font-bebas text-3xl tracking-wider text-[#e50914] uppercase leading-none select-none">
                  SWIPEFLIX
                </Link>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => alert(`Room Code: ${appState.roomCode}`)} 
                  className="min-h-[40px] px-3 py-1 rounded-full bg-surface-container-high/80 hover:bg-surface-container-highest transition-colors flex items-center gap-1.5 border border-outline-variant/30 text-xs font-space" 
                  type="button"
                >
                  <span className="material-symbols-outlined text-[15px] text-[#e50914]">tag</span>
                  <span className="text-[12px] text-white tracking-wider uppercase font-semibold">
                    {appState.roomCode}
                  </span>
                  <span className="material-symbols-outlined text-[13px] text-white/50">content_copy</span>
                </button>
                <div className="flex items-center gap-1.5 min-h-[40px] px-3 rounded-full bg-surface-container-low/90 border border-outline-variant/30 text-xs">
                  <div className="w-2 h-2 rounded-full animate-pulse bg-[#e50914]"></div>
                  <span className="font-space font-bold text-white">4/4</span>
                  <span className="font-space text-[10px] text-white/60 hidden xs:inline uppercase tracking-wider">READY</span>
                </div>
              </div>
              <div className="w-8 h-8 rounded-full bg-surface-container-high border border-outline-variant flex items-center justify-center text-white font-space text-xs font-bold">
                {appState.nickname ? appState.nickname[0].toUpperCase() : "A"}
              </div>
            </div>
          </header>

          <main className="flex flex-col relative w-full flex-1 pt-16 bg-[#121414] overflow-hidden">
            <div className="flex flex-col w-full relative select-none pb-safe">
              {/* Radial Ambient Glow */}
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-[#e50914]/15 blur-[100px] pointer-events-none"></div>

              {/* CARD ARENA */}
              <div className="w-full flex-1 px-4 flex flex-col items-center justify-center relative min-h-[460px] max-h-[580px] pt-1">
                {/* Stack previews under active card */}
                <div className="absolute w-[84%] aspect-[2/3] max-h-[490px] rounded-3xl bg-surface-container-lowest scale-[0.88] -translate-y-5 opacity-40 shadow-xl pointer-events-none overflow-hidden"></div>
                <div className="absolute w-[91%] aspect-[2/3] max-h-[510px] rounded-3xl bg-surface-container-low scale-[0.94] -translate-y-2.5 opacity-70 shadow-2xl pointer-events-none overflow-hidden">
                  <div className="w-full h-full bg-cover bg-center brightness-[0.35]" style={{ backgroundImage: `url(${MOVIES_DATABASE[1].poster})` }}></div>
                </div>

                {/* THE MAIN ACTIVE CARD */}
                <div 
                  className={`relative w-full max-w-[370px] aspect-[2/3] max-h-[530px] rounded-3xl shadow-[0_20px_45px_-8px_rgba(0,0,0,0.85)] border border-outline-variant/30 overflow-hidden transition-all duration-300 ${
                    swipeFeedback === 'pass' ? '-translate-x-32 -rotate-12 opacity-0' :
                    swipeFeedback === 'watch' ? 'translate-x-32 rotate-12 opacity-0' : ''
                  }`}
                  style={{ backgroundColor: "#161719" }}
                >
                  {/* Swipe stamps */}
                  <div className={`absolute top-6 right-5 transform rotate-12 px-4 py-1.5 rounded-lg bg-red-600/90 text-white shadow-xl z-30 transition-opacity pointer-events-none flex items-center gap-1.5 border border-red-500/50 ${swipeFeedback === 'pass' ? 'opacity-100' : 'opacity-0'}`}>
                    <span className="material-symbols-outlined text-[20px] font-bold">close</span>
                    <span className="font-bebas text-2xl tracking-wider uppercase font-bold">PASS</span>
                  </div>
                  <div className={`absolute top-6 left-5 transform -rotate-12 px-4 py-1.5 rounded-lg bg-emerald-600/90 text-white shadow-xl z-30 transition-opacity pointer-events-none flex items-center gap-1.5 border border-emerald-500/50 ${swipeFeedback === 'watch' ? 'opacity-100' : 'opacity-0'}`}>
                    <span className="material-symbols-outlined text-[20px] font-bold">favorite</span>
                    <span className="font-bebas text-2xl tracking-wider uppercase font-bold">WATCH</span>
                  </div>

                  {!isDetailsView ? (
                    /* SCREEN 2: FRONT POSTER VIEW */
                    <div className="w-full h-full relative flex flex-col justify-end">
                      {/* High-Res Cinematic Poster */}
                      <div 
                        className="absolute inset-0 w-full h-full bg-cover bg-center" 
                        style={{ backgroundImage: `url(${movie.poster})` }}
                      ></div>
                      
                      {/* Vignettes */}
                      <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-[#0c0e14]/80 via-[#0c0e14]/30 to-transparent pointer-events-none"></div>
                      <div className="absolute inset-x-0 bottom-0 pt-24 pb-6 px-5 bg-gradient-to-t from-[#0c0e14] via-[#0c0e14]/90 to-transparent flex flex-col justify-end z-10">
                        {/* Metadata Tags */}
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <span className="px-2 py-0.5 rounded bg-surface-bright/70 backdrop-blur-sm text-white font-space text-[10px] uppercase font-bold tracking-wider">
                            {movie.cert}
                          </span>
                          <span className="font-space text-xs text-white/70 font-medium">
                            {movie.year}
                          </span>
                          <span className="w-1 h-1 rounded-full bg-white/40"></span>
                          <span className="font-space text-xs text-white/70 font-medium">
                            {movie.runtime}
                          </span>
                          <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-surface-container-high/80 border border-outline-variant/30 ml-auto">
                            <span className="material-symbols-outlined text-[13px] text-yellow-400" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                            <span className="font-space text-xs text-white font-bold">{movie.rating}</span>
                          </div>
                        </div>

                        {/* Title */}
                        <h2 className="font-bebas text-4xl text-white uppercase tracking-tight leading-none mb-2">
                          {movie.title}
                        </h2>

                        {/* Genre Pill Deck */}
                        <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                          {movie.genres.map((g, idx) => (
                            <span key={idx} className="px-2 py-0.5 rounded-full bg-surface-container-high/90 text-white font-space text-[11px] font-semibold uppercase tracking-wide border border-outline-variant/30">
                              {g}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Participant Pill */}
                      <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0c0e14]/80 backdrop-blur-md text-white text-xs font-semibold shadow-sm border border-outline-variant/30">
                        <span className="material-symbols-outlined text-[#e50914] text-[16px]">group</span>
                        <span className="font-space text-xs text-white font-bold">4/4</span>
                      </div>
                    </div>
                  ) : (
                    /* SCREEN 3: BACK DETAILS VIEW */
                    <div className="w-full h-full relative flex flex-col justify-between overflow-hidden bg-surface-container/95 backdrop-blur-2xl p-4">
                      {/* Blurred backdrop image */}
                      <div 
                        className="absolute inset-0 bg-cover bg-center opacity-15 filter blur-md mix-blend-luminosity pointer-events-none" 
                        style={{ backgroundImage: `url(${movie.bgImg})` }}
                      ></div>

                      {/* Top View Bar */}
                      <div className="relative z-20 flex items-center justify-between pb-2 border-b border-white/5">
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-highest/80 backdrop-blur-md border border-white/10">
                          <span className="material-symbols-outlined text-[#e50914] text-[15px]">flip_to_back</span>
                          <span className="font-space text-[11px] text-white uppercase tracking-wider font-semibold">Details View</span>
                        </div>
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-high/90 text-white border border-white/10">
                          <span className="material-symbols-outlined text-[15px] text-[#e50914]">group</span>
                          <span className="font-space text-[11px] font-semibold tracking-wide">4/4 Connected</span>
                        </div>
                      </div>

                      {/* Scrollable details */}
                      <div className="relative z-20 flex-1 overflow-y-auto py-2 space-y-3">
                        <div className="space-y-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <h1 className="font-bebas text-3xl tracking-wide text-white leading-none">
                              {movie.title}
                            </h1>
                            <span className="font-bebas text-xl text-[#e50914] tracking-wider">{movie.year}</span>
                          </div>
                          <div className="flex items-center gap-2 font-inter text-xs text-white/70">
                            <span className="flex items-center gap-1">
                              <span className="material-symbols-outlined text-[14px] text-[#e50914]">movie_edit</span>
                              {movie.director}
                            </span>
                            <span className="w-1 h-1 rounded-full bg-white/30"></span>
                            <span className="flex items-center gap-1">
                              <span className="material-symbols-outlined text-[14px] text-[#e50914]">schedule</span>
                              {movie.runtime}
                            </span>
                          </div>
                        </div>

                        {/* Rating & Cert */}
                        <div className="grid grid-cols-12 gap-2">
                          <div className="col-span-7 bg-[#212327] rounded-xl p-2 flex items-center gap-2 shadow-sm border border-white/5">
                            <div className="w-8 h-8 rounded-lg bg-black/40 flex items-center justify-center shrink-0">
                              <span className="material-symbols-outlined text-[18px] text-[#fbbf24]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                            </div>
                            <div className="flex flex-col leading-tight min-w-0 font-inter">
                              <div className="flex items-baseline gap-1">
                                <span className="text-sm text-white font-bold">{movie.rating}</span>
                                <span className="text-[11px] text-white/50">/10</span>
                              </div>
                              <span className="text-[11px] text-white/50 truncate">{movie.votesCount}</span>
                            </div>
                          </div>
                          <div className="col-span-5 bg-[#212327] rounded-xl p-2 flex items-center justify-center flex-col text-center shadow-sm border border-white/5">
                            <span className="font-bebas text-xs text-white/60 tracking-wider">CERTIFICATION</span>
                            <span className="font-bebas text-base text-[#e50914] tracking-wide">{movie.cert}</span>
                          </div>
                        </div>

                        {/* Synopsis */}
                        <div className="space-y-1 bg-[#1a1b1e] rounded-xl p-3 border border-white/5">
                          <span className="font-bebas text-sm text-[#e50914] tracking-wider flex items-center gap-1.5">
                            <span className="material-symbols-outlined text-[15px]">auto_stories</span>SYNOPSIS
                          </span>
                          <p className="font-inter text-xs text-white/80 leading-relaxed">
                            {movie.synopsis}
                          </p>
                        </div>

                        {/* Key Cast */}
                        <div className="space-y-1.5">
                          <span className="font-bebas text-sm text-white/70 tracking-wider flex items-center gap-1.5">
                            <span className="material-symbols-outlined text-[15px] text-[#e50914]">groups</span>KEY CAST
                          </span>
                          <div className="grid grid-cols-2 gap-1.5 font-inter text-white/70">
                            {movie.cast.map((actor, idx) => (
                              <div key={idx} className="flex items-center gap-2 p-1.5 rounded-lg bg-[#212327] border border-white/5">
                                <div className="w-6 h-6 rounded-full bg-black/50 flex items-center justify-center text-[#e50914] text-[10px] font-bold">
                                  {actor.init}
                                </div>
                                <span className="text-xs text-white/90 truncate font-medium">{actor.name}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Bottom hints */}
                      <div className="relative z-20 pt-2 flex items-center justify-between border-t border-white/5 text-[11px] font-inter">
                        <span className="text-white/60 flex items-center gap-1">
                          <span className="material-symbols-outlined text-[13px]">arrow_back</span>
                          Pass
                        </span>
                        <span className="text-[#e50914] font-semibold flex items-center gap-1">
                          Match
                          <span className="material-symbols-outlined text-[13px]">arrow_forward</span>
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* CONTROLS DOCK */}
              <section className="w-full px-4 pt-3 pb-2 flex flex-col items-center gap-2.5 z-20 max-w-md mx-auto">
                <div className="flex items-center justify-center gap-6">
                  {/* Pass Button */}
                  <button 
                    onClick={handlePass} 
                    aria-label="Pass on this movie" 
                    className="group flex flex-col items-center gap-1 focus:outline-none" 
                    type="button"
                  >
                    <div className="w-14 h-14 rounded-full bg-surface-container-high hover:bg-red-950 active:scale-90 transition-all flex items-center justify-center shadow-lg border border-outline-variant/30">
                      <span className="material-symbols-outlined text-red-400 group-hover:text-red-300 text-[28px] transition-colors">close</span>
                    </div>
                    <span className="text-white/70 text-[15px] tracking-wider uppercase font-normal leading-none font-bebas">PASS</span>
                  </button>

                  {/* Flip Button */}
                  <button 
                    onClick={toggleFlip} 
                    aria-label="Flip card for details" 
                    className="group flex flex-col items-center gap-1 focus:outline-none" 
                    type="button"
                  >
                    <div className="w-12 h-12 rounded-full bg-surface-container-highest/90 hover:bg-surface-bright active:scale-90 transition-all flex items-center justify-center shadow-md border border-outline-variant/30">
                      <span className="material-symbols-outlined text-white group-hover:rotate-180 transition-transform duration-300 text-[22px]">sync</span>
                    </div>
                    <span className="text-white/70 text-[15px] tracking-wider uppercase font-normal leading-none font-bebas">
                      {isDetailsView ? 'POSTER' : 'FLIP'}
                    </span>
                  </button>

                  {/* Watch Button */}
                  <button 
                    onClick={handleWatch} 
                    aria-label="Vote want to watch" 
                    className="group flex flex-col items-center gap-1 focus:outline-none" 
                    type="button"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#e50914] hover:bg-[#b80710] active:scale-95 transition-all flex items-center justify-center shadow-[0_0_25px_rgba(229,9,20,0.45)]">
                      <span className="material-symbols-outlined text-white text-[32px]" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                    </div>
                    <span className="text-[#e50914] text-[15px] tracking-wider uppercase font-normal leading-none font-bebas">WATCH</span>
                  </button>
                </div>

                <div className="flex items-center justify-center gap-2 pt-1 text-center">
                  <span className="material-symbols-outlined text-white/50 text-[14px]">swipe_left</span>
                  <p className="font-space text-[10px] text-white/60 tracking-wider uppercase font-semibold">
                    Tap Buttons or Flip for Details • Unanimous Match Triggers Win
                  </p>
                  <span className="material-symbols-outlined text-white/50 text-[14px]">swipe_right</span>
                </div>
              </section>
            </div>
          </main>
        </div>
      );
    }

    // --- Screen 6: Match Celebration & Leaderboard Screen ---
    function MatchScreen({ appState }) {
      const navigate = useNavigate();

      return (
        <div className="bg-[#121414] text-white font-inter flex flex-col min-h-screen">
          <header className="fixed top-0 inset-x-0 z-50 bg-[#121414]/90 backdrop-blur-xl border-b border-[#222222]/80 pt-safe">
            <div className="h-16 px-4 flex items-center justify-between gap-2 max-w-md mx-auto w-full">
              <div className="flex items-center gap-2 shrink-0">
                <Link to="/lobby" className="font-bebas text-3xl tracking-wider text-[#e50914] uppercase leading-none select-none flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[26px] text-[#e50914]">movie</span>
                  SWIPEFLIX
                </Link>
              </div>
              <div className="flex items-center gap-2">
                <div className="min-h-[38px] px-3 py-1 rounded-full bg-[#191b22] border border-[#282a30] flex items-center gap-1.5 text-xs text-[#e2e2eb] font-space font-bold">
                  <span className="material-symbols-outlined text-[14px] text-[#e50914]">tag</span>
                  <span>{appState.roomCode}</span>
                </div>
                <div className="flex items-center gap-1.5 min-h-[38px] px-2.5 rounded-full bg-[#191b22] border border-[#282a30]">
                  <div className="w-2 h-2 rounded-full bg-[#e50914] animate-pulse"></div>
                  <span className="font-space text-[12px] text-white font-bold">4/4</span>
                </div>
              </div>
            </div>
          </header>

          <main className="flex flex-col relative w-full flex-1 pt-16 bg-[#121414]">
            <div className="flex flex-col w-full relative pb-safe">
              {/* Subtle Cinematic Glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-72 bg-gradient-to-b from-[#e50914]/20 via-transparent to-transparent blur-3xl pointer-events-none -z-10"></div>
              <div className="absolute top-64 right-0 w-64 h-64 bg-[#e50914]/10 blur-3xl pointer-events-none -z-10"></div>

              {/* Content Container */}
              <div className="flex flex-col w-full px-4 pt-5 pb-10 gap-5 max-w-md mx-auto">
                {/* Confetti & Celebration Header */}
                <div className="flex flex-col items-center text-center gap-1.5 relative pt-1">
                  <div className="flex items-center justify-center gap-1.5 px-3.5 py-1 rounded-full bg-[#e50914]/15 border border-[#e50914]/30 shadow-sm">
                    <span className="material-symbols-outlined text-[15px] text-[#e50914]" style={{ fontVariationSettings: "'FILL' 1" }}>celebration</span>
                    <span className="text-[11px] text-[#e50914] tracking-widest uppercase font-bold font-space">UNANIMOUS MATCH</span>
                    <span className="material-symbols-outlined text-[15px] text-[#e50914]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                  </div>
                  <h1 className="text-4xl font-bebas text-white tracking-wide uppercase mt-1">
                    IT'S A <span className="text-[#e50914]">MATCH!</span>
                  </h1>
                  <p className="text-sm text-[#e5bdc0] flex items-center gap-1.5">
                    All <span className="text-white font-bold font-space">4</span> players swiped right on the champion
                  </p>
                </div>

                {/* Hero Winner Spotlight Card */}
                <div className="relative w-full rounded-2xl bg-gradient-to-b from-[#e50914]/60 via-[#282a30] to-[#191b22] p-[1px] shadow-2xl overflow-hidden group">
                  <div className="relative w-full rounded-2xl bg-[#191b22] overflow-hidden flex flex-col border border-[#282a30]">
                    <div className="relative w-full h-80 overflow-hidden bg-[#0c0e14]">
                      <img 
                        className="w-full h-full object-cover object-center transform scale-100 transition-transform duration-700 group-hover:scale-105" 
                        alt="Dune Part Two" 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrSzkuCGtfnr1tEbiQMetmdEuX7_PVVoIvJYnKXb_7e1-egvhrhwYq3CjL6BPtwuazG4B7meC0EvJVIPGL9ETleDC4JqWEZQRfvp6Wnduwq37Acwm-nOpQVES-bihZCC3Sr-nYIV26GaJzgHJ1TNLwjcHoKVupPO8-MZ07rravZFocXryePySUAKYQrEl2GDSAShBaPb0N3ze9FWGRTvXCib1CIYh5w0OA3YMWk1c" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#191b22] via-[#191b22]/30 to-transparent"></div>
                      
                      <div className="absolute top-3 inset-x-3 flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full bg-[#e50914] text-white text-xs font-space font-bold uppercase tracking-wider flex items-center gap-1 shadow-lg shadow-[#e50914]/40">
                          <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>military_tech</span>
                          #1 WINNER
                        </span>
                        <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#111319]/80 backdrop-blur-md text-white border border-white/10 shadow-md font-space">
                          <span className="material-symbols-outlined text-[14px] text-amber-400" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                          <span className="text-xs font-bold text-white">8.5</span>
                          <span className="text-[10px] text-[#ac888b]">/10</span>
                        </div>
                      </div>

                      <div className="absolute bottom-3 inset-x-3">
                        <div className="w-full py-2 px-3 rounded-xl bg-[#111319]/90 backdrop-blur-md border border-[#282a30] flex items-center justify-between shadow-xl">
                          <div className="flex items-center gap-1.5 text-[#e50914]">
                            <span className="material-symbols-outlined text-[17px]" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                            <span className="material-symbols-outlined text-[17px]" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                            <span className="material-symbols-outlined text-[17px]" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                            <span className="material-symbols-outlined text-[17px]" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                          </div>
                          <span className="font-bebas text-base tracking-wider text-[#e50914]">
                            4 / 4 VOTES (100%)
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 flex flex-col gap-2">
                      <div className="flex items-baseline justify-between gap-2">
                        <h2 className="text-2xl text-white font-bebas tracking-wide truncate">Dune: Part Two</h2>
                        <span className="text-xs text-[#ac888b] font-space font-medium shrink-0">2024</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-[#ac888b]">
                        <span className="px-1.5 py-0.5 rounded bg-[#282a30] text-white font-semibold text-[11px] border border-[#33343b]">PG-13</span>
                        <span>2h 46m</span>
                        <span>•</span>
                        <span className="truncate">Sci-Fi, Adventure</span>
                      </div>

                      <div className="mt-2 w-full flex flex-col gap-1.5">
                        <div className="w-full h-2 rounded-full bg-[#111319] overflow-hidden border border-[#282a30]">
                          <div className="h-full bg-[#e50914] rounded-full w-full shadow-[0_0_10px_rgba(229,9,20,0.6)]"></div>
                        </div>
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-[11px] text-[#ac888b] font-space uppercase tracking-wider font-semibold">GROUP CONSENSUS</span>
                          <span className="text-xs text-[#e50914] font-bold font-space">4 of 4 Swiped Right</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons to Restart or return */}
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => navigate("/lobby")} 
                    className="py-3 px-4 rounded-xl bg-surface-container hover:bg-surface-container-high border border-[#282a30] text-white font-bebas text-lg tracking-wider flex items-center justify-center gap-1.5 active:scale-95 transition-all"
                  >
                    <span className="material-symbols-outlined text-[18px]">replay</span>
                    New Session
                  </button>
                  <button 
                    onClick={() => navigate("/swipe")} 
                    className="py-3 px-4 rounded-xl bg-[#e50914] hover:bg-[#b00710] text-white font-bebas text-lg tracking-wider flex items-center justify-center gap-1.5 active:scale-95 transition-all shadow-lg shadow-[#e50914]/20"
                  >
                    <span className="material-symbols-outlined text-[18px]">view_carousel</span>
                    Keep Swiping
                  </button>
                </div>

                {/* Runner-Up Leaderboard Section */}
                <div className="flex flex-col gap-3 mt-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[#e50914] text-[20px]">leaderboard</span>
                      <h3 className="text-lg text-white font-space font-bold tracking-tight">Runner-Up Movies</h3>
                    </div>
                    <span className="text-[11px] text-[#ac888b] uppercase tracking-wider font-semibold font-space">Ranked by votes</span>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    {/* Item 2 */}
                    <div className="w-full rounded-xl bg-[#191b22] border border-[#282a30] p-3 flex flex-col gap-2 shadow-md">
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-lg bg-[#282a30] border border-[#33343b] flex items-center justify-center shrink-0">
                          <span className="font-space text-xs text-white font-bold">#2</span>
                        </div>
                        <div className="w-12 h-16 rounded-md overflow-hidden shrink-0 bg-[#0c0e14] border border-[#282a30]">
                          <img className="w-full h-full object-cover" alt="Oppenheimer" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoXpCdnXghw9DQVHS-2aEUnm0U-mhIYtm6RCOV13WPWElmNBaF49RAhQvYRrtkvrDOCu7s6kzoSKX4own9iXHDKVyUhY56QGFFORCvcRc8g1EJ0YabUfaD5gemtbHJ0AedptvXDtZzC56tLRPubwHgJaVbUeMNUUACWP-ZWJ3R88kAFoPHQeNQZ0ZfOxRD2k0wCrF_Uu-_BF6z2pEue05WrBo_0C9edH8f-KZfnSI" />
                        </div>
                        <div className="flex flex-col flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <h4 className="text-base text-white font-bebas tracking-wide truncate">Oppenheimer</h4>
                            <span className="px-2 py-0.5 rounded-full bg-[#e50914]/15 border border-[#e50914]/30 text-[#e50914] text-[11px] font-bold font-space shrink-0">3/4 Votes</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-[#ac888b] mt-0.5">
                            <span>2023</span><span>•</span><span className="truncate">Alex, Jordan, Maya</span>
                          </div>
                        </div>
                      </div>
                      <div className="w-full pl-10 pr-0.5 flex items-center gap-2">
                        <div className="flex-1 h-1.5 rounded-full bg-[#111319] overflow-hidden border border-[#282a30]">
                          <div className="h-full bg-[#e50914] rounded-full w-[75%]"></div>
                        </div>
                        <span className="text-[11px] text-[#ac888b] font-space font-bold shrink-0">75%</span>
                      </div>
                    </div>

                    {/* Item 3 */}
                    <div className="w-full rounded-xl bg-[#191b22] border border-[#282a30] p-3 flex flex-col gap-2 shadow-md">
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-lg bg-[#282a30] border border-[#33343b] flex items-center justify-center shrink-0">
                          <span className="font-space text-xs text-white font-bold">#3</span>
                        </div>
                        <div className="w-12 h-16 rounded-md overflow-hidden shrink-0 bg-[#0c0e14] border border-[#282a30]">
                          <img className="w-full h-full object-cover" alt="Past Lives" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBk9w9Hl7Mv-5pNS34Tzg5LK_r6abxm3xzCbgu7l4CCOlJEAstFn4eRW2XUSGNlfNG6emeQhm7BAE6Iz8GRO9VZktd_jtAtaH9kNZX8_DtpN-Z-r6AZv6aIFWZHGWOWvvhQ0O2RycHQeIPUD-1eiu1quGfNUXcPSnjRNUngwh0pkovCAdabsgZ8iyVnl94q8jipoIUDjUeaAq-kh-_Olm1SD6hWB2-j-GiUGJgm1aE" />
                        </div>
                        <div className="flex flex-col flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <h4 className="text-base text-white font-bebas tracking-wide truncate">Past Lives</h4>
                            <span className="px-2 py-0.5 rounded-full bg-[#e50914]/15 border border-[#e50914]/30 text-[#e50914] text-[11px] font-bold font-space shrink-0">3/4 Votes</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-[#ac888b] mt-0.5">
                            <span>2023</span><span>•</span><span className="truncate">Drama, Romance</span>
                          </div>
                        </div>
                      </div>
                      <div className="w-full pl-10 pr-0.5 flex items-center gap-2">
                        <div className="flex-1 h-1.5 rounded-full bg-[#111319] overflow-hidden border border-[#282a30]">
                          <div className="h-full bg-[#e50914] rounded-full w-[75%]"></div>
                        </div>
                        <span className="text-[11px] text-[#ac888b] font-space font-bold shrink-0">75%</span>
                      </div>
                    </div>

                    {/* Item 4 */}
                    <div className="w-full rounded-xl bg-[#191b22] border border-[#282a30] p-3 flex flex-col gap-2 shadow-md">
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-lg bg-[#282a30] border border-[#33343b] flex items-center justify-center shrink-0">
                          <span className="font-space text-xs text-[#ac888b] font-bold">#4</span>
                        </div>
                        <div className="w-12 h-16 rounded-md overflow-hidden shrink-0 bg-[#0c0e14] border border-[#282a30]">
                          <img className="w-full h-full object-cover" alt="Spider-Man" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDF-RijCMmCz6RqFj3SetvwkttIwK4y1Wrgg8DPdZUphryQQp1NnV8xWDP3ypXRzlA_2T1eIAcHgUkuDIxmto64olnAw3DsBDzWzB58amNOUtjUnYjRTzLf2towfVyq5-Y_Yns9zEZOA5l0qyHM5zaEWVq6g-fUDoDFhbOMkB3DScaBlOQdiemDRJuWfJo7kYM3XPbRrEK8K2eprk5eqCwAlEs6pICeQ-mZntvdCX4" />
                        </div>
                        <div className="flex flex-col flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <h4 className="text-base text-white font-bebas tracking-wide truncate">Across the Spider-Verse</h4>
                            <span className="px-2 py-0.5 rounded-full bg-[#282a30] border border-[#33343b] text-[#ac888b] text-[11px] font-bold font-space shrink-0">2/4 Votes</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-[#ac888b] mt-0.5">
                            <span>2023</span><span>•</span><span className="truncate">Animation, Action</span>
                          </div>
                        </div>
                      </div>
                      <div className="w-full pl-10 pr-0.5 flex items-center gap-2">
                        <div className="flex-1 h-1.5 rounded-full bg-[#111319] overflow-hidden border border-[#282a30]">
                          <div className="h-full bg-[#e50914]/80 rounded-full w-[50%]"></div>
                        </div>
                        <span className="text-[11px] text-[#ac888b] font-space font-bold shrink-0">50%</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Attribution */}
                <div className="flex flex-col items-center justify-center gap-2 pt-6 text-center border-t border-[#222222]">
                  <div className="flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-[#e50914] text-[18px]">verified</span>
                    <span className="text-[11px] text-[#e50914] tracking-widest uppercase font-bold font-space">UNANIMOUS CONSENSUS</span>
                    <span className="material-symbols-outlined text-[#e50914] text-[18px]">verified</span>
                  </div>
                  <p className="text-[11px] text-[#ac888b] max-w-xs leading-relaxed">
                    This product uses the TMDB API but is not endorsed or certified by TMDB.
                  </p>
                </div>
              </div>
            </div>
          </main>
        </div>
      );
    }

    // --- Main Router & Application Container ---
    function App() {
      const [appState, setAppState] = useState(initialAppState);

      return (
        <MemoryRouter initialEntries={["/"]}>
          <Routes>
            <Route path="/" element={<JoinScreen appState={appState} setAppState={setAppState} />} />
            <Route path="/lobby" element={<LobbyScreen appState={appState} setAppState={setAppState} />} />
            <Route path="/rules" element={<RulesScreen appState={appState} setAppState={setAppState} />} />
            <Route path="/swipe" element={<SwipeScreen appState={appState} setAppState={setAppState} />} />
            <Route path="/match" element={<MatchScreen appState={appState} setAppState={setAppState} />} />
          </Routes>
        </MemoryRouter>
      );
    }

    const container = document.getElementById('root');
    const root = createRoot(container);
    root.render(<App />);
  </script>
</body>
</html>