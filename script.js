let numbers = document.querySelectorAll(".number");
let popup = document.getElementById("popup");
let popups = document.getElementById("popups");
let yesbtn = document.getElementById("yes-btn");
let nobtn = document.getElementById("no-btn");
let selectedNumber;


for(let number of numbers){ 

    number.addEventListener("click", function() {

    selectedNumber = number.textContent;

    popups.textContent = "You clicked on number " + selectedNumber;

    popup.style.display = "flex";
});

}

yesbtn.addEventListener("click", function() {
    window.location.href = "Reveal.html?number=" + selectedNumber;   
});

nobtn.addEventListener("click", function() {
    popup.style.display = "none";
});


let playerName = localStorage.getItem("playerName");
let welcome = document.getElementById("welcome");
welcome.textContent = "welcome, " + playerName + ".";













