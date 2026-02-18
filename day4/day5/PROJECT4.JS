let h1tag=document.getElementById("main-heading");
console.log(h1tag);
let buttontag=document.getElementById("button-id");

function change(){
    h1tag.textContent="everyone"
    buttontag.classList.add("xxx");
}

function Goback(){
    h1tag.textContent="Hello"
    h1tag.style.color="#000"
}