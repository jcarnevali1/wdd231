import { spotlights } from "./spotlight.mjs";

const desktopImage = document.querySelector("#desktop-spotlight");
const phoneImage = document.querySelector("#phone-spotlight");
const name = document.querySelector("#spotlight-name");
const price = document.querySelector("#spotlight-price");
const features = document.querySelector("#spotlight-features");
const button = document.querySelector("#spotlight-button");

function displaySpotlight(product) {
    desktopImage.src = product.desktopImage;
    desktopImage.alt = product.name;
    phoneImage.src = product.phoneImage;
    phoneImage.alt = product.name;

    name.textContent = product.name;
    price.textContent = `From $${product.price} or $${product.monthly}/mo.`;

    features.innerHTML = "";

    product.features.forEach(feature => {
        const li = document.createElement("li");
        li.textContent = feature;
        features.appendChild(li);
    });

    button.href = "products.html";
}

const randomIndex = Math.floor(Math.random() * 3);

displaySpotlight(spotlights[randomIndex]);