// alert("welcome to Serenity Spa");

const modal = document.getElementById("modal");
const open = document.getElementById("openModal")

function openModal() {
  modal.style.display = "flex";
}

function closeModal() {
  modal.style.display = "none";
}

open.addEventListener("click", openModal)

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

function toggleDarkMode() {
  document.body.classList.toggle("dark");
  localStorage.setItem("darkMode", document.body.classList.contains("dark"));
}

if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark");
}

