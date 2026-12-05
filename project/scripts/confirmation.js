const params = new URLSearchParams(window.location.search);

document.querySelector("#first-name").textContent = params.get("first-name");
document.querySelector("#last-name").textContent = params.get("last-name");
document.querySelector("#email").textContent = params.get("email");
document.querySelector("#country").textContent = params.get("product");
document.querySelector("#message").textContent = params.get("feedback");