const productContainer = document.querySelector("#products");

function displayProducts(products) {
    productContainer.innerHTML = "";

    products.forEach(product => {
        const card = document.createElement("div");
        const image = document.createElement("img");
        const info = document.createElement("div");
        const name = document.createElement("p");
        const price = document.createElement("p");
        const category = document.createElement("p");
        const button = document.createElement("a");

        card.classList.add("product");
        info.classList.add("product-info");
        name.classList.add("name");
        button.classList.add("main-button");

        image.src = product.image;
        image.alt = product.name;
        image.loading = "lazy";

        name.textContent = product.name;
        price.textContent = `$${product.price}`;
        category.textContent = product.category;
        button.textContent = "Buy";

        const params = new URLSearchParams({
            name: product.name,
            price: product.price,
            image: product.image
        });

        button.href = `buy.html?${params.toString()}`;

        info.appendChild(name);
        info.appendChild(price);
        info.appendChild(category);
        info.appendChild(button);
        card.appendChild(image);
        card.appendChild(info);
        productContainer.appendChild(card);
    })
}

async function getProducts() {
    try {
        const response = await fetch("scripts/products.json");
        const products = await response.json();

        const params = new URLSearchParams(window.location.search);
        const category = params.get("category");

        const filteredProducts = category ? products.filter(product =>
            product.category === category
        ) : products;

        displayProducts(filteredProducts);

        const activeLink = document.querySelector(`#navigation a[href="products.html?category=${category}"]`);
        if (activeLink) {
            activeLink.classList.add("active");
            activeLink.setAttribute("aria-current", "page");
        }
    } catch (error) {
        console.error(error);
    }
}

getProducts();