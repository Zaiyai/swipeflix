# Swipeflix

Tinder, but for picking a movie with your friends.

Everyone in a lobby swipes through the same set of trending movies. Swipe right if you'd watch it, left if not. The moment the group agrees on a movie, it shows up on everyone's screen.

A web app built with **Next.js** (App Router and TypeScript).

> **Status:** Design phase. See [CONTEXT.md](./CONTEXT.md) for all decisions made so far.

## How it works

1. **Host a lobby.** Set how many movies to play (for example 20) and choose when the game ends: on the first unanimous match, or after everyone has swiped all the movies.
2. **Friends join.** Share the room code. Friends enter a nickname. No account needed. Up to about 8 players.
3. **Swipe.** Everyone gets the same movies in a different random order. Tap a poster to flip it and see the synopsis and rating.
4. **Match.** When every active player has swiped right on the same movie, that's your match.
5. **Results.** The winning movie appears on every screen along with the top movies ranked by right-swipes. If nobody agreed, you still get the ranked list.

## Tech stack

| Layer | Choice |
|---|---|
| App | Next.js (App Router), TypeScript |
| Styling | Tailwind CSS with tokens from [DESIGN.md](./DESIGN.md) |
| Gestures | Pointer Events and CSS transforms/transitions |
| Backend | Neon Postgres, accessed through the Next.js server layer |
| Server logic | Next.js route handlers/server-side code (TMDB fetch, deck building, limit enforcement) |
| Match detection | Postgres function or trigger (server-side, atomic) |
| Movie data | [TMDB](https://www.themoviedb.org/) trending |

## Getting started

> The backend isn't wired up yet. These are the intended steps.

```bash
# Create the Next.js app
npx create-next-app@latest swipeflix
cd swipeflix

# Install the Neon serverless Postgres driver
npm install @neondatabase/serverless

# Run
npm run dev        # then open http://localhost:3000
```

### Environment

Create a `.env.local` file for the local Next.js server:

```
DATABASE_URL=postgresql://user:password@host/database?sslmode=require
TMDB_API_KEY=your-tmdb-key
```

`DATABASE_URL` and `TMDB_API_KEY` are server-only values. Do not prefix either with
`NEXT_PUBLIC_`, and never expose them to browser code.

## Planned structure

```
src/app/            Next.js App Router pages (home, lobby, game, results)
src/components/     Swipe card, flip card, player list
src/theme/          Design tokens and theme provider
src/lib/            Neon database client, queries, and server-side helpers
src/app/api/        Route handlers (create-game, start-game, votes, lobby state)
db/
  migrations/       Tables, constraints, and match-detection function
```

## Roadmap

- [ ] Scaffold Next.js app and Neon project
- [ ] Database schema, constraints, and server-side authorization
- [ ] Lobby: create, join by code, and active-player tracking
- [ ] Server route: build deck from TMDB trending
- [ ] Swipe card UI with flip, working with pointer, touch and mouse input
- [ ] Match detection and end-of-game logic
- [ ] Result screen
- [ ] Resolve open questions in CONTEXT.md (ties, backgrounding grace period, minimum players)

## Attribution

This product uses the TMDB API but is not endorsed or certified by TMDB. Movie data and images are provided by [TMDB](https://www.themoviedb.org/).

## License

Hobby project. License to be decided.
