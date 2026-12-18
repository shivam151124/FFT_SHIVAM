# CineScope

<div align="center">

<img src="public/icons/icon-512.png" alt="CineScope app icon" width="180">

**A cinematic movie and web-series discovery platform built with React + Vite**

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![PWA](https://img.shields.io/badge/PWA-Ready-5A0FC8)](https://web.dev/progressive-web-apps/)
[![OMDb](https://img.shields.io/badge/Data-OMDb-orange)](https://www.omdbapi.com/)

</div>

## About

CineScope is a Netflix-inspired discovery experience for movies and web series.
It includes a curated multilingual demo catalog, live OMDb search, content
filters, a persistent watchlist, detailed movie modals, offline caching and
installable PWA support.

## Features

- Movies and web series in one polished catalog
- English, Hindi, Korean, Spanish and Japanese titles
- Genre, language and content-type filters
- Live movie/search data through OMDb
- Persistent watchlist using browser local storage
- Detailed title information and ratings
- Loading skeletons, empty states and offline feedback
- Responsive desktop and mobile layouts
- Installable PWA with service-worker caching
- Keyboard-friendly controls and accessible native dialogs

## Quick Start

**Requirements:** Node.js 18+ (Node.js 20 LTS recommended)

```bash
npm install
npm run dev
```

Open the local URL shown by Vite, usually:

```text
http://127.0.0.1:5173
```

## Production / PWA Test

```bash
npm run build
npm run preview
```

Open the preview URL, usually:

```text
http://127.0.0.1:4173
```

The service worker only runs in production builds. Visit once online and reload
before testing offline mode. Hosted deployments require HTTPS for full PWA
installation support.

## Live OMDb Search

1. Request a key from the [OMDb API](https://www.omdbapi.com/apikey.aspx).
2. Activate it through the email sent by OMDb.
3. Open **API settings** in CineScope.
4. Paste the key and select **Save key**.

The key is stored only in this browser and is sent directly to OMDb. Clear the
key from API settings to return to demo mode.

> OMDb limits apply to every account. One result page can make up to 11 API
> requests. For production credential management, use a backend proxy.

## Demo Catalog

Demo mode includes:

| Content | Languages |
| --- | --- |
| Movies | English, Hindi, Korean, Japanese |
| Web series | English, Hindi, Korean, Spanish, Japanese |

All 20 demo titles have a bundled local poster. The fallback poster is still
used if a live OMDb image cannot be loaded.

## Image Gallery

All demo posters and app assets currently included in `public/` are shown below.

### Movie & Web-Series Posters

<table>
  <tr>
    <td align="center"><img src="public/posters/inception.jpg" alt="Inception poster" width="170"><br><strong>Inception</strong></td>
    <td align="center"><img src="public/posters/interstellar.jpg" alt="Interstellar poster" width="170"><br><strong>Interstellar</strong></td>
    <td align="center"><img src="public/posters/dark-knight.jpg" alt="The Dark Knight poster" width="170"><br><strong>The Dark Knight</strong></td>
    <td align="center"><img src="public/posters/avengers.jpg" alt="The Avengers poster" width="170"><br><strong>The Avengers</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="public/posters/dangal.jpg" alt="Dangal poster" width="170"><br><strong>Dangal</strong></td>
    <td align="center"><img src="public/posters/three-idiots.jpg" alt="3 Idiots poster" width="170"><br><strong>3 Idiots</strong></td>
    <td align="center"><img src="public/posters/rrr.jpg" alt="RRR poster" width="170"><br><strong>RRR</strong></td>
    <td align="center"><img src="public/posters/kantara.jpg" alt="Kantara poster" width="170"><br><strong>Kantara</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="public/posters/parasite.jpg" alt="Parasite poster" width="170"><br><strong>Parasite</strong></td>
    <td align="center"><img src="public/posters/spirited-away.jpg" alt="Spirited Away poster" width="170"><br><strong>Spirited Away</strong></td>
    <td align="center"><img src="public/posters/sacred-games.jpg" alt="Sacred Games poster" width="170"><br><strong>Sacred Games</strong></td>
    <td align="center"><img src="public/posters/family-man.jpg" alt="The Family Man poster" width="170"><br><strong>The Family Man</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="public/posters/mirzapur.jpg" alt="Mirzapur poster" width="170"><br><strong>Mirzapur</strong></td>
    <td align="center"><img src="public/posters/money-heist.jpg" alt="Money Heist poster" width="170"><br><strong>Money Heist</strong></td>
    <td align="center"><img src="public/posters/squid-game.jpg" alt="Squid Game poster" width="170"><br><strong>Squid Game</strong></td>
    <td align="center"><img src="public/posters/stranger-things.jpg" alt="Stranger Things poster" width="170"><br><strong>Stranger Things</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="public/posters/dark.jpg" alt="Dark poster" width="170"><br><strong>Dark</strong></td>
    <td align="center"><img src="public/posters/alice-borderland.jpg" alt="Alice in Borderland poster" width="170"><br><strong>Alice in Borderland</strong></td>
    <td align="center"><img src="public/posters/wednesday.jpg" alt="Wednesday poster" width="170"><br><strong>Wednesday</strong></td>
    <td align="center"><img src="public/posters/narcos.jpg" alt="Narcos poster" width="170"><br><strong>Narcos</strong></td>
  </tr>
</table>

### App Icons and Fallback Poster

<table>
  <tr>
    <td align="center">
      <img src="public/icons/icon-192.png" alt="CineScope 192px icon" width="150"><br>
      <strong>App Icon · 192×192</strong>
    </td>
    <td align="center">
      <img src="public/icons/icon-512.png" alt="CineScope 512px icon" width="180"><br>
      <strong>App Icon · 512×512</strong>
    </td>
    <td align="center">
      <img src="public/icons/poster.png" alt="Fallback poster" width="150"><br>
      <strong>Fallback Poster</strong>
    </td>
  </tr>
</table>

## Project Structure

```text
src/
├── App.jsx         # UI, search, filters, watchlist and dialogs
├── App.css         # Responsive cinematic styling
├── demo.json       # Multilingual demo movie/series catalog
└── main.jsx        # React entry point and PWA registration

public/
├── icons/
│   ├── icon-192.png
│   ├── icon-512.png
│   └── poster.png
├── posters/
│   ├── avengers.jpg
│   ├── dark-knight.jpg
│   ├── inception.jpg
│   └── interstellar.jpg
├── manifest.webmanifest
└── sw.js
```

## React Implementation

- `useState`, `useEffect`, `useMemo` and `useRef`
- Controlled search and API settings forms
- Cancellable asynchronous OMDb requests
- Cached search pages in local storage
- Persistent favorites/watchlist
- Keyed movie cards and reusable poster/modal components
- Native accessible dialogs
- Responsive CSS with reduced-motion support

## Offline Behavior

- App shell and demo assets are cached by the service worker
- The latest 20 search result pages are saved in local storage
- Previously loaded searches remain available offline
- Live remote posters fall back to the bundled placeholder

## Poster Credits

Local educational demo poster images are sourced from TMDB's image CDN
(image.tmdb.org). Movie artwork remains the property of its respective rights
holders. CineScope has no affiliation with TMDB or OMDb.

The app uses OMDb for live data and is not endorsed by OMDb or TMDB.
