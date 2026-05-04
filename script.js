const button = document.getElementById("changeTextBtn");
const message = document.getElementById("message");

button.addEventListener("click", () => {
  message.textContent = "Hello! JavaScript is working.";
});
