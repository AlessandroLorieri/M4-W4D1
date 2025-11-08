
const API_URL = "https://striveschool-api.herokuapp.com/api/product/";
const AUTH_TOKEN = "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTAzYTAzN2M2MDhlZjAwMTVjN2JkNDIiLCJpYXQiOjE3NjE4NDUzMDMsImV4cCI6MTc2MzA1NDkwM30.oKQtK2FsDhF9KKqKHtpUP3hAOFxHVnVv3ajV1VIzjkk";
const container = document.getElementById("productContainer");


window.addEventListener("DOMContentLoaded", fetchProducts);

function showLoader() {
    container.innerHTML = `
        <div class="text-center w-100 py-5">
            <div class="spinner-border text-warning" role="status" style="width: 3rem; height: 3rem;">
                <span class="visually-hidden">Caricamento...</span>
            </div>
            <p class="mt-3 text-warning">Caricamento prodotti...</p>
        </div>
    `;
}

function fetchProducts() {
    showLoader();

    fetch(API_URL, {
        headers: {
            Authorization: AUTH_TOKEN,
        },
    })
        .then(response => {
            if (!response.ok) throw new Error("Errore nel recupero dei prodotti");
            return response.json();
        })
        .then(products => {
            console.log("Prodotti ricevuti:", products);
            createProductCards(products);
        })
        .catch(err => {
            console.error(err);
            container.innerHTML = `<p class="text-danger text-center">Errore nel caricamento dei prodotti</p>`;
        });
}

function createProductCards(products) {
    container.innerHTML = "";

    products.forEach(product => {
        const col = document.createElement("div");
        col.className = "col-12 col-md-6 col-lg-3";

        col.innerHTML = `
    <div class="card product-card h-100 border-0 shadow-sm">
        <div class="img-wrapper">
            <img src="${product.imageUrl}" class="card-img-top rounded p-2" alt="${product.name}">
        </div>
        <div class="card-body text-center d-flex flex-column">
            <h5 class="card-title text-light">${product.name}</h5>
            <h6 class=" mb-3 text-light">${product.brand}</h6>
            <p class="text-light small mb-3 text-truncate">${product.description}</p>
            <p class="fw-bold text-warning">${product.price} €</p>
            <a href="../DETAILS/details.html?id=${product._id}" class="btn btn-light mt-auto fw-semibold rounded-pill px-4 btnCustom1 ">Dettagli</a>
        </div>
    </div>
    `;

        container.appendChild(col);
    });
}