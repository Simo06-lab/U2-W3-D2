const nameInput = document.getElementById("nameInput");
const savedBadge = document.getElementById("saved");
const savedName = document.getElementById("savedName");

function Saved() {
  const valore = localStorage.getItem("userName");
  if (valore) {
    savedName.textContent = valore;
    savedBadge.classList.remove("d-none");
  } else {
    savedBadge.classList.add("d-none");
  }
}

function saveName() {
  localStorage.setItem("userName", nameInput.value);
  Saved();
}

function removeName() {
  localStorage.removeItem("userName");
  nameInput.value = "";
  Saved();
}
Saved();
const timer = document.getElementById("timer");
let count = parseInt(sessionStorage.getItem("timer")) || 0;
timer.textContent = count;
setInterval(() => {
  count++;
  sessionStorage.setItem("timer", count);
  timer.textContent = count;
}, 1000);
