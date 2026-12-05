const params = new URLSearchParams(window.location.search);

const name = params.get("name");
const price = Number(params.get("price"));
const image = params.get("image");

document.querySelector("#product-name").textContent = name;

document.querySelector("#product-image").src = image;
document.querySelector("#product-image").alt = name;

document.querySelector("#product-price").textContent =
    `$${(price / 24).toFixed(2)}/mo. or $${price}`;