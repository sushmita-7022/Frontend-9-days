let redLight=document.getElementById("red-light-id");
console.log(redLight);

let yellowLight=document.getElementById("yellow-light-id");

let greenLight=document.getElementById("green-light-id");

let holdLight=document.getElementById("hold-light-id");

function stop(){
    redLight.style.backgroundColor="red";
    console.log(redLight);
    yellowLight.style.backgroundColor="#fff";
    greenLight.style.backgroundColor="#fff";
}
function ready(){
 yellowLight.style.backgroundColor="yellow";
    console.log(yellowLight);
    redLight.style.backgroundColor="#fff";
    greenLight.style.backgroundColor="#fff";
}   
function go(){
    greenLight.style.backgroundColor="green";
    console.log(greenLight);
    redLight.style.backgroundColor="#fff";
    yellowLight.style.backgroundColor="#fff";
} 
function hold(){
    holdLight.style.backgroundColor="pink ";
    console.log(greenLight);
    redLight.style.backgroundColor="#fff";
    yellowLight.style.backgroundColor="#fff";
    greenLight.style.backgroundColor="#fff"

}



