const number = document.getElementById("number");
const increase = document.getElementById("increase");
const reset = document.getElementById("reset");
const decrease = document.getElementById("decrease");
const error = document.getElementById("error");
console.log(number);
console.log(increase);
console.log(reset);
console.log(decrease);

let count = 0;
increase.addEventListener("click", function () {
  count++;
  number.textContent = count;
  if (count < 10) {
    number.textContent = count;
    error.classList.remove("display");
  } else {
    error.classList.add("display");
    number.textContent = 10;
  }
});

reset.addEventListener("click", function () {
  count = 0;
  number.textContent = count;
  error.classList.remove("display");
});

decrease.addEventListener("click", function () {
  if (count > 0) {
    count--;
  }
  number.textContent = count;
  error.classList.remove("display");
});
