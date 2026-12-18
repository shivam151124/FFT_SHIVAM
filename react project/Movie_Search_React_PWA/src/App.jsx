import { useEffect, useMemo, useRef, useState } from "react";
import demo from "./demo.json";
import "./App.css";

const read = (name, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(name)) ?? fallback;
  } catch {
    return fallback;
  }
};

const store = (name, value) => {
  try {
    localStorage.setItem(name, JSON.stringify(value));
  } catch {
    // The app remains usable when storage is unavailable.
  }
};

const genreOptions = ["All", "Action", "Adventure", "Drama", "Comedy", "Crime", "Sci-Fi", "Thriller"];
const languageOptions = ["All", "English", "Hindi", "Korean", "Spanish", "Japanese"];
const typeOptions = [
  { label: "All", value: "All" },
  { label: "Movies", value: "Movie" },
  { label: "Web Series", value: "Series" },
];

function Icon({ name, size = 20 }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5v.2h-4v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3v-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5V3h4v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.1v4h-.1a1.7 1.7 0 0 0-1.5 1Z" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    close: <><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>,
    download: <><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" /></>,
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function Poster({ movie, className = "" }) {
  return (
    <img
      className={className}
      src={movie.Poster && movie.Poster !== "N/A" ? movie.Poster : "icons/poster.png"}
      alt={`${movie.Title} poster`}
      loading="lazy"
      onError={(event) => {
        event.currentTarget.onerror = null;
        event.currentTarget.src = "icons/poster.png";
      }}
    />
  );
}

function Modal({ title, close, children, wide = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    const dialog = ref.current;
    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
      previous?.focus();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className={wide ? "modal modal--wide" : "modal"}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <button className="modal__close" type="button" onClick={close} aria-label="Close dialog">
        <Icon name="close" size={18} />
      </button>
      {children}
    </dialog>
  );
}

function SkeletonCard() {
  return (
    <div className="movie-card movie-card--skeleton" aria-hidden="true">
      <div className="movie-card__poster skeleton" />
      <div className="movie-card__body">
        <div className="skeleton skeleton--title" />
        <div className="skeleton skeleton--meta" />
      </div>
    </div>
  );
}

export default function App() {
  const [key, setKey] = useState(() => read("react-cine-key", ""));
  const [draftKey, setDraftKey] = useState(key);
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("");
  const [request, setRequest] = useState({
    q: "",
    y: "",
    page: 1,
    type: "All",
    language: "All",
  });
  const [movies, setMovies] = useState(demo);
  const [total, setTotal] = useState(demo.length);
  const [status, setStatus] = useState("Curated demo collection");
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [settings, setSettings] = useState(false);
  const [install, setInstall] = useState(null);
  const [online, setOnline] = useState(navigator.onLine);
  const [favorites, setFavorites] = useState(() => {
    const saved = read("react-cine-favorites", []);
    return Array.isArray(saved) ? saved : [];
  });
  const [showFavorites, setShowFavorites] = useState(false);
  const [activeGenre, setActiveGenre] = useState("All");
  const [activeLanguage, setActiveLanguage] = useState("All");
  const [activeType, setActiveType] = useState("All");

  const favoriteIds = useMemo(
    () => new Set(favorites.map((movie) => movie.imdbID)),
    [favorites],
  );

  const visibleMovies = useMemo(() => {
    const source = showFavorites ? favorites : movies;
    return source.filter((movie) => {
      const genreMatch =
        activeGenre === "All" ||
        (movie.Genre || "").toLowerCase().includes(activeGenre.toLowerCase());
      const languageMatch =
        activeLanguage === "All" ||
        (movie.Language || "English")
          .toLowerCase()
          .includes(activeLanguage.toLowerCase());
      const typeMatch =
        activeType === "All" ||
        (movie.Type || "Movie").toLowerCase() === activeType.toLowerCase();
      return genreMatch && languageMatch && typeMatch;
    });
  }, [activeGenre, activeLanguage, activeType, favorites, movies, showFavorites]);

  useEffect(() => {
    const change = () => setOnline(navigator.onLine);
    const offer = (event) => {
      event.preventDefault();
      setInstall(event);
    };
    const installed = () => setInstall(null);
    window.addEventListener("online", change);
    window.addEventListener("offline", change);
    window.addEventListener("beforeinstallprompt", offer);
    window.addEventListener("appinstalled", installed);
    return () => {
      window.removeEventListener("online", change);
      window.removeEventListener("offline", change);
      window.removeEventListener("beforeinstallprompt", offer);
      window.removeEventListener("appinstalled", installed);
    };
  }, []);

  useEffect(() => {
    store("react-cine-favorites", favorites);
  }, [favorites]);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const cacheId = JSON.stringify(request);
    const timer = setTimeout(() => controller.abort("timeout"), 15000);

    async function api(params) {
      const url = new URL("https://www.omdbapi.com/");
      url.search = new URLSearchParams({ apikey: key, ...params });
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw new Error(`Movie service error: ${response.status}`);
      const data = await response.json();
      if (data.Response === "False") throw new Error(data.Error);
      return data;
    }

    async function load() {
      if (!key) {
        const normalized = request.q.toLowerCase();
        const found = demo.filter((movie) => {
          const haystack = `${movie.Title} ${movie.Genre}`.toLowerCase();
          const titleMatch =
            !normalized ||
            haystack.includes(normalized) ||
            (normalized === "batman" && movie.Title === "The Dark Knight");
          const typeMatch =
            request.type === "All" ||
            (movie.Type || "Movie").toLowerCase() === request.type.toLowerCase();
          const languageMatch =
            request.language === "All" ||
            (movie.Language || "English").toLowerCase() ===
              request.language.toLowerCase();
          return (
            titleMatch &&
            (!request.y || movie.Year === request.y) &&
            typeMatch &&
            languageMatch
          );
        });
        if (active) {
          setMovies(found);
          setTotal(found.length);
          setLoading(false);
          setStatus(
            found.length
              ? "Curated demo collection · Add your OMDb key for live search."
              : "No demo movies found. Try Inception or connect your OMDb key.",
          );
        }
        return;
      }

      if (active) {
        setLoading(true);
        setStatus("Finding the perfect movie…");
      }
      try {
        const mediaType =
          request.type === "Series"
            ? "series"
            : request.type === "Movie"
              ? "movie"
              : undefined;
        const data = await api({
          s: request.q || "Batman",
          page: request.page,
          ...(mediaType ? { type: mediaType } : {}),
          ...(request.y ? { y: request.y } : {}),
        });
        const detailedResults = await Promise.all(
          data.Search.map(async (movie) => {
            try {
              return await api({ i: movie.imdbID, plot: "full" });
            } catch {
              return movie;
            }
          }),
        );
        const results =
          request.language === "All"
            ? detailedResults
            : detailedResults.filter((movie) =>
                (movie.Language || "")
                  .toLowerCase()
                  .includes(request.language.toLowerCase()),
              );
        if (!active) return;
        setMovies(results);
        setTotal(Number(data.totalResults));
        setStatus(`${results.length} matching titles found`);
        const cache = read("react-cine-cache", {});
        cache[cacheId] = { movies: results, total: Number(data.totalResults) };
        store("react-cine-cache", Object.fromEntries(Object.entries(cache).slice(-20)));
      } catch (error) {
        if (!active) return;
        const cached = read("react-cine-cache", {})[cacheId];
        setMovies(cached?.movies || []);
        setTotal(cached?.total || 0);
        setStatus(
          cached
            ? "Offline or refresh failed · Showing saved results."
            : controller.signal.reason === "timeout"
              ? "Request timed out. Please try again."
              : error.message,
        );
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, [key, request]);

  function search(event) {
    event.preventDefault();
    setShowFavorites(false);
    setActiveGenre("All");
    setRequest({
      q: query.trim(),
      y: year,
      page: 1,
      type: activeType,
      language: activeLanguage,
    });
  }

  function runQuickSearch(value) {
    setQuery(value);
    setShowFavorites(false);
    setActiveGenre("All");
    setRequest({
      q: value,
      y: year,
      page: 1,
      type: activeType,
      language: activeLanguage,
    });
  }

  function saveKey(event) {
    event.preventDefault();
    const value = draftKey.trim();
    store("react-cine-key", value);
    setKey(value);
    setRequest({
      q: query.trim(),
      y: year,
      page: 1,
      type: activeType,
      language: activeLanguage,
    });
    setSettings(false);
  }

  function clearKey() {
    store("react-cine-key", "");
    setKey("");
    setDraftKey("");
    setRequest({
      q: query.trim(),
      y: year,
      page: 1,
      type: activeType,
      language: activeLanguage,
    });
    setSettings(false);
  }

  function setTypeFilter(value) {
    setActiveType(value);
    setShowFavorites(false);
    setRequest((current) => ({ ...current, type: value, page: 1 }));
  }

  function setLanguageFilter(value) {
    setActiveLanguage(value);
    setShowFavorites(false);
    setRequest((current) => ({ ...current, language: value, page: 1 }));
  }

  function toggleFavorite(movie) {
    setFavorites((current) =>
      current.some((item) => item.imdbID === movie.imdbID)
        ? current.filter((item) => item.imdbID !== movie.imdbID)
        : [...current, movie],
    );
  }

  const featured = demo[0];
  const collectionTitle = showFavorites
    ? "My watchlist"
    : request.q
      ? `Results for “${request.q}”`
      : activeType === "Series"
        ? "Trending web series"
        : activeType === "Movie"
          ? "Movies for you"
          : "Explore movies & web series";

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="CineScope home">
          <span className="brand__mark">C</span>
          <span>Cine<span>Scope</span></span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <button
            className={activeType === "Movie" ? "nav-button nav-button--active" : "nav-button"}
            type="button"
            onClick={() => setTypeFilter("Movie")}
          >
            Movies
          </button>
          <button
            className={activeType === "Series" ? "nav-button nav-button--active" : "nav-button"}
            type="button"
            onClick={() => setTypeFilter("Series")}
          >
            Web Series
          </button>
          <button
            className={showFavorites ? "nav-button nav-button--active" : "nav-button"}
            type="button"
            onClick={() => {
              setShowFavorites((value) => !value);
              setActiveGenre("All");
            }}
          >
            <Icon name="heart" size={17} />
            Watchlist
            {favorites.length > 0 && <span className="count">{favorites.length}</span>}
          </button>
        </nav>
        <div className="header-actions">
          {!online && <span className="offline">Offline</span>}
          {install && (
            <button
              className="icon-button install-button"
              type="button"
              onClick={async () => {
                await install.prompt();
                setInstall(null);
              }}
            >
              <Icon name="download" size={18} />
              <span>Install</span>
            </button>
          )}
          <button
            className="icon-button"
            type="button"
            onClick={() => {
              setDraftKey(key);
              setSettings(true);
            }}
            aria-label="API settings"
          >
            <Icon name="settings" size={19} />
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero" id="discover">
          <div className="hero__copy">
            <span className="eyebrow"><i /> Your next favorite is here</span>
            <h1>Stories worth <em>watching.</em></h1>
            <p>
              Discover iconic films, explore rich details, and keep the movies
              you love in one beautiful watchlist.
            </p>
            <form className="search-bar" onSubmit={search}>
              <label className="sr" htmlFor="query">Movie title</label>
              <Icon name="search" size={21} />
              <input
                id="query"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search movies, actors or genres..."
                required
                minLength={2}
              />
              <label className="sr" htmlFor="year">Release year</label>
              <input
                className="year-input"
                id="year"
                type="number"
                min="1888"
                max="2100"
                value={year}
                onChange={(event) => setYear(event.target.value)}
                placeholder="Year"
              />
              <button type="submit" disabled={loading}>
                {loading ? "Searching…" : "Explore"}
                {!loading && <Icon name="arrow" size={18} />}
              </button>
            </form>
            <div className="quick-search">
              <span>Popular:</span>
              {["Dangal", "Sacred Games", "Parasite"].map((value) => (
                <button key={value} type="button" onClick={() => runQuickSearch(value)}>
                  {value}
                </button>
              ))}
            </div>
          </div>

          <article className="featured">
            <Poster movie={featured} className="featured__poster" />
            <div className="featured__shade" />
            <div className="featured__content">
              <span className="featured__label">Featured today</span>
              <h2>{featured.Title}</h2>
              <div className="featured__meta">
                <span>{featured.Year}</span>
                <span>★ {featured.imdbRating}</span>
                <span>{featured.Runtime}</span>
              </div>
              <p>{featured.Plot}</p>
              <button type="button" onClick={() => setSelected(featured)}>
                View details <Icon name="arrow" size={18} />
              </button>
            </div>
          </article>
        </section>

        <section className="collection" id="collection">
          <div className="section-heading">
            <div>
              <span className="eyebrow"><i /> Curated for you</span>
              <h2>{collectionTitle}</h2>
              <p role="status" aria-live="polite">{status}</p>
            </div>
            <div className="filter-panel">
              <div className="filter-group" aria-label="Filter by content type">
                <span>Type</span>
                <div>
                  {typeOptions.map((type) => (
                    <button
                      key={type.value}
                      type="button"
                      className={activeType === type.value ? "filter filter--active" : "filter"}
                      onClick={() => setTypeFilter(type.value)}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="filter-group" aria-label="Filter by language">
                <span>Language</span>
                <div>
                  {languageOptions.map((language) => (
                    <button
                      key={language}
                      type="button"
                      className={activeLanguage === language ? "filter filter--active" : "filter"}
                      onClick={() => setLanguageFilter(language)}
                    >
                      {language}
                    </button>
                  ))}
                </div>
              </div>
              <div className="filter-group" aria-label="Filter by genre">
                <span>Genre</span>
                <div>
                  {genreOptions.map((genre) => (
                    <button
                      key={genre}
                      type="button"
                      className={activeGenre === genre ? "filter filter--active" : "filter"}
                      onClick={() => setActiveGenre(genre)}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="movie-grid" aria-busy={loading}>
            {loading
              ? Array.from({ length: 8 }, (_, index) => <SkeletonCard key={index} />)
              : visibleMovies.map((movie) => (
                  <article className="movie-card" key={movie.imdbID}>
                    <button
                      className="movie-card__poster-button"
                      type="button"
                      onClick={() => setSelected(movie)}
                      aria-label={`View details for ${movie.Title}`}
                    >
                      <Poster movie={movie} className="movie-card__poster" />
                      <span className="movie-card__rating">★ {movie.imdbRating || "N/A"}</span>
                      <span className="movie-card__type">
                        {movie.Type === "Series" ? "Web Series" : "Movie"}
                      </span>
                    </button>
                    <button
                      className={favoriteIds.has(movie.imdbID) ? "favorite favorite--active" : "favorite"}
                      type="button"
                      onClick={() => toggleFavorite(movie)}
                      aria-label={
                        favoriteIds.has(movie.imdbID)
                          ? `Remove ${movie.Title} from watchlist`
                          : `Add ${movie.Title} to watchlist`
                      }
                    >
                      <Icon name="heart" size={18} />
                    </button>
                    <div className="movie-card__body">
                      <span>
                        {movie.Year} · {movie.Language || "English"} · {movie.Genre?.split(",")[0] || "Drama"}
                      </span>
                      <h3>{movie.Title}</h3>
                      <button type="button" onClick={() => setSelected(movie)}>
                        View details <Icon name="arrow" size={15} />
                      </button>
                    </div>
                  </article>
                ))}
          </div>

          {!loading && visibleMovies.length === 0 && (
            <div className="empty-state">
              <div><Icon name={showFavorites ? "heart" : "search"} size={28} /></div>
              <h3>{showFavorites ? "Your watchlist is waiting" : "No movies found"}</h3>
              <p>
                {showFavorites
                  ? "Tap the heart on any movie to save it here."
                  : "Try a different title, year or genre."}
              </p>
              {showFavorites && (
                <button type="button" onClick={() => setShowFavorites(false)}>
                  Browse movies
                </button>
              )}
            </div>
          )}

          {!loading && key && total > 10 && !showFavorites && (
            <nav className="pagination" aria-label="Search pages">
              {request.page > 1 && (
                <button type="button" onClick={() => setRequest((r) => ({ ...r, page: r.page - 1 }))}>
                  ← Previous
                </button>
              )}
              <span>Page {request.page} · {total} results</span>
              {request.page * 10 < total && (
                <button type="button" onClick={() => setRequest((r) => ({ ...r, page: r.page + 1 }))}>
                  Next →
                </button>
              )}
            </nav>
          )}
        </section>
      </main>

      <footer>
        <a className="brand brand--footer" href="#top">
          <span className="brand__mark">C</span>
          <span>Cine<span>Scope</span></span>
        </a>
        <p>Made for movie lovers. Movie data by OMDb.</p>
        <span>React PWA · 2026</span>
      </footer>

      {settings && (
        <Modal title="API settings" close={() => setSettings(false)}>
          <span className="modal__eyebrow">Live movie search</span>
          <h2>Connect OMDb</h2>
          <p className="modal__lead">Add your own API key to unlock live search and detailed movie data.</p>
          <a className="text-link" href="https://www.omdbapi.com/apikey.aspx" target="_blank" rel="noopener noreferrer">
            Get a free OMDb API key ↗
          </a>
          <form className="key-form" onSubmit={saveKey}>
            <label htmlFor="api-key">API key</label>
            <input
              id="api-key"
              type="password"
              value={draftKey}
              onChange={(event) => setDraftKey(event.target.value)}
              autoComplete="off"
              placeholder="Paste your key"
            />
            <div>
              <button type="submit">Save key</button>
              {key && (
                <button className="button-secondary" type="button" onClick={clearKey}>
                  Clear key
                </button>
              )}
            </div>
          </form>
          <p className="privacy-note">Your key stays in this browser and is sent directly to OMDb.</p>
        </Modal>
      )}

      {selected && (
        <Modal title={selected.Title} close={() => setSelected(null)} wide>
          <div className="movie-detail">
            <div className="movie-detail__poster">
              <Poster movie={selected} />
              <span>★ {selected.imdbRating || "N/A"} / 10</span>
            </div>
            <div className="movie-detail__content">
              <span className="modal__eyebrow">{selected.Genre || "Movie"}</span>
              <h2>{selected.Title}</h2>
              <div className="movie-detail__meta">
                <span>{selected.Year}</span>
                <span>{selected.Runtime || "N/A"}</span>
                <span>{selected.Rated || "Not rated"}</span>
              </div>
              <p className="movie-detail__plot">{selected.Plot || "Details unavailable."}</p>
              <dl>
                <div><dt>Director</dt><dd>{selected.Director || "N/A"}</dd></div>
                <div><dt>Cast</dt><dd>{selected.Actors || "N/A"}</dd></div>
                <div><dt>Language</dt><dd>{selected.Language || "English"}</dd></div>
                <div><dt>Format</dt><dd>{selected.Type === "Series" ? "Web Series" : "Movie"}</dd></div>
              </dl>
              <button
                className={favoriteIds.has(selected.imdbID) ? "detail-favorite detail-favorite--active" : "detail-favorite"}
                type="button"
                onClick={() => toggleFavorite(selected)}
              >
                <Icon name="heart" size={18} />
                {favoriteIds.has(selected.imdbID) ? "In your watchlist" : "Add to watchlist"}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}
