
const plantsContainer = document.getElementById("plants-grid")

const form = document.querySelector(".plant-form-box");
const nameInput = document.getElementById("name");
const scientificNameInput = document.getElementById("scientificName");
const quantityInput = document.getElementById('quantity');
const priceInput = document.getElementById('price')

const categoryInput = document.getElementById('category')
const expositionInput = document.getElementById('exposition')

const wateringInput = document.getElementById('watering')
const imageInput = document.getElementById('image')

console.log(nameInput)


let plants = [];


async function plantsLoaded() {
    try {
        const response = await fetch('plants.json');
        if (!response.ok) {
            throw new Error("Error:" + response.status);
        }
        const data = await response.json()

        plants = data.plants;
        // console.log(plants)
        renderPlants()
    }
    catch (error) {
        console.log(error.message)
    }
}
plantsLoaded()


async function renderPlants() {
    try {
        plantsContainer.innerHTML = ""

        plants.forEach(plant => {
            const card = document.createElement('article');

            card.innerHTML = `
                    <article class="plant-card">

                        <div class="plant-image">

                            <img src=${plant.image}>

                        </div>


                        <div class="plant-details">

                            <div class="plant-info">

                                <span>${plant.category}</span>

                                <h3>${plant.name}</h3>

                                <p>${plant.scientificName}</p>

                                <p>${plant.exposition}</p>

                                <p>${plant.watering}</p>

                            </div>


                            <div class="plant-stock">

                                <p>Stock : ${plant.quantity}</p>

                                <p>${plant.price} DH</p>

                                <span>Stock disponible</span>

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
    console.log(plants);
    return plant;
}


const regexNom = /^[a-zA-ZÀ-ÿ '-]{3,}$/;
const regexScientifique = /^[a-zA-Z -]{3,}$/;
const regexPrix = /^[0-9]+(\.[0-9]{1,2})?$/;
const regexQuantity = /^[0-9]+$/;
const regexUrl = /^https?:\/\/\S+$/;


form.addEventListener("submit", function (event) {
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
        alert("Saisissez un nom valide.");
        nameInput.focus();
        return;
    }

    if (regexScientifique.test(scientificName) === false) {
        alert("Saisissez un nom scientifique valide.");
        scientificNameInput.focus();
        return;
    }
    if (regexPrix.test(price) === false) {
        alert(" entrer un nombre valide");
        priceInput.focus();
        return
    }
    if (regexQuantity.test(quantity) === false) {
        alert("entrer a nomber valide ")
        quantityInput.focus()
        return
    }
    if (regexUrl.test(imageURL) === false) {
        alert("entrer a nomber valide ")
        imageInput.focus()
        return
    }
    if (category === '') {
        alert("dekhel category ")
        categoryInput.focus()
        return
    }
    if (exposition === '') {
        alert("dekhel exposition ")
        expositionInput.focus()
        return
    }
    if (watering === '') {
        alert("dekhel watering ")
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

    renderPlants();
    form.reset();
});


function deletePlant(id) {
    const plantIndex = plants.findIndex((plant) => plant.id === id)

    if (plantIndex !== -1) {
        plants.splice(plantIndex, 1)
    };
    renderPlants();
    return plants
}



function eventClick() {
    plantsContainer.addEventListener('click', function (event) {
        console.log(event.target);
        if (event.target.classList.contains("delete-btn")) {
            const id = event.target.dataset.id;
            deletePlant(id)
        }
        if(event.target.classList.contains("edit-btn")) {
            const id = event.target.dataset.id;
            modifierPlant(id)
        }
    })
}

eventClick()