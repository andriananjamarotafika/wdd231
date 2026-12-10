// Destinations page: show the places of the region chosen in the select.
const regionSelect = document.querySelector("#region");
const results = document.querySelector("#results");
const count = document.querySelector("#result-count");

let allPlaces = [];

function showPlaces() {
  const region = regionSelect.value;

  // Keep only the places in the chosen region ("all" keeps every place)
  const matches = allPlaces.filter((place) => region === "all" || place.region === region);

  count.textContent = `${matches.length} of ${allPlaces.length} destinations`;
  showCards(matches, results);
}

async function start() {
  allPlaces = await getDestinations();
  showPlaces();
}

regionSelect.addEventListener("change", showPlaces);

start();
