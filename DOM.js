// to change the tag in tag using inner html
function myFunction() {
    document.getElementById("para1").innerHTML = "<b>bhai wkt bdl gya jsbat bdl gye </b>";
}

// get element to change the text in tag 

function myFunction1() {
    document.getElementById("para1").innerText = "Text bdl gya ";
}

// to get the elment of the tag  using inner text

function myFunction2() {
let x = document.getElementById("para1");
document.write(x.innerText);
}

// generally when we use it converts normal number into string so we cannot perform 
// our calculation so we use Number() to convert string into number and then perform calculation

let a = prompt("Enter first number");
let num = Number(a);
document.write(num);