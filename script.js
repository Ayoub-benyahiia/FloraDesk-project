
const plantsContainer = document.getElementById("plants-grid")

// const form = document.querySelector(".plant-form-box");

const dialog = document.getElementById('edit-dialog')
const btnEngistrer = document.getElementById('edit-submit')
const closeDialog = document.getElementById('close-dialog')
const editForm = document.getElementById('edit-form')
const form = document.getElementById('form')

const temperature = document.getElementById('temperature')
const wind = document.getElementById('wind')
const precipitation = document.getElementById('precipitation')

const selectedCity = document.getElementById('city')

const nameInput = document.getElementById("name");
const scientificNameInput = document.getElementById("scientificName");
const quantityInput = document.getElementById('quantity');
const priceInput = document.getElementById('price')

const categoryInput = document.getElementById('category')
const expositionInput = document.getElementById('exposition')

const wateringInput = document.getElementById('watering')
const imageInput = document.getElementById('image')

const editName = document.getElementById('edit-name')
const editScientificName = document.getElementById('edit-scientificName')
const editQuantity = document.getElementById('edit-quantity')
const editPrice = document.getElementById('edit-price')
const editImage = document.getElementById('edit-image')
const editCategory = document.getElementById('edit-category')

let plants = [];

// fetch plants 

async function plantsLoaded() {
    try {
        const response = await fetch('plants.json');
        if (!response.ok) {
            throw new Error("Error:" + response.status);
        }
        const data = await response.json()

        plants = data.plants;
        // console.log(plants)
        renderPlants(plants)
        // sortHandler(data)
        KPIHandler(plants)
        // sortHandlerAtoZ(plants)
        liveSearch(plants)
    }
    catch (error) {
        console.log(error.message)
    }
}
plantsLoaded()


// function afichage des plants 
async function renderPlants(plants) {
    try {
        plantsContainer.innerHTML = ""

        plants.forEach(plant => {
            const card = document.createElement('article');
            let badge = "";
            if (plant.quantity <= 5) {
                badge = '<span class="stock-critique">Stock critique</span>';
            }
            card.innerHTML = `
                    <article class="plant-card">

                        <div class="plant-image">

                            <img src=${plant.image}>

                        </div>


                        <div class="plant-details">

                            <div class="plant-info">

                                <span>${plant.category}</span>

                                <h3>${plant.name}</h3>

                                <p> Scientific name: ${plant.scientificName}</p>

                                <p> Exposition : ${plant.exposition}</p>

                                <p> Arrosage : ${plant.watering}</p>

                            </div>


                            <div class="plant-stock">

                                <p>Stock : ${plant.quantity}${badge}</p>

                                <p> Price: ${plant.price} DH</p>

                            </div>


                            <div class="plant-actions">

                                <button type="button" class='edit-btn' data-id=${plant.id}>
                                    Modifier
                                </button>

                                <button type="button" class='delete-btn' data-id=${plant.id}>
                                    Supprimer
                                </button>

                            </div>

                        </div>

                    </article>
        `
            plantsContainer.appendChild(card);
        })
    }
    catch (error) {
        console.log(error.message)
    }
}

// function createPlant 

function createPlant({ name, scientificName, category, exposition, watering, price, quantity, image }) {
    const plant = {
        id: Date.now(),
        name: name,
        scientificName: scientificName,
        category: category,
        exposition: exposition,
        watering: watering,
        quantity: quantity,
        price: price,
        image: image
    };
    plants.push(plant);
    KPIHandler(plants)
    // console.log(plants);
    return plant;
}
// function formValidation +
const regexNom = /^[a-zA-ZÀ-ÿ '-]{3,}$/;
const regexScientifique = /^[a-zA-Z -]{3,}$/;
const regexPrix = /^[0-9]+(\.[0-9]{1,2})?$/;
const regexQuantity = /^[0-9]+$/;
const regexUrl = /^https?:\/\/\S+$/;


function formValidation() {
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const category = categoryInput.value
        const imageURL = imageInput.value
        const exposition = expositionInput.value
        const watering = wateringInput.value
        const name = nameInput.value.trim();
        const scientificName = scientificNameInput.value.trim();
        const price = priceInput.value.trim();
        const quantity = quantityInput.value.trim();


        if (regexNom.test(name) === false) {
            confirm("Saisissez un nom commun valide d’au moins trois caractères.");
            nameInput.focus();
            return;
        }

        if (regexScientifique.test(scientificName) === false) {
            confirm("Saisissez un nom scientifique valide d’au moins trois caractères.");
            scientificNameInput.focus();
            return;
        }
        if (regexPrix.test(price) === false) {
            confirm("Saisissez un prix supérieur ou égal à zéro, par exemple 61 ou 61.50.");
            priceInput.focus();
            return
        }
        if (regexQuantity.test(quantity) === false) {
            confirm("Saisissez une quantité entière supérieure ou égale à zéro.");
            quantityInput.focus()
            return
        }
        if (regexUrl.test(imageURL) === false) {
            confirm("Saisissez une URL d’image commençant par http:// ou https:// et ne contenant aucun espace.");
            imageInput.focus()
            return
        }
        if (category === '') {
            confirm("Sélectionnez une catégorie.");
            categoryInput.focus()
            return
        }
        if (exposition === '') {
            confirm("Sélectionnez un type d’exposition.");
            expositionInput.focus()
            return
        }
        if (watering === '') {
            confirm("Sélectionnez un niveau d’arrosage.");
            wateringInput.focus()
            return
        }

        createPlant({
            name: name,
            scientificName: scientificName,
            category: category,
            exposition: exposition,
            watering: watering,
            quantity: Number(quantity),
            price: Number(price),
            image: imageURL
        });



        renderPlants(plants);
        form.reset();
    });
}

formValidation()


// delete plants function 
function deletePlant(id) {
    const plantIndex = plants.findIndex((plant) => plant.id == id)

    if (plantIndex !== -1) {
        plants.splice(plantIndex, 1)
    };
    renderPlants(plants);
    KPIHandler(plants);
    return plants
}

// function of modifierPlant 
function modifierPlant(plantId, change) {

    const plant = plants.find((plant) => {
        return plant.id == plantId
    });
    // console.log(plant)
    Object.assign(plant, change);
    KPIHandler(plants);
    // console.log(change);
    // console.log(plant);
    return
};


let plantId = null;

plantsContainer.addEventListener('click', function (event) {
    // console.log(event.target);
    if (event.target.classList.contains("delete-btn")) {
        const id = event.target.dataset.id;
        Swal.fire({
            title: "Supprimer cette plante ?",
            text: "Cette action est irréversible.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Oui, supprimer",
            cancelButtonText: "Annuler"
        }).then((result) => {
            if (result.isConfirmed) {
                deletePlant(id);
            }
        });
    }

    if (event.target.classList.contains("edit-btn")) {
        const id = event.target.dataset.id;
        plantId = id

        const plant = plants.find((plant) => {
            return plant.id == plantId
        })

        let name = plant.name
        let scientificName = plant.scientificName
        let quantity = plant.quantity
        let price = plant.price
        let image = plant.image
        let Category = plant.category

        editName.value = name
        editScientificName.value = scientificName
        editQuantity.value = quantity
        editCategory.value = Category
        editPrice.value = price
        editImage.value = image
        dialog.showModal()
        console.log(plantId);
    }
})

// edit form buttun engistree et annulle
// enregistrer form of edit 
btnEngistrer.addEventListener('click', function (e) {
    e.preventDefault()
    if (regexQuantity.test(editQuantity.value) === false) {
        confirm("Saisissez une quantité entière supérieure ou égale à zéro.")
        editQuantity.focus()
        return
    }
    if (regexPrix.test(editPrice.value) === false) {
        confirm("Saisissez un prix supérieur ou égal à zéro, par exemple 61 ou 61.50.");
        editPrice.focus();
        return
    }
    Swal.fire({
        target :dialog,
        title: "Enregistrer les modifications ?",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Oui, enregistrer",
        cancelButtonText: "Annuler"
    }).then((result) => {
        if (result.isConfirmed) {
            const data = new FormData(editForm);
            const entries = data.entries();
            const change = Object.fromEntries(entries);

            modifierPlant(plantId, change)
            renderPlants(plants)
            dialog.close()
        }
    });

})
// button anulle 
closeDialog.addEventListener('click', function () {
    dialog.close()
})


//  Priemere fetch latitude and lantitude using Geocoding API
const APIURL = "https://geocoding-api.open-meteo.com/v1/search";

selectedCity.addEventListener('change', function () {
    const city = selectedCity.value
    const url = `${APIURL}?name=${city}&count=1&language=fr&countryCode=MA`;
    fetchCoordonnees(url)

})



async function fetchCoordonnees(url) {
    try {
        const response = await fetch(url)
        if (!response.ok) {
            throw new Error("ERROR", response.status);
        }
        const data = await response.json()
        let resulths = data.results
        let latitude = resulths[0].latitude
        let longitude = resulths[0].longitude

        fetchMeteo(latitude, longitude)

        // console.log(latitude);
        // console.log(longitude);
        // console.log(data);

    } catch (error) {
        console.log(error.message);
    }
}

// 2 eme fetch using Forecast API to fetch informations of meteo
const forecastApi = "https://api.open-meteo.com/v1/forecast";
const weatherParams = "temperature_2m,wind_speed_10m,precipitation";

async function fetchMeteo(latitude, longitude) {
    try {
        const response = await fetch(`${forecastApi}?latitude=${latitude}&longitude=${longitude}&current=${weatherParams}`);
        // console.log(response);

        if (!response.ok) {
            throw new Error("ERROR", message.status);
        }
        const data = await response.json()
        let temP = data.current.temperature_2m
        let winD = data.current.wind_speed_10m
        let precip = data.current.precipitation

        temperature.textContent = temP
        wind.textContent = winD
        precipitation.textContent = precip

    } catch (error) {
        console.log(error.message);
    }
}



function KPIHandler(plants) {
    const totalPlants = document.getElementById('totale-plants');
    const QuantityTotal = document.getElementById('Q-totale');
    const valeurOfStock = document.getElementById('Val-of-stock');

    totalPlants.textContent = plants.length

    let totalQuantity = plants.reduce((sum, currentValue) => {
        return sum + currentValue.quantity
    }, 0)
    QuantityTotal.textContent = totalQuantity

    let valOfStock = plants.reduce((sum, currentValue) => {
        return sum += Number(currentValue.quantity * currentValue.price)
    }, 0)
    valeurOfStock.textContent = valOfStock

}

function liveSearch(plants) {
    const ToolBar = document.getElementById('inventory-toolbar');
    const searchByName = document.getElementById('searchByName');
    const searchByCategory = document.getElementById('filter-category');
    const tri = document.getElementById('sort');

    // search and categorie inputes 
    ToolBar.addEventListener('input', () => {
        let inputValue = searchByName.value.toLowerCase().trim()
        let CategoryInput = searchByCategory.value

        let searchedPlants = plants.filter((plant) => {
            let matchesInput = plant.name.toLowerCase().includes(inputValue) || plant.scientificName.toLowerCase().includes(inputValue)
            let matcheCategories = CategoryInput === "all" || plant.category == CategoryInput

            return matchesInput && matcheCategories
        })
        renderPlants(searchedPlants)


        // Sort parte 
        tri.addEventListener("change", (e) => {
            if (e.target.value == "AZ") {
                const sortedPlants = [...plants].sort((a, b) => { return a.name.localeCompare(b.name) });
                renderPlants(sortedPlants)

            }
            if (e.target.value == "name-desc") {
                const sortedPlants = [...plants].sort((a, b) => {
                    return b.name.localeCompare(a.name);
                });
                renderPlants(sortedPlants);
            }

            if (e.target.value == "price-asc") {
                const PlantsByPrixCroi = [...plants].sort((a, b) => a.price - b.price)
                renderPlants(PlantsByPrixCroi);
            }
            if (e.target.value == "price-desc") {
                const PlantsByPrixDeCroi = [...plants].sort((a, b) => b.price - a.price)
                renderPlants(PlantsByPrixDeCroi);
            }
            if (e.target.value == "stock-asc") {
                const PlantsByStockCroi = [...plants].sort((a, b) => a.quantity - b.quantity)
                renderPlants(PlantsByStockCroi);
            }
            if (e.target.value == "stock-desc") {
                const PlantsByStockDeCroi = [...plants].sort((a, b) => b.quantity - a.quantity)
                renderPlants(PlantsByStockDeCroi);
            }
        })
        // console.log(sortInput);
    })

};
