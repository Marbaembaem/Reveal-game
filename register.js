let nameInput = document.getElementById("nameInput");
let startbtn = document.getElementById("startbtn");

startbtn.addEventListener("click", function() {
   
    let name = nameInput.value;
    localStorage.setItem("playerName", name);
    window.location.href = "TheGameBox.html";
});