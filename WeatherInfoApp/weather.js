


const http = require("http");
const fs = require("fs");

const PORT = process.env.PORT || 3000;
const API_KEY = "769d852017655a3afc812bf5b9137f84";

const browserJS = `
document.getElementById("weatherForm").addEventListener("submit", function(event) {
    event.preventDefault();

    var city = document.getElementById("city").value;
    getWeather("city=" + encodeURIComponent(city));
});

document.getElementById("locationBtn").addEventListener("click", function() {

    if (navigator.geolocation) {
        document.getElementById("message").innerHTML =
            "Fetching your current location...";

        navigator.geolocation.getCurrentPosition(function(position) {
            var lat = position.coords.latitude;
            var lon = position.coords.longitude;

            getWeather("lat=" + lat + "&lon=" + lon);

        }, function() {
            document.getElementById("message").innerHTML =
                "Please allow location permission.";
        });
    } else {
        document.getElementById("message").innerHTML =
            "Location is not supported by your browser.";
    }
});

function getWeather(params) {
    fetch("/api/weather?" + params)
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            if (data.cod != 200) {
                document.getElementById("message").innerHTML =
                    data.message || "Weather not found.";
                return;
            }

            document.getElementById("cityName").innerHTML = data.name;
            document.getElementById("temperature").innerHTML =
                Math.round(data.main.temp) + "°C";
            document.getElementById("condition").innerHTML =
                data.weather[0].main;
            document.getElementById("description").innerHTML =
                data.weather[0].description;
            document.getElementById("feels").innerHTML =
                "Feels like " + Math.round(data.main.feels_like) + "°C";
            document.getElementById("humidity").innerHTML =
                data.main.humidity + "%";
            document.getElementById("wind").innerHTML =
                data.wind.speed + " m/s";
            document.getElementById("pressure").innerHTML =
                data.main.pressure + " hPa";
            document.getElementById("visibility").innerHTML =
                (data.visibility / 1000).toFixed(1) + " km";

            document.getElementById("icon").src =
                "https://openweathermap.org/img/wn/" +
                data.weather[0].icon + "@2x.png";

            document.getElementById("weather").classList.remove("hidden");
            document.getElementById("message").innerHTML = "";
        })
        .catch(function() {
            document.getElementById("message").innerHTML =
                "Unable to fetch weather.";
        });
}
`;

const server = http.createServer(function(req, res) {
    const url = new URL(req.url, "http://localhost:3000");

    if (url.pathname === "/") {
        fs.readFile("Weatherinfo.html", function(err, data) {
            if (err) {
                res.end("HTML file not found");
            } else {
                res.writeHead(200, {"Content-Type": "text/html"});
                res.end(data);
            }
        });
    }

    else if (url.pathname === "/style.css") {
        fs.readFile("style.css", function(err, data) {
            if (err) {
                res.end("CSS file not found");
            } else {
                res.writeHead(200, {"Content-Type": "text/css"});
                res.end(data);
            }
        });
    }

    else if (url.pathname === "/favicon.svg") {
        fs.readFile("favicon.svg", function(err, data) {
            if (err) {
                res.writeHead(404);
                res.end("Favicon not found");
            } else {
                res.writeHead(200, {
                    "Content-Type": "image/svg+xml",
                    "Cache-Control": "no-cache"
                });
                res.end(data);
            }
        });
    }

    else if (url.pathname === "/weather.js") {
        res.writeHead(200, {"Content-Type": "application/javascript"});
        res.end(browserJS);
    }

    else if (url.pathname === "/api/weather") {
        var city = url.searchParams.get("city");
        var lat = url.searchParams.get("lat");
        var lon = url.searchParams.get("lon");
        var apiURL = "";

        if (lat !== null && lon !== null) {
            apiURL = "https://api.openweathermap.org/data/2.5/weather?lat="
                + lat + "&lon=" + lon
                + "&appid=" + API_KEY + "&units=metric";
        } else if (city) {
            apiURL = "https://api.openweathermap.org/data/2.5/weather?q="
                + encodeURIComponent(city)
                + "&appid=" + API_KEY + "&units=metric";
        } else {
            res.writeHead(400, {"Content-Type": "application/json"});
            res.end(JSON.stringify({message: "Enter a city or use location."}));
            return;
        }

        fetch(apiURL)
            .then(function(response) {
                return response.text().then(function(data) {
                    res.writeHead(response.status, {
                        "Content-Type": "application/json"
                    });
                    res.end(data);
                });
            })
            .catch(function() {
                res.writeHead(500, {"Content-Type": "application/json"});
                res.end(JSON.stringify({message: "Weather API error."}));
            });
    }

    else {
        res.writeHead(404);
        res.end("Page not found");
    }
});

server.listen(PORT, function() {
    console.log("Weather app running at http://localhost:" + PORT);
});
