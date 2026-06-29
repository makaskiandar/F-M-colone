//buying alert
const buy=document.querySelectorAll(".buynow");
const alertbox=document.getElementById("PA");
buy.forEach(button=>{
    button.addEventListener("click", ()=>{
        alertbox.classList.add("show");
        setTimeout(()=>{
            alertbox.classList.remove("show")
        },2000)
    })
})
let count = 0;
//cart counting
const cartButtons = document.querySelectorAll(".cart");
const Count = document.getElementById("cartCount");
cartButtons.forEach(button => {
    button.addEventListener("click", () => {
        count++;
        Count.textContent = count;
    });
});
//cards visibility
const cards = document.querySelectorAll(".card");
function revealCards() {
    const triggerBottom = window.innerHeight * 0.85;
    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        if (cardTop < triggerBottom) {
            card.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealCards);
window.addEventListener("load", revealCards);

//nav 
const navbar = document.querySelector(".navv");

window.addEventListener("scroll", () => {
    if(window.scrollY > 50){
        navbar.classList.add("scrolled");
    }else{
        navbar.classList.remove("scrolled");
    }
});