// Home page: show three popular destinations.
const featured = document.querySelector("#featured");

async function showFeatured() {
  const places = await getDestinations();
  // Nosy Be, Morondava and Andasibe-Mantadia are items 1, 2 and 3 in the list
  showCards(places.slice(1, 4), featured);
}

showFeatured();
