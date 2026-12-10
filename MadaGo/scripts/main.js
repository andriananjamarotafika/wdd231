
// ----- Menu button (small screens) -----
const menuButton = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");

menuButton.addEventListener("click", function () {
  const isOpen = nav.classList.toggle("open");
  menuButton.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

// ----- Footer year -----
document.querySelector("#year").textContent = new Date().getFullYear();

// ----- Last visit message (home page only), saved in localStorage -----
const visitMessage = document.querySelector("#visit-message");

if (visitMessage) {
  const msPerDay = 1000 * 60 * 60 * 24;
  const now = Date.now();
  const lastVisit = Number(localStorage.getItem("madagoLastVisit"));

  if (!lastVisit) {
    visitMessage.textContent = "Welcome! Let us know if you have any questions.";
  } else {
    const days = Math.floor((now - lastVisit) / msPerDay);
    if (days < 1) {
      visitMessage.textContent = "Back so soon! Awesome!";
    } else if (days === 1) {
      visitMessage.textContent = "You last visited 1 day ago.";
    } else {
      visitMessage.textContent = `You last visited ${days} days ago.`;
    }
  }
  localStorage.setItem("madagoLastVisit", now);
}

// ----- Get the destinations from the JSON file -----
async function getDestinations() {
  try {
    const response = await fetch("data/destinations.json");
    const data = await response.json();
    return data.destinations;
  } catch (error) {
    return backupDestinations;
  }
}

// ----- Trip request form (a <dialog> pop-up) -----
const tripDialog = document.querySelector("#trip-dialog");

async function openTripForm(placeId) {
  const places = await getDestinations();
  const select = document.querySelector("#trip-place");

  select.innerHTML = places.map((place) => `<option value="${place.id}">${place.name}</option>`).join("");
  select.value = placeId;
  tripDialog.showModal();
}

if (tripDialog) {
  // Cancel button
  document.querySelector("#trip-cancel").addEventListener("click", function () {
    tripDialog.close();
  });

  // Clicking the dark area outside the form also closes it
  tripDialog.addEventListener("click", function (event) {
    if (event.target === tripDialog) {
      tripDialog.close();
    }
  });
}

// ----- Show destination cards inside a container -----
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function bestTime(place) {
  const first = place.bestMonths[0];
  const last = place.bestMonths[place.bestMonths.length - 1];
  return `${months[first - 1]}–${months[last - 1]}`;
}

function showCards(list, container) {
  container.innerHTML = list
    .map(function (place) {
      return `
        <article class="card">
          <img src="${place.image}" alt="${place.alt}" width="800" height="500" loading="lazy">
          <div class="card-body">
            <p class="meta">${place.region} · Best ${bestTime(place)}</p>
            <h3>${place.name}</h3>
            <p>${place.summary}</p>
            <ul class="chips">${place.tags.map((tag) => `<li>${tag}</li>`).join("")}</ul>
            <div class="actions">
              <a class="btn btn-ghost btn-small" href="weather.html#${place.id}" aria-label="View weather for ${place.name}">View weather</a>
              <button class="btn btn-small request-btn" type="button" data-id="${place.id}"
                aria-label="Request a trip to ${place.name}">Request this trip</button>
            </div>
          </div>
        </article>`;
    })
    .join("");

  // Make each "Request this trip" button open the form
  container.querySelectorAll(".request-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      openTripForm(button.dataset.id);
    });
  });
}
