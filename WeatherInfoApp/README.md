# Weatherly

Weatherly is a lightweight weather app that searches by city or uses the browser's current location. It is built with Node.js and the OpenWeatherMap API.

## Requirements

- Node.js 18 or newer
- An OpenWeatherMap API key

## Setup

1. Add your OpenWeatherMap API key to the `API_KEY` constant in `weather.js`.
2. Start the server:

   ```powershell
   node weather.js
   ```

3. Open `http://localhost:3000` in a browser.

To use another port:

```powershell
$env:PORT = "3001"
node weather.js
```

## Features

- City-name weather search
- Browser geolocation support
- Temperature, humidity, wind, pressure, and visibility
- Responsive weather dashboard
- Custom SVG favicon
