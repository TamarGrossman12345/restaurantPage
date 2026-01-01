import "./style.css"
import createHomePageContent from "./homePage";
import createMenuPage from "./menuPage";
import createTheAboutPage from "./aboutPage";

const aboutBtn = document.querySelector('#about-btn')
const menuBtn = document.querySelector('#menu-btn')
const homeBtn = document.querySelector('#home-btn')

const cleanContent = () => {
    const container = document.querySelector('#content')
    container.replaceChildren();
}

aboutBtn.addEventListener('click', () => {
    cleanContent();
    createTheAboutPage();
});

menuBtn.addEventListener('click', () => {
    cleanContent();
    createMenuPage()
});

homeBtn.addEventListener('click', () => {
    cleanContent();
    createHomePageContent();
});

createHomePageContent()