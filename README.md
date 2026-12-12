# 03-react-movies

Advanced Front-End Engineering with React, module 2: forms and effects.

- `App`: `movies`, `isLoading`, `isError` and `selectedMovie` state, search
  handler
- `SearchBar`: search form with Form Actions, toast on an empty query
- `MovieGrid`: movie cards with posters, click opens the modal
- `Loader`, `ErrorMessage`: shown instead of the grid while loading or on error
- `MovieModal`: movie details in a portal, closes on the button, Escape and
  backdrop click
- `src/services/movieService.ts`: `fetchMovies` with axios and the TMDB token
- `src/types/movie.ts`: `Movie` interface

Copy `.env.example` to `.env` and set `VITE_TMDB_TOKEN` to your TMDB API Read
Access Token, then run `npm install` and `npm run dev`.
