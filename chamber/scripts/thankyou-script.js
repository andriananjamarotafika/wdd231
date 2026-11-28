const params = new URLSearchParams(window.location.search);

const fname = params.get("fname");
const lname = params.get("lname");
const orgaTitle = params.get("orga-title");
const email = params.get("email");
const phone = params.get("phone");
const organization = params.get("organization");
const membership = params.get("membership");
const busDescription = params.get("bus-description");
const timestamp = params.get("timestamp");


const membershipName = membership || "unspecified";
const submittedAt = timestamp && !Number.isNaN(Date.parse(timestamp))
    ? new Date(timestamp).toLocaleString()
    : "not recorded";

document.getElementById("thank-you").textContent =
    `Thank you, ${fname} ${lname}, for applying for the ${membershipName} membership at ${organization}; your title is ${orgaTitle || "not provided"}, your email is ${email}, your phone is ${phone}, your organization description is "${busDescription || "not provided"}", and your application was received on ${submittedAt}.`;
