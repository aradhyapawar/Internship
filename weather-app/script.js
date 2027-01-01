const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const statusBox = document.getElementById("status");
const weatherContent = document.getElementById("weatherContent");
const locationBtn = document.getElementById("locationBtn");
const celsiusBtn = document.getElementById("celsiusBtn");
const fahrenheitBtn = document.getElementById("fahrenheitBtn");

let temperatureUnit = "celsius";
let latestWeather = null;
let latestPlace = null;

const weatherTypes = {
  0: ["Clear sky", "☀️"],
  1: ["Mainly clear", "🌤️"],
  2: ["Partly cloudy", "⛅"],
  3: ["Overcast", "☁️"],
  45: ["Fog", "🌫️"],
  48: ["Depositing rime fog", "🌫️"],
  51: ["Light drizzle", "🌦️"],
  53: ["Moderate drizzle", "🌦️"],
  55: ["Dense drizzle", "🌧️"],
  56: ["Freezing drizzle", "🌧️"],
  57: ["Heavy freezing drizzle", "🌧️"],
  61: ["Slight rain", "🌧️"],
  63: ["Moderate rain", "🌧️"],
  65: ["Heavy rain", "🌧️"],
  66: ["Freezing rain", "🌧️"],
  67: ["Heavy freezing rain", "🌧️"],
  71: ["Slight snow", "🌨️"],
  73: ["Moderate snow", "❄️"],
  75: ["Heavy snow", "❄️"],
  77: ["Snow grains", "🌨️"],
  80: ["Rain showers", "🌦️"],
  81: ["Moderate showers", "🌧️"],
  82: ["Violent showers", "⛈️"],
  85: ["Snow showers", "🌨️"],
  86: ["Heavy snow showers", "❄️"],
  95: ["Thunderstorm", "⛈️"],
  96: ["Thunderstorm with hail", "⛈️"],
  99: ["Heavy thunderstorm with hail", "⛈️"]
};

function weatherInfo(code) {
  return weatherTypes[code] || ["Weather conditions", "🌡️"];
}

function showStatus(message, isError = false) {
  statusBox.textContent = message;
  statusBox.classList.toggle("error", isError);
  statusBox.hidden = false;
}

async function findCity(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
  const response = await fetch(url);
  if (!response.ok) throw new Error("Could not search for this city.");
  const data = await response.json();
  if (!data.results || data.results.length === 0) {
    throw new Error("City not found. Check the spelling and try again.");
  }
  return data.results[0];
}

async function getWeather(place) {
  const params = new URLSearchParams({
    latitude: place.latitude,
    longitude: place.longitude,
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,cloud_cover,wind_speed_10m",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    timezone: "auto",
    forecast_days: "7"
  });
  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
  if (!response.ok) throw new Error("Weather data is temporarily unavailable.");
  return response.json();
}

function toFahrenheit(celsius) {
  return (celsius * 9 / 5) + 32;
}

function displayTemp(value, rounded = true) {
  const converted = temperatureUnit === "fahrenheit" ? toFahrenheit(value) : value;
  return `${Math.round(converted)}°`;
}

function renderWeather(place, data) {
  latestPlace = place;
  latestWeather = data;
  const current = data.current;
  const info = weatherInfo(current.weather_code);
  const unit = temperatureUnit === "celsius" ? "°C" : "°F";

  document.getElementById("locationName").textContent =
    [place.name, place.admin1, place.country].filter(Boolean).join(", ");
  document.getElementById("currentDate").textContent =
    new Date(current.time).toLocaleString(undefined, { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });
  document.getElementById("weatherEmoji").textContent = info[1];
  document.getElementById("currentTemp").textContent = Math.round(
    temperatureUnit === "fahrenheit" ? toFahrenheit(current.temperature_2m) : current.temperature_2m
  );
  document.getElementById("tempUnit").textContent = unit;
  document.getElementById("weatherDescription").textContent = info[0];
  document.getElementById("humidity").textContent = `${current.relative_humidity_2m}%`;
  document.getElementById("wind").textContent = `${Math.round(current.wind_speed_10m)} km/h`;
  document.getElementById("feelsLike").textContent = displayTemp(current.apparent_temperature);
  document.getElementById("cloudCover").textContent = `${current.cloud_cover}%`;

  const forecast = document.getElementById("forecast");
  forecast.innerHTML = "";
  data.daily.time.forEach((date, index) => {
    const dayInfo = weatherInfo(data.daily.weather_code[index]);
    const dayName = index === 0 ? "Today" : new Date(`${date}T12:00:00`).toLocaleDateString(undefined, { weekday: "short" });
    const card = document.createElement("article");
    card.className = "forecast-day";
    card.innerHTML = `
      <p class="day">${dayName}</p>
      <div class="icon">${dayInfo[1]}</div>
      <p class="high">${displayTemp(data.daily.temperature_2m_max[index])}</p>
      <p class="low">${displayTemp(data.daily.temperature_2m_min[index])}</p>
    `;
    forecast.appendChild(card);
  });

  statusBox.hidden = true;
  weatherContent.hidden = false;
}

async function loadCity(city) {
  try {
    showStatus(`Finding weather for ${city}...`);
    weatherContent.hidden = true;
    const place = await findCity(city);
    const data = await getWeather(place);
    renderWeather(place, data);
  } catch (error) {
    showStatus(error.message || "Something went wrong. Please try again.", true);
  }
}

searchForm.addEventListener("submit", event => {
  event.preventDefault();
  const city = cityInput.value.trim();
  if (city) loadCity(city);
});

locationBtn.addEventListener("click", () => {
  if (!navigator.geolocation) {
    showStatus("Your browser does not support location access.", true);
    return;
  }
  showStatus("Getting your location...");
  navigator.geolocation.getCurrentPosition(async position => {
    try {
      const place = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        name: "Your location",
        country: ""
      };
      const data = await getWeather(place);
      renderWeather(place, data);
    } catch (error) {
      showStatus(error.message || "Unable to load local weather.", true);
    }
  }, () => showStatus("Location access was denied. Search for a city instead.", true));
});

function setUnit(unit) {
  temperatureUnit = unit;
  celsiusBtn.classList.toggle("active", unit === "celsius");
  fahrenheitBtn.classList.toggle("active", unit === "fahrenheit");
  if (latestWeather && latestPlace) renderWeather(latestPlace, latestWeather);
}

celsiusBtn.addEventListener("click", () => setUnit("celsius"));
fahrenheitBtn.addEventListener("click", () => setUnit("fahrenheit"));

loadCity("Pune");
