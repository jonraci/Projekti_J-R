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

function restart() {
  clearInterval(timer);
  timer = setInterval(function () { show(current + 1); }, 5000);
}


document.getElementById("next").addEventListener("click", function () {
  show(current + 1);
  restart();
});


document.getElementById("prev").addEventListener("click", function () {
  show(current - 1);
  restart();
});


show(0);
restart();
