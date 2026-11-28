//SCRIPT FOR DIALOG JOINING

const cardNon = document.getElementById("card-non");
const cardBronze = document.getElementById("card-bronze");
const cardSilver = document.getElementById("card-silver");
const cardGold = document.getElementById("card-gold");

const dialog = document.getElementById("dialog");
const title = document.getElementById("title");
const price = document.getElementById("price");
const description = document.getElementById("description");
const closeButton = document.getElementById("close-button");

cardNon.addEventListener("click", () => {
    title.textContent = "Non-Member";
    price.textContent = "Free";
    description.textContent = "Access to basic features and limited content.";
    dialog.showModal();
});

cardBronze.addEventListener("click", () => {
    title.textContent = "Bronze Membership";
    price.textContent = "$10/month";
    description.textContent = "Access to additional features and content.";
    dialog.showModal();
});

cardSilver.addEventListener("click", () => {
    title.textContent = "Silver Membership";
    price.textContent = "$20/month";
    description.textContent = "Access to premium features and exclusive content.";
    dialog.showModal();
});

cardGold.addEventListener("click", () => {
    title.textContent = "Gold Membership";
    price.textContent = "$30/month";
    description.textContent = "Access to all features, exclusive content, and priority support.";
    dialog.showModal();
});

closeButton.addEventListener("click", () => {
    dialog.close();
});

document.querySelector("form").addEventListener("submit", () => {
    document.getElementById("timestamp").value = new Date().toISOString();
});

