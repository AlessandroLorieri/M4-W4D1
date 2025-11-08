
const API_URL = "https://striveschool-api.herokuapp.com/api/product/";
const AUTH_TOKEN = "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTAzYTAzN2M2MDhlZjAwMTVjN2JkNDIiLCJpYXQiOjE3NjE4NDUzMDMsImV4cCI6MTc2MzA1NDkwM30.oKQtK2FsDhF9KKqKHtpUP3hAOFxHVnVv3ajV1VIzjkk";

const container = document.getElementById("productDetails");

const params = new URLSearchParams(window.location.search)
const productId = params.get("id")

function showLoader() {
    container.innerHTML = `
        <div class="text-center w-100 py-5">
            <div class="spinner-border text-warning" role="status" style="width: 3rem; height: 3rem;">
                <span class="visually-hidden">Caricamento...</span>
            </div>
            <p class="mt-3 text-warning">Caricamento dettagli prodotto...</p>
        </div>
    `;
}

if (productId) {
    fetchProductDetails(productId)
} else {
    container.innerHTML = `<div class="alert alert-danger">ID prodotto non trovato!</div>`
}


async function fetchProductDetails(id) {
        showLoader();
    try {
        const res = await fetch(API_URL + id,{
            headers: {
                "Authorization": AUTH_TOKEN
            }
        })

        if (!res.ok) throw new Error("Errore nel caricamento");

        const product = await res.json();

        container.innerHTML = `
            <div class="row">
                <div class="col-md-6 text-center">
                    <img src="${product.imageUrl}" class="img-fluid rounded shadow-sm mb-3" alt="${product.name}">
                </div>
                <div class="col-md-6">
                    <h2 class="mt-3">${product.name}</h2>
                    <h5 class="text-muted">${product.brand}</h5>
                    <p class="mt-3">${product.description}</p>
                    <h4 class="text-warning fw-bold">${product.price} €</h4>
                    <a href="../HOME/home.html" class="btn btn-outline-secondary mt-3 btnCustom1">← Torna alla home</a>
                </div>
            </div>
        `;
    } catch (err) {
        console.error(err);
        container.innerHTML = `<div class="alert alert-danger">Errore nel caricamento del prodotto.</div>`;
    }
}