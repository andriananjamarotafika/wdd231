import { place } from '../data/place.mjs';
console.log(place);

place.forEach((place) => {
    const card = document.createElement('div');
    card.classList.add('card');
    const image = document.createElement('img');
    image.setAttribute('src', place.image);
    image.setAttribute('alt', place.imageAlt);
    image.setAttribute('loading', 'lazy');

    const title = document.createElement('h2');
    title.textContent = place.title;
    const description = document.createElement('p');
    description.textContent = place.description;
    const address = document.createElement('address');
    address.textContent = ` ${place.localisation.region}, ${place.localisation.country}`;
    const link = document.createElement('a');
    link.setAttribute('href', place.descriptionSource);
    link.textContent = '   Learn more...';
    address.appendChild(link);

    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(address);
    const main = document.querySelector('main');
    main.appendChild(card);

});

const messageElement = document.querySelector("#message");
const millisecondsPerDay = 1000 * 60 * 60 * 24;
const now = Date.now();
const lastVisit = Number(localStorage.getItem("lastVisit"));
let message;

if (!lastVisit) {
    message = "Welcome! Let us know if you have any questions.";
} else {
    const days = Math.floor((now - lastVisit) / millisecondsPerDay);

    if (days < 1) {
        message = "Back so soon! Awesome!";
    } else {
        const unit = days === 1 ? "day" : "days";
        message = `You last visited ${days} ${unit} ago.`;
    }
}

messageElement.textContent = message;
localStorage.setItem("lastVisit", now);