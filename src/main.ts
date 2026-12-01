// @ts-ignore: SCSS modules are handled by the Vite build pipeline
import './styles/style.scss'

init();

function init() {
    const fieldRef = document.getElementById("field");
    if (fieldRef) {
       fieldRef.addEventListener("click", e => {
        const card = (e.target as HTMLElement).closest(".card") as HTMLButtonElement
        if (card) {
            card.classList.toggle("is-flipped")
        }
       }) 
    }
}