document.getElementById('toggleSwitch').addEventListener('change', function() {
  if (this.checked) {
    console.log('Switch: ON');
  } else {
    console.log('Switch: OFF');
  }
});

document.getElementById('bellBtn').addEventListener('click', function() {
  console.log('Bell button clicked');
});

document.getElementById('menuBtn').addEventListener('click', function() {
  console.log('Menu button clicked');
});

function selectOnlyOne(checkbox) {
  const checkboxes = document.getElementsByName(checkbox.name);
  checkboxes.forEach((item) => {
    if (item !== checkbox) item.checked = false;
  });
}

const parts = document.querySelectorAll('.part');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

let currentPart = 0;

function updateSlider() {
  parts.forEach((part, index) => {
    part.classList.remove('active');
    if (index === currentPart) {
      part.classList.add('active');
    }
  });
}

prevBtn.addEventListener('click', () => {
  currentPart = (currentPart - 1 + parts.length) % parts.length;
  updateSlider();
});

nextBtn.addEventListener('click', () => {
  currentPart = (currentPart + 1) % parts.length;
  updateSlider();
});

updateSlider();

window.addEventListener('load', () => {
  // Sahifa to‘liq yuklanganidan keyin scrollni tekinga harakatchan qilish
  window.scrollTo(0, 1);
  window.scrollTo(0, 0);
});
document.addEventListener("DOMContentLoaded", () => {
  const prevArrow = document.querySelector(".arrow.disabled");
  const nextArrow = document.querySelector(".arrow:not(.disabled)");

  if (prevArrow) {
    console.log("Previous passage disabled");
  }

  if (nextArrow) {
    nextArrow.addEventListener("click", () => {
      console.log("Next passage clicked");
    });
  }
});

