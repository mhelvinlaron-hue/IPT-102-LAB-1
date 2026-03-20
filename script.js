// 🔑 Replace with your OpenWeatherMap API key
const apiKey = "0ee78cc175d6287c19b648f0290d53dc";

function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const result = document.getElementById("weatherResult");

    if (city === "") {
        result.innerHTML = "⚠️ Please enter a city name.";
        return;
    }

    result.innerHTML = "⏳ Loading...";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("City not found");
            }
            return response.json();
        })
        .then(data => {
            const temperature = data.main.temp;
            const description = data.weather[0].description;
            const humidity = data.main.humidity;
            const wind = data.wind.speed;

            result.innerHTML = `
                <div class="city">${data.name}, ${data.sys.country}</div>

                <div class="weather-card">
                    <span>🌡 Temperature</span>
                    <span>${temperature} °C</span>
                </div>

                <div class="weather-card">
                    <span>🌥 Condition</span>
                    <span>${description}</span>
                </div>

                <div class="weather-card">
                    <span>💧 Humidity</span>
                    <span>${humidity}%</span>
                </div>

                <div class="weather-card">
                    <span>🌬 Wind</span>
                    <span>${wind} m/s</span>
                </div>
            `;
        })
        .catch(error => {
            result.innerHTML = `
                ❌ Error fetching data<br>
                • Check city name<br>
                • Check API key
            `;
        });
}
