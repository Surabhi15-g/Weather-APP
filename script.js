// ---------- Replace with your OpenWeatherMap API key ----------
const apiKey = '838dff9aefd6440cf48ccb8e73d30143';
// --------------------------------------------------------------


document.getElementById("searchBtn").addEventListener("click", (event) => {
  event.preventDefault(); // stop reload
  const city = document.getElementById("cityInput").value;
  if (city) {
    getWeather(city);
  }
});

document.getElementById("geoBtn").addEventListener("click", (event) => {
  event.preventDefault(); // stop reload
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition((position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      getWeatherByCoords(lat, lon);
    });
  }
});

function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })
    .then((data) => {
      showWeather(data);
    })
    .catch((error) => {
      document.getElementById("weatherResult").innerHTML = `<p>${error.message}</p>`;
    });
}

function getWeatherByCoords(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      showWeather(data);
    });
}

function showWeather(data) {
  const weatherDiv = document.getElementById("weatherResult");
  weatherDiv.innerHTML = `
    <h2>${data.name}, ${data.sys.country}</h2>
    <p>🌡️ ${data.main.temp} °C</p>
    <p>🌥️ ${data.weather[0].description}</p>
    <p>💨 Wind: ${data.wind.speed} m/s</p>
  `;
}
