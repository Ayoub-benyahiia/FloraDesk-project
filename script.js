
const plantsContainer = document.getElementById("plants-grid")
console.log(plantsContainer);




let plants = [];


async function plantsLoaded() {
    try {
        const response = await fetch('plants.json');
        if (!response.ok) {
            throw new Error("Error:" + response.status);
        }
        const data = await response.json()

        plants = data.plants;
        console.log(plants)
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
    catch(error){
        console.log(error.message)
    }
}


