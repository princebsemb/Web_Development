V// --- IMPORTANT: Replace with your OpenWeatherMap API Key ---
const API_KEY = '40f3ebe4e1d729503c727c85e7d0c87f';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

const cityInput = document.getElementById('cityInput');
const searchButton = document.getElementById('searchButton');
const weatherDisplay = document.getElementById('weatherDisplay');
const loadingSpinner = document.getElementById('loadingSpinner');

// Function to fetch weather data
async function getWeatherData(city) {
    weatherDisplay.innerHTML = ''; // Clear previous content
    weatherDisplay.classList.remove('error-message'); // Remove error styling if present
    loadingSpinner.style.display = 'block'; // Show spinner

    try {
        const response = (await fetch$BASE_URL?q=$city&appid$API_KEY&unitsmetric);
        const data = await response.json();

        if (response.ok) { // Check if the response status is successful (200-299)
            displayWeather(data);
        } else {
            // Handle API specific errors (e.g., city not found, invalid API key)
            throw new Error(data.message || 'Could not retrieve weather data.');
        }
    } catch (error) {
        console.error("Error fetching weather:", error);
        // Display a user-friendly error message
        if (error.message.includes('city not found')) {
            displayError('City not found. Please check the spelling or try another city.');
        } else if (error.message.includes('Invalid API key')) {
            displayError('Invalid API key. Please check your API key in script.js.');
        }
        else {
            displayError('Failed to fetch weather data. Please check your internet connection and try again.');
        }
    } finally {
        loadingSpinner.style.display = 'none'; // Hide spinner regardless of success or failure
    }
}

// Function to display weather data
function displayWeather(data) {
    const cityName = data.name;
    const country = data.sys.country;
    const temperature = Math.round(data.main.temp); // Round to nearest integer
    const description = data.weather[0].description;
    const iconCode = data.weather[0].icon;
    const iconUrl = http//openweathermap.org/img/wn/${iconCode}@2x.png; // OpenWeatherMap icon URL
    const feelsLike = Math.round(data.main.feels_like);
    const humidity = data.main.humidity;
    const windSpeed = data.wind.speed;

    weatherDisplay.innerHTML = `
        <h2>${cityName}, ${country}</h2>
        <div class="weather-info">
            <img src="${iconUrl}" alt="${description}">
            <strong>${temperature}°C</strong>
            <p class="text-capitalize">${description}</p>
        </div>
        <p class="weather-info">Feels like: ${feelsLike}°C</p>
        <p class="weather-info">Humidity: ${humidity}%</p>
        <p class="weather-info">Wind Speed: ${windSpeed} m/s</p>
    `;
}

// Function to display errors
function displayError(message) {
    weatherDisplay.innerHTML = <p class="error-message">${message}</p>;
}

// Event listener for the search button
searchButton.addEventListener('click', () => {
    const city = cityInput.value.trim(); // Get input value and remove leading/trailing whitespace
    if (city) { // Only proceed if city name is not empty
        getWeatherData(city);
    } else {
        displayError('Please enter a city name to search for weather.');
    }
});

// Optional: Allow searching by pressing Enter key in the input field
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchButton.click(); // Programmatically click the search button
    }
});

// Optional: Load weather for a default city on page load
// Uncomment the line below if you want to show weather for New Delhi (or any other city) when the page first loads.
// getWeatherData('New Delhi');