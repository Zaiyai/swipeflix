# Swipeflix: Project Context

This file records the design decisions made for Swipeflix so that anyone (or any AI assistant) working on the project has the full picture. Treat it as the source of truth for scope and rules.

## One-line summary

Swipeflix is a Tinder-style movie matchmaking game for groups of friends. Everyone swipes through the same pool of trending movies, and the group finds the movie they all want to watch.

## Core game flow

1. The host creates a lobby and configures it (movie limit N, end mode).
2. Friends join with a room code and a nickname. No accounts.
3. The host presses Start. The lobby locks.
4. The server builds a deck of N trending movies from TMDB. Every player gets the same N movies, shuffled differently per player.
5. Each player swipes right (want to watch) or left (pass) on every card.
6. When a movie has a right-swipe from every active player, that is a match.
7. The game ends, and a result screen shows on every player's device.

## Rules (decided)

| Topic | Decision |
|---|---|
| Deck | Same pool of N movies for everyone, shuffled per player |
| Movie limit | Host-set N. Suggested range 10 to 30, default 20. Each player swipes all N |
| Swipe actions | Left (pass) and right (want) only. No "seen it", no undo |
| End mode | Host chooses at game start: "end on first unanimous match" or "play through all N" |
| No match | Result screen shows movies ranked by right-swipe count |
| Result screen | Winner plus ranked list of top movies with vote counts. Nothing else (no play-again, where-to-watch, or per-player breakdown) |
| Lobby | Locks when the host presses Start. Player cap of about 8 |
| Dropouts | A player who leaves or goes idle is dropped from the "all" count. Unanimity is calculated over remaining active players |
| Host role | The host only configures and starts. Once started, the game runs without them, so host dropout does not matter |
| Joining | Room code plus nickname. No accounts |
| Identity | App-managed guest identity. The server creates a random player ID and persists it in a secure cookie so a refresh or app restart can rejoin |

## UX decisions

- Card front: movie poster only.
- Card back (tap to flip): synopsis, rating and other details. Swipe works from either side.
- Swipe, flip and animation must feel good on touch and on mouse or trackpad.

## Tech stack (decided)

- **Client:** Next.js web app using the App Router and TypeScript.
- **Gestures and animation:** Pointer Events and CSS transforms/transitions, working with mouse, trackpad and touch.
- **Backend:** Neon Postgres with the Next.js server layer.
  - Neon stores lobbies, players, decks, votes and match state.
  - The Next.js server creates guest identities and persists them in secure cookies; there are no user accounts.
  - Server-side route handlers hold the TMDB API key, call TMDB trending, build the deck and enforce the movie limit.
  - Match detection runs server-side in Postgres (a transaction, function or trigger), so it is atomic and not cheatable.
  - Lobby membership and vote updates need an application transport such as polling or server-sent events; Neon is the database, not a Realtime/Presence service.
- **Movie data:** TMDB trending, no filters. TMDB attribution is required in the app.

## Distribution

Hobby or portfolio project. Non-commercial, so the free TMDB tier is fine. No ads or in-app purchases. If this ever becomes commercial, TMDB requires a commercial license.

## Open questions (not yet decided)

1. **Ties and multiple matches.** In "play through all N" mode, two movies can both be unanimous, and ranked lists can tie. A tiebreak rule is needed, for example earliest unanimous match, then TMDB popularity.
2. **Dropout vs. backgrounding.** Switching browser tabs or minimizing the window briefly looks like leaving. Add a grace period (suggested 30 to 60 seconds) before dropping someone.
3. **Deck quality.** Use the movie-only trending endpoint. Decide how to handle duplicates, unreleased titles, region and language.
4. **Single remaining player.** If everyone else drops out, one player "matches" everything they like. Set a minimum number of active players, or end the game.
5. **Gesture feel.** Test pointer-drag swipes with mouse, trackpad and touch input.

## Explicit non-goals (for now)

- User accounts, friends lists, or game history
- Genre, era, rating or streaming-service filters
- "Seen it" swipe, undo, or trailer playback
- Late joining after a game starts
- Play-again flow, where-to-watch info, sharing, per-player vote breakdown
- Monetization
