document.getElementById("showMessage").addEventListener("click", function() {
  const message = document.getElementById("extraMessage");
  if (message.style.display === "none" || message.classList.contains("hidden")) {
    message.style.display = "block";
    message.classList.remove("hidden");
    this.textContent = "Hide message";
  } else {
    message.style.display = "none";
    message.classList.add("hidden");
    this.textContent = "iclick mo ako para magka pera ka";
  }
});
