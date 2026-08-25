let url = new URLSearchParams(window.location.search);
let selectedNumber = url.get("number");
console.log(selectedNumber);


let revealbtn = document.getElementById("reveal-btn");
let revealcard = document.querySelector(".revealcard");
let challenge = document.getElementById("challenge");
let donebtn = document.getElementById("don-btn");

let challenge = document.getElementById("Challenge");
if (selectedNumber === "1") {
    challenge.textContent = "Tell a joke.";
} else if (selectedNumber === "2") {
    challenge.textContent = "Dance for 30 seconds.";
} else if(selectedNumber === "3") {
    challenge.textContent = "Sing your favourite song.";
} else if (selectedNumber === "4") {
    challenge.textContent = "Tell a joke.";
} else if (selectedNumber === "5") {
    challenge.textContent = "Dance for 30 seconds.";
} else if(selectedNumber === "6") {
    challenge.textContent = "Sing your favourite song.";
} else if (selectedNumber === "7") {
    challenge.textContent = "Tell a joke.";
} else if (selectedNumber === "8") {
    challenge.textContent = "Dance for 30 seconds.";
} else if(selectedNumber === "9") {
    challenge.textContent = "Sing your favourite song.";
} else if (selectedNumber === "10") {
    challenge.textContent = "Tell a joke.";
} else if (selectedNumber === "11") {
    challenge.textContent = "Dance for 30 seconds.";
} else if(selectedNumber === "12") {
    challenge.textContent = "Sing your favourite song.";
} else if (selectedNumber === "13") {
    challenge.textContent = "Tell a joke.";
} else if (selectedNumber === "14") {
    challenge.textContent = "Dance for 30 seconds.";
} else if(selectedNumber === "15") {
    challenge.textContent = "Sing your favourite song.";
} else if (selectedNumber === "16") {
    challenge.textContent = "Tell a joke."; 
} else if (selectedNumber === "17") {
    challenge.textContent = "Dance for 30 seconds.";
} else if(selectedNumber === "18") {
    challenge.textContent = "Sing your favourite song.";
} else if (selectedNumber === "19") {
    challenge.textContent = "Tell a joke.";
} else if (selectedNumber === "20") {
    challenge.textContent = "Dance for 30 seconds.";
}


revealbtn.addEventListener("click", function() {
    revealcard.classList.add("flipped");
});

donebtn.addEventListener("click", function() {
    window.location.href = "index.html";
});

