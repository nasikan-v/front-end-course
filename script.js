const latitude = 50.45;
const longitude = 30.52;

const locationElement = document.querySelector("#location");
const dateElement = document.querySelector("#date");
const temperatureElement = document.querySelector("#temperature");
const descriptionElement = document.querySelector("#description");
const humidityElement = document.querySelector("#humidity");
const windElement = document.querySelector("#wind");
const pressureElement = document.querySelector("#pressure");
const feelsLikeElement = document.querySelector("#feels-like");
const visibilityElement = document.querySelector("#visibility");
const cloudCoverElement = document.querySelector("#cloud-cover");

async function getWeather() {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`
        );
        if (!response.ok) {
            throw new Error("Failed to get weather data");
        }

        const weatherData = await response.json();

        const city = weatherData.name;
        const country = weatherData.sys.country;
        const date = new Date(weatherData.dt * 1000);
        const formattedDate = date.toLocaleString("en-GB", {
            day: "numeric",
            month: "short",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
        });

        const temperature = Math.round(weatherData.main.temp);
        const description = weatherData.weather[0].description;
        const humidity = weatherData.main.humidity;
        const windSpeed = Math.round(weatherData.wind.speed * 3.6);
        const pressure = weatherData.main.pressure;
        const feelsLike = Math.round(weatherData.main.feels_like);
        const visibility = weatherData.visibility / 1000;
        const cloudCover = weatherData.clouds.all;

        locationElement.textContent = `${city}, ${country}`;
        dateElement.textContent = formattedDate;
        temperatureElement.textContent = `${temperature}°C`;
        descriptionElement.textContent = description[0].toUpperCase() + description.slice(1);
        humidityElement.textContent = `${humidity}%`;
        windElement.textContent = `${windSpeed} km/h`;
        pressureElement.textContent = `${pressure} hPa`;
        feelsLikeElement.textContent = `${feelsLike}°C`;
        visibilityElement.textContent = `${visibility} km`;
        cloudCoverElement.textContent = `${cloudCover}%`;

    } catch (error) {
        console.log(error);
    }
}

getWeather();

const refreshButton = document.querySelector("#refresh-button");
const refreshIcon = document.querySelector(".refresh-icon");

let refreshRotation = 0;

refreshButton.addEventListener("click", function () {
    refreshRotation += 180;

    refreshIcon.style.transform = `rotate(${refreshRotation}deg)`;

    getWeather();
});