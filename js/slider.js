const slides = document.querySelectorAll(".slide");
const dotsBox = document.getElementById("dots");
let current = 0;
let timer;

slides.forEach(function () {
  dotsBox.appendChild(document.createElement("span"));
});
const dots = dotsBox.querySelectorAll("span");
function show(index) {
  current = (index + slides.length) % slides.length;
  slides.forEach(function (slide, i) {
    slide.classList.toggle("active", i === current);
    dots[i].classList.toggle("on", i === current);
  });
}
