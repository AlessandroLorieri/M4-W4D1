
const API_URL = "https://striveschool-api.herokuapp.com/api/product/";
const AUTH_TOKEN = "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTAzYTAzN2M2MDhlZjAwMTVjN2JkNDIiLCJpYXQiOjE3NjE4NDUzMDMsImV4cCI6MTc2MzA1NDkwM30.oKQtK2FsDhF9KKqKHtpUP3hAOFxHVnVv3ajV1VIzjkk";
const containerBackOffice = document.getElementById("backOfficeProductContainer");

const productForm = document.getElementById("productForm");
const name = document.getElementById("name");
const description = document.getElementById("description");
const brand = document.getElementById("brand");
const imageUrl = document.getElementById("imageUrl");
const price = document.getElementById("price");

function showLoader() {
    containerBackOffice.innerHTML = `
        <div class="text-center w-100 py-5">
            <div class="spinner-border text-warning" role="status" style="width: 3rem; height: 3rem;">
                <span class="visually-hidden">Caricamento...</span>
            </div>
            <p class="mt-3 text-warning">Caricamento prodotti...</p>
        </div>
    `;
}


// Funzione per ottenere i prodotti e popolare il backoffice

function fetchBackofficeProducts() {
    showLoader();

    fetch(API_URL, {
        headers: { Authorization: AUTH_TOKEN }
    })
        .then(res => res.json())
        .then(products => createProductsCardsBackOffice(products))
        .catch(err => console.error(err));
}

// Funzione per creare le card dei prodotti

function createProductsCardsBackOffice(products) {
    containerBackOffice.innerHTML = "";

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
                <button class="btn btn-sm btn-warning mb-3 btnEdit">Modifica</button>
                <button class="btn btn-sm btn-danger btnDelete">Elimina</button>
            </div>
        </div>
        `;

        containerBackOffice.appendChild(col);

        const btnEdit = col.querySelector(".btnEdit");
        const btnDelete = col.querySelector(".btnDelete");

        btnEdit.addEventListener("click", () => populateForm(product));
        btnDelete.addEventListener("click", () => deleteProduct(product._id));
    });
}

// Funzione per popolare il form in modalità modifica

function populateForm(product) {
    name.value = product.name;
    description.value = product.description;
    brand.value = product.brand;
    imageUrl.value = product.imageUrl;
    price.value = product.price;

    productForm.dataset.editingId = product._id;

    const submitBtn = productForm.querySelector("button[type='submit']");
    submitBtn.textContent = "Aggiorna prodotto";
    submitBtn.classList.remove("btn-primary");
    submitBtn.classList.add("btn-warning");

    productForm.scrollIntoView({ behavior: "smooth" });
}

// Listener unico per creare o aggiornare il prodotto

productForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const editingId = productForm.dataset.editingId;


    // Oggetto prodotto da inviare

    const productData = {
        name: name.value,
        description: description.value,
        brand: brand.value,
        imageUrl: imageUrl.value,
        price: price.value
    };

    try {
        let res;
        if (editingId) {
            res = await fetch(API_URL + editingId, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": AUTH_TOKEN
                },
                body: JSON.stringify(productData)
            });
        } else {
            res = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": AUTH_TOKEN
                },
                body: JSON.stringify(productData)
            });
        }

        if (!res.ok) {
            alert(editingId ? "Errore nell'aggiornamento del prodotto!" : "Errore nel salvataggio del nuovo prodotto!");
        } else {
            alert(editingId ? "Prodotto aggiornato correttamente!" : "Nuovo prodotto salvato correttamente!");
            productForm.reset();
            if (editingId) {
                delete productForm.dataset.editingId;
                productForm.querySelector("button[type='submit']").textContent = "Salva prodotto";
                productForm.querySelector("button[type='submit']").classList.remove("btn-warning");
                productForm.querySelector("button[type='submit']").classList.add("btn-primary");
            }
            fetchBackofficeProducts();
        }
    } catch (error) {
        console.error("Errore nella fetch:", error);
        alert("Errore nel caricamento");
    }
});

// Funzione per eliminare un prodotto
async function deleteProduct(productId) {
    const conferma = confirm("Sei sicuro di voler eliminare questo prodotto?");
    if (!conferma) return;

    try {
        const res = await fetch(`${API_URL}${productId}`, {
            method: "DELETE",
            headers: {
                "Authorization": AUTH_TOKEN
            }
        });

        if (!res.ok) {
            alert("Errore durante l'eliminazione del prodotto!");
        } else {
            alert("Prodotto eliminato correttamente!");
            fetchBackofficeProducts();
        }
    } catch (error) {
        console.error(error);
        alert("Errore nel caricamento");
    }
}

// Carica i prodotti all'avvio della pagina
window.addEventListener("DOMContentLoaded", fetchBackofficeProducts);

