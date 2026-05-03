const API_URL = "https://api.freeapi.app/api/v1/public/randomproducts";

const container = document.getElementById("products");
const loader = document.getElementById("loader");

let allProducts = [];

async function fetchProducts() {
  try {
    const res = await fetch(API_URL);
    const result = await res.json();

    console.log(result);

    allProducts = result?.data?.data || [];

    if (!allProducts.length) {
      loader.innerText = "No products found";
      return;
    }

    renderProducts(allProducts);
  } catch (err) {
    loader.innerText = "Failed to load products";
  }
}

function renderProducts(products) {
  loader.style.display = "none";

  products.forEach((product) => {
    const title = product?.title || "No title";
    const price = product?.price || "N/A";
    const rating = product?.rating || "⭐ 4";
    const image = product?.images?.[0] || "https://via.placeholder.com/150";

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${image}" class="product-img"/>
      <p class="title">${title}</p>
      <p class="price">₹ ${price}</p>
      <p class="rating">⭐ ${rating}</p>
    `;

    container.appendChild(card);
  });
}
fetchProducts();
