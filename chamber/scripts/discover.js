import {places} from "../data/places.mjs";

const cards =  document.querySelector("#places-cards");

function displayPlaces(places) {
    cards.innerHTML = "";

    places.forEach((place) => {
        const card = document.createElement("div");
        const name = document.createElement("h2");
        const figure = document.createElement("figure");
        const image = document.createElement("img");
        const address = document.createElement("address");
        const description = document.createElement("p");
        const button = document.createElement("button");

        card.classList.add("place-card");

        name.textContent = place.name;
        address.textContent = place.address;
        description.textContent = place.description;
        button.textContent = "Learn More";

        image.setAttribute("src", `images/${place.image}`);
        image.setAttribute("alt", place.name);
        image.setAttribute("loading", "lazy");
        image.setAttribute("width", "300");
        image.setAttribute("height", "200");

        figure.appendChild(image);

        card.appendChild(name);
        card.appendChild(figure);
        card.appendChild(description);
        card.appendChild(address);
        card.appendChild(button);
        cards.appendChild(card);
    });
}

displayPlaces(places);



const visitMessage = document.querySelector("#visit-message");

const lastVisit = localStorage.getItem("lastVisit");
const currentVisit = Date.now();

if (lastVisit === null) {
    visitMessage.textContent = "Welcome! Let us know if you have any questions.";
} else {
    const days = Math.floor((currentVisit - lastVisit) / 86400000);
    if (days < 1) {
        visitMessage.textContent = "Back so soon! Awesome!";
    }
    else if (days === 1) {
        visitMessage.textContent = "You last visited 1 day ago.";
    }
    else {
        visitMessage.textContent = `You last visited ${days} days ago.`;
    }
}

localStorage.setItem("lastVisit", currentVisit);