const open = document.getElementById("open");
const close = document.getElementById("close");
const container = document.querySelector(".container");

open.addEventListener("click", () => {
    container.classList.add("show-nav");

    const nav = document.querySelector("nav");
    nav.classList.add("to-change-z-index");
});

close.addEventListener("click", () => {
    container.classList.remove("show-nav");

    const nav = document.querySelector("nav");
    nav.classList.remove("to-change-z-index");
});
