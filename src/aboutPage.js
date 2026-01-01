

const createTheAboutPage = () => {

    const mainContainer = document.querySelector('#content')

    const title = document.createElement('h1')
    title.textContent = "Our Story: Born from a Batter Obsession"
  
    const subTitle = document.createElement('h2')
    subTitle.textContent = "The Narrative"

    const textDescription = document.createElement('p')
    textDescription.textContent = `It all started in a tiny kitchen with a broken whisk and a dream. 
    We spent three years, ruined four stoves, and tested over 1,000 different recipes just to find the perfect "Golden Ratio" of fluffiness.

    We believe that breakfast shouldn't just be the first meal of the day;
    it should be the highlight of your week. That’s why we don't use "pre-mix" or frozen ingredients. 
    Every morning at 4:00 AM, our chefs are busy cracking farm-fresh eggs, sifting organic flour, and hand-whisking our secret batter to ensure that every pancake that hits your plate is a masterpiece.`

  mainContainer.append(title, subTitle, textDescription)
}

export default createTheAboutPage