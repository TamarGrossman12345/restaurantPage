const menuItems = [
    {
        name: "The Classic Buttermilk",
        price: "$12",
        description: "Three jumbo, fluffy buttermilk pancakes served with our signature whipped maple butter.",
        category: "Sweet"
    },
    {
        name: "Blueberry Lemon Cloud",
        price: "$15",
        description: "Fresh Maine blueberries folded into lemon-zest batter, topped with homemade lemon curd.",
        category: "Sweet"
    },
    {
        name: "The Savory Sunrise",
        price: "$16",
        description: "Cheddar and chive pancakes topped with crispy bacon, a sunny-side-up egg, and maple-sriracha drizzle.",
        category: "Savory"
    },
    {
        name: "Chocolate Lava Stack",
        price: "$14",
        description: "Double chocolate batter with a molten center, topped with marshmallow fluff and crushed graham crackers.",
        category: "Sweet"
    },
    {
        name: "The Lumberjack",
        price: "$18",
        description: "A massive five-stack served with two sausages, two strips of bacon, and a side of country gravy.",
        category: "Savory"
    }
];


const createMenuPage = () => {

    const mainContainer = document.querySelector('#content')
    console.log(mainContainer);

    const menuTitle = document.createElement('h1');
    menuTitle.textContent = "Our Menu";
    mainContainer.append(menuTitle);

    menuItems.forEach(item => {
        const itemContainer = document.createElement('div');
        itemContainer.className = 'menu-card'

        const name = document.createElement('h3');
        name.textContent = `${item.name} — ${item.price}`;

        const desc = document.createElement('p');
        desc.textContent = item.description;

        itemContainer.append(name, desc);
        mainContainer.append(itemContainer);
    })
}

export default createMenuPage