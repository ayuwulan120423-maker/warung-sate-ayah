const navLinks = document.querySelectorAll(".nav-menu .nav-link");
const menuOpenButten = document.querySelector("#menu-open-button");
const menuCloseButten = document.querySelector("#menu-close-button");

menuOpenButten.addEventListener("click", () => {
  //toggle mobile menu visibillity
  document.body.classList.toggle("show-mobile-menu");
});

//close menu when the close button is clicked
menuCloseButten.addEventListener("click", () => menuOpenButten.click());

//close menu when the nav link is clicked
navLinks.forEach((link) => {
  link.addEventListener("click", () => menuOpenButten.click());
});
