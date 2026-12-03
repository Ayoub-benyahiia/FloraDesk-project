
const plantsContainer = document.getElementById("plants-grid")
const form = document.querySelector(".plant-form-box");
const nameInput = document.getElementById("name");
const scientificNameInput = document.getElementById("scientificName");
const quantityInput = document.getElementById('quantity');
const priceInput = document.getElementById('price')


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

                                <button type="button">
                                    Modifier
                                </button>

                                <button type="button">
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





const regexNom = /^[a-zA-Z]{3,}$/;
const regexScientifique = /^[a-zA-Z ]{3,}$/;
const regexPrix = /^[0-9]+(\.[0-9]{1,2})?$/;
const regexQuatity = /^[1-9][0-9]*$/;


form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const scientificName = scientificNameInput.value.trim();
    const Prix = priceInput.value.trim();
    const quatity = quantityInput.value.trim();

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
    if (regexPrix.test(Prix) === false){
        alert(" entrer un nombre valide");
        priceInput.focus();
        return
    }
    if (regexQuatity.test(quatity) === false){
        alert("entrer a nomber valide ")
        quantityInput.focus()
        return
    }

    //   added the function of create a plant
});


