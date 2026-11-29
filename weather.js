const weatherButton = document.querySelector("#weather-refresh");

if (weatherButton) {
    const weatherStatus = document.querySelector("#weather-status");
    const weatherDetails = document.querySelector("#weather-details");
    const temperature = document.querySelector("#weather-temperature");
    const wind = document.querySelector("#weather-wind");
    const updated = document.querySelector("#weather-updated");
    // Huron, Henderson County, TN. Coordinates from the USGS GNIS entry 1288774.
    const weatherUrl = "https://api.open-meteo.com/v1/forecast?latitude=35.5881278&longitude=-88.532273&current=temperature_2m,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph&timeformat=unixtime&timezone=America%2FChicago";
    let loading = false;

    async function loadWeather() {
        if (loading) return;
        loading = true;
        // Keep the button focusable while preventing duplicate requests.
        weatherButton.setAttribute("aria-disabled", "true");
        weatherStatus.textContent = "Loading weather for Huron, Tennessee…";
        weatherDetails.hidden = true;
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 10000);

        try {
            const response = await fetch(weatherUrl, { signal: controller.signal, cache: "no-store" });
            if (!response.ok) throw new Error("Weather request failed.");
            const data = await response.json();
            const current = data.current;
            if (!current || !Number.isFinite(current.temperature_2m) ||
                !Number.isFinite(current.wind_speed_10m) || !Number.isFinite(current.time)) {
                throw new Error("Incomplete weather data.");
            }
            const time = new Date(current.time * 1000);
            if (Number.isNaN(time.getTime())) throw new Error("Invalid weather time.");
            const localTime = new Intl.DateTimeFormat("en-US", {
                timeZone: "America/Chicago", month: "short", day: "numeric",
                hour: "numeric", minute: "2-digit", timeZoneName: "short"
            }).format(time);
            temperature.textContent = `${Math.round(current.temperature_2m)} °F`;
            wind.textContent = `Wind: ${Math.round(current.wind_speed_10m)} mph`;
            updated.textContent = `Conditions as of ${localTime}.`;
            weatherDetails.hidden = false;
            weatherStatus.textContent = `Weather loaded for Huron, Tennessee: ${temperature.textContent}, ${wind.textContent.toLowerCase()}.`;
        } catch {
            weatherStatus.textContent = "Weather unavailable. Please try again using Refresh weather.";
        } finally {
            clearTimeout(timeout);
            loading = false;
            weatherButton.removeAttribute("aria-disabled");
        }
    }

    weatherButton.hidden = false;
    weatherButton.addEventListener("click", loadWeather);
    loadWeather();
}
