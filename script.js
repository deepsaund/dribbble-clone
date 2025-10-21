const hamburger = document.querySelector(".page1 nav .hamburger");

function navToggle() {
  console.log("hello");

  let navLinks = document.querySelector(".page1 nav .nav-left .lft-item2 ");

  let icon = document.querySelector(".hamburger .icon-container")

  if(icon.innerHTML.toString == '<i class="close-icon ri-close-line"></i>' ){
    console.log("if runing");
    
  }
 else if(icon.innerHTML.toString == '<i class="open-icon ri-menu-line"></i>' ){
    console.log("else runing");
    
  }
  else{
    console.log("you loss agian");
    
  }
  
  // hamburger.innerHTML = '<i class="close-icon ri-close-line"></i>';

  navLinks.classList.toggle("mobile-nav");
}
