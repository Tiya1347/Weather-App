const API_KEY = "cbb7330263306d1bf6c459549b981e6c";
const WEATHER_URL = "https://api.openweathermap.org/data/2.5/weather";
const FORECAST_URL = "https://api.openweathermap.org/data/2.5/forecast";

// Current Weather
function getWeather() {
  const city = document.getElementById("city").value;

  if (!city) {
    alert("Enter city name");
    return;
  }

  fetch(`${WEATHER_URL}?q=${city}&appid=${API_KEY}&units=metric`)
    .then(res => {
      if (!res.ok) throw new Error("City not found");
      return res.json();
    })
    .then(data => {
      document.getElementById("result").innerHTML = `
        <h3>${data.name}, ${data.sys.country}</h3>
        <p>🌡 ${data.main.temp} °C</p>
        <p>☁ ${data.weather[0].main}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
      `;
      localStorage.setItem("lastCity", city);
      getForecast(city);
    })
    .catch(err => {
      document.getElementById("result").innerHTML =
        `<p style="color:red;">${err.message}</p>`;
    });
}

// 5-Day Forecast
function getForecast(city) {
  fetch(`${FORECAST_URL}?q=${city}&appid=${API_KEY}&units=metric`)
    .then(res => res.json())
    .then(data => {
      let html = "";
      for (let i = 0; i < data.list.length; i += 8) {
        let day = data.list[i];
        html += `
          <div class="card">
            <p>${day.dt_txt.split(" ")[0]}</p>
            <p>${day.main.temp}°C</p>
            <p>${day.weather[0].main}</p>
          </div>
        `;
      }
      document.getElementById("forecast").innerHTML = html;
    });
}

// Modify city
function modifyCity() {
  const last = localStorage.getItem("lastCity");
  const city = prompt("Enter city", last || "");
  if (city) {
    document.getElementById("city").value = city;
    getWeather();
  }
}

// Dark Mode
function toggleDark() {
  document.body.classList.toggle("dark");
}

// Auto load last city
window.onload = () => {
  const city = localStorage.getItem("lastCity");
  if (city) {
    document.getElementById("city").value = city;
    getWeather();
  }
};
