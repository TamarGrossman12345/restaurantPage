
const createHomePageContent = () => {
    const mainContainer = document.querySelector('#content')
    console.log(mainContainer);

    const beginningContainer = document.createElement('div')
    beginningContainer.className = "opening-text"



    const title = document.createElement('h1')
    title.textContent = "Welcome to the best pancake restaurant in the world!"

    const subTitle = document.createElement('h2')
    subTitle.textContent = "Your Morning, Perfected."

    const textDescription = document.createElement('p')
    textDescription.textContent = `There’s nothing quite like the smell of fresh batter hitting a hot griddle. 
    At our table, you're family. Whether you’re a fan of the classic buttermilk stack or you like to pile on the fresh fruit and syrup,
     we’re here to make your day a little sweeter.`

    const textEnding = document.createElement('h3')
    textEnding.textContent = "Warm plates. Big smiles. Better mornings."


    beginningContainer.append(title, subTitle, textDescription, textEnding)

    const hoursContainer = document.createElement('div')
    hoursContainer.className = "container_dialog"

    const hoursTitle = document.createElement('h2')
    hoursTitle.textContent = "Hours"

    const hoursList = document.createElement('ul');
    const schedule = [
        "Sunday: 8am - 8pm",
        "Monday: 6am - 6pm",
        "Tuesday: 6am - 6pm",
        "Wednesday: 6am - 6pm",
        "Thursday: 6am - 10pm",
        "Friday: 6am - 10pm",
        "Saturday: 8am - 10pm"
    ];

    schedule.forEach(day => {
        const li = document.createElement('li');
        li.textContent = day;
        hoursList.appendChild(li);
    });

    hoursContainer.append(hoursTitle, hoursList)


    mainContainer.append(beginningContainer, hoursContainer)
}

export default createHomePageContent;