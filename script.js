let plants = [];


async function plantsLoaded(){
    try {
        const response = await fetch('plants.json');
        if (!response.ok) {
            throw new Error("Error:" + response.status);
        }
        const data =  await response.json()

        plants = data;
        console.log(plants)
    }
    catch (error) {
        console.log(error.message)
    }
}
plantsLoaded()


