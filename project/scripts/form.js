const products = [
  {
    id: "usa",
    name: "United States",
  },
  {
    id: "col",
    name: "Colombia",
  },
  {
    id: "ven",
    name: "Venezuela",
  },
  {
    id: "spa",
    name: "Spain",
  },
  {
    id: "fra",
    name: "France",
  }
];

const productSelect = document.querySelector("#product");

if (productSelect) {
    products.forEach(product => {
        const option = document.createElement("option");
        option.textContent = product.name;
        option.value = product.id;
        productSelect.appendChild(option);
    });
}

productSelect.addEventListener("change", () => {
    localStorage.setItem("country", productSelect.value);
});

if (localStorage.getItem("country")) {
    productSelect.value = localStorage.getItem("country");
}