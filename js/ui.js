class WeatherUI {
    constructor() {
        this.currentWeather = document.getElementById("currentWeather");
        this.forecast = document.getElementById("forecast");
        this.unit = "C";
    }

    showCurrent(data) {
        this.currentWeather.innerHTML = `
            <div class="card">
                <h2>${data.name}, ${data.sys.country}</h2>
                <h3>${Math.round(data.main.temp)}°C</h3>
                <p>${data.weather[0].description}</p>
                <p>Humidity: ${data.main.humidity}%</p>
                <p>Wind: ${data.wind.speed} m/s</p>
            </div>
        `;
    }

    showError(msg) {
        this.currentWeather.innerHTML = `<p class="error">${msg}</p>`;
        this.forecast.innerHTML = "";
    }
}
export const weatherUI = new WeatherUI();
