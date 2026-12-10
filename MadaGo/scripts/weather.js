// Weather page: current weather for one place, from the OpenWeatherMap API.

// Build the weather card (title, icon, temperature, description)
const h2 = document.createElement("h2");
h2.setAttribute("id", "town");
const img = document.createElement("img");
img.setAttribute("id", "image");
img.setAttribute("width", "100");
img.setAttribute("height", "100");
img.hidden = true; // shown when the weather arrives
const p1 = document.createElement("p");
const p2 = document.createElement("p");
p1.setAttribute("id", "temperature");
p2.setAttribute("id", "description");

const cardWeather = document.querySelector(".card-weather");
cardWeather.appendChild(h2);
cardWeather.appendChild(img);
cardWeather.appendChild(p1);
cardWeather.appendChild(p2);

const town = document.getElementById("town");
const description = document.getElementById("description");
const image = document.getElementById("image");
const temperature = document.getElementById("temperature");

// Antananarivo by default. A link like weather.html#nosy-be picks another place.
let lat = "-18.929477";
let lon = "47.556779";
let placeId = "antananarivo";
const units = "metric";
const key = "5a2ddf7eb8f18e43489771806408fdfc";

const weatherData = async () => {
  const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=${units}&appid=${key}`;

  try {
    const response = await fetch(weatherUrl);
    if (!response.ok) {
      throw new Error(`Fetching weather failed: ${response.status} ${response.statusText}`);
    }
    const data = await response.json();
    displayResult(data);
  } catch (error) {
    console.error("Error fetching data", error);
    description.textContent = "The weather is not available right now. Please try again later.";
  }
};

function displayResult(data) {
  town.textContent = data.name;
  description.textContent = data.weather[0].description;
  temperature.innerHTML = `${Math.round(data.main.temp)}&deg;C`;

  const icon = data.weather[0].icon;
  const imageLink = `https://openweathermap.org/payload/api/media/file/${icon}.png`;
  image.setAttribute("src", imageLink);
  image.setAttribute("alt", data.weather[0].description);
  image.hidden = false;
}

// Find the place in the hash (if any), then get its weather
async function start() {
  description.textContent = "Loading weather...";

  const places = await getDestinations();
  const place = places.find((item) => item.id === location.hash.slice(1));

  if (place) {
    lat = place.lat;
    lon = place.lon;
    placeId = place.id;
  }
  weatherData();
}

// The "Request this trip" button opens the form for this place
document.querySelector("#request-btn").addEventListener("click", function () {
  openTripForm(placeId);
});

start();
