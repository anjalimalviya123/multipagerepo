let navbar = document.querySelector("nav #navbar");
document.querySelector("#menu-btn").onclick = () =>{
   navbar.classList.toggle("active");
}

let click  = document.querySelector("#icon");
document.querySelector("#click-me").onclick = () =>{
   click.classList.toggle("active");
}
