const elements = document.querySelectorAll(".leftcolumn img, .box");

function revealElements() {
    const triggerBottom = window.innerHeight * 0.85;

    elements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < triggerBottom) {
            element.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealElements);
window.addEventListener("load", revealElements);


const left = document.querySelector(".leftcolumn");
const right = document.querySelector(".rightcolumn");

window.addEventListener("load", () => {
    setTimeout(() => {
        left.classList.add("show");
    }, 100);

    setTimeout(() => {
        right.classList.add("show");
    }, 100);
});
const navbar = document.querySelector(".navv");

window.addEventListener("scroll", () => {
    if(window.scrollY > 50){
        navbar.classList.add("scrolled");
    }else{
        navbar.classList.remove("scrolled");
    }
});