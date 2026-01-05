import { CONFIG } from "./config.js";
import { weatherUI } from "./ui.js";

export async function getWeather(city) {
    try {
        const url = `${CONFIG.BASE_URL}/weather?q=${city}&appid=${CONFIG.API_KEY}&units=metric`;
        console.log(url);

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found or Invalid API Key");
        }

        const data = await response.json();
        weatherUI.showCurrent(data);

    } catch (error) {
        weatherUI.showError(error.message);
    }
}
