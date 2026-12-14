document.querySelectorAll(".toggle-pw").forEach(function (button) {
  button.addEventListener("click", function () {
   
    const input = document.getElementById(button.dataset.target);
    const hidden = input.type === "password";
    
    input.type = hidden ? "text" : "password";
    button.textContent = hidden ? "Fshih" : "Shfaq";
  });
});
