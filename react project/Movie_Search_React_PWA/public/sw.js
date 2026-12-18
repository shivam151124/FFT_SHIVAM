const CACHE = "react-cinescope-v2";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/poster.png",
  "./posters/inception.jpg",
  "./posters/interstellar.jpg",
  "./posters/dark-knight.jpg",
  "./posters/avengers.jpg",
  "./posters/dangal.jpg",
  "./posters/three-idiots.jpg",
  "./posters/rrr.jpg",
  "./posters/kantara.jpg",
  "./posters/parasite.jpg",
  "./posters/spirited-away.jpg",
  "./posters/sacred-games.jpg",
  "./posters/family-man.jpg",
  "./posters/mirzapur.jpg",
  "./posters/money-heist.jpg",
  "./posters/squid-game.jpg",
  "./posters/stranger-things.jpg",
  "./posters/dark.jpg",
  "./posters/alice-borderland.jpg",
  "./posters/wednesday.jpg",
  "./posters/narcos.jpg",
];
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then(async (cache) => {
        await cache.addAll(SHELL);
        const response = await fetch("./index.html");
        const html = await response.text();
        const paths = [
          ...html.matchAll(/(?:src|href)="([^" ]+\.(?:js|css))"/g),
        ].map((match) => match[1]);
        await cache.addAll(paths);
      })
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith("react-cinescope-") && k !== CACHE)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});
self.addEventListener("fetch", (event) => {
  if (
    event.request.method !== "GET" ||
    new URL(event.request.url).origin !== self.location.origin
  )
    return;
  event.respondWith(
    caches
      .match(event.request)
      .then(
        (cached) =>
          cached ||
          fetch(event.request).catch(() =>
            event.request.mode === "navigate"
              ? caches.match("./index.html")
              : Response.error(),
          ),
      ),
  );
});
