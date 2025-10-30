const hamburger = document.querySelector(".page1 nav #hamburger");
const navLinks = document.querySelector(".page1 nav .nav-left .lft-item2");
function navToggle() {
  console.log("hello");
  navLinks.classList.toggle("mobile-nav");
  var icon = hamburger.children[0];
  console.log(icon.classList.toggle("menu"));
  console.log(icon.classList.toggle("close"));
}
