// Thank you page: show what the visitor typed in the form.
// The form sends the answers in the address, like thankyou.html?name=Rado&email=...
const params = new URLSearchParams(window.location.search);

async function showRequest() {
  const places = await getDestinations();

  // Look up the destination name from its id
  const place = places.find((item) => item.id === params.get("place"));
  const values = {
    place: place ? place.name : "",
    name: params.get("name"),
    email: params.get("email"),
    phone: params.get("phone"),
    month: params.get("month"),
    travelers: params.get("travelers"),
    message: params.get("message"),
  };

  const fields = ["place", "name", "email", "phone", "month", "travelers", "message"];
  let hasAnswers = false;

  fields.forEach(function (field) {
    const row = document.querySelector("#row-" + field);
    row.hidden = !values[field];
    if (values[field]) {
      // textContent keeps whatever the visitor typed as plain text
      row.querySelector("dd").textContent = values[field];
      hasAnswers = true;
    }
  });

  // Build the congratulation message from everything the visitor typed
  if (values.name) {
    let text = `Congratulations, ${values.name}! Your trip request`;

    if (values.place) {
      text += ` to ${values.place}`;
    }
    text += " has been sent.";

    if (values.travelers) {
      text += values.travelers === "1" ? " You are travelling with 1 traveler" : ` You are travelling with ${values.travelers} travelers`;
      text += values.month ? ` in ${values.month}.` : ".";
    } else if (values.month) {
      text += ` You plan to travel in ${values.month}.`;
    }

    text += ` We will contact you at ${values.email}`;
    text += values.phone ? ` or on ${values.phone}.` : ".";

    if (values.message) {
      text += ` Your message: "${values.message}"`;
    }

    document.querySelector("#thanks-text").textContent = text;
  }
  if (!hasAnswers) {
    document.querySelector("#row-place").parentElement.hidden = true;
  }
}

showRequest();
