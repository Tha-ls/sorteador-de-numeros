const quantityInput = document.getElementById("quantity");
const minInput = document.getElementById("min");
const maxInput = document.getElementById("max");
const noRepeatInput = document.getElementById("noRepeat");
const drawButton = document.getElementById("drawButton");
const errorMessage = document.getElementById("errorMessage");
const resultNumbers = document.getElementById("resultNumbers");

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.remove("hidden");
}

function hideError() {
  errorMessage.textContent = "";
  errorMessage.classList.add("hidden");
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function validateInputs(quantity, min, max, noRepeat) {
  if (
    quantityInput.value.trim() === "" ||
    minInput.value.trim() === "" ||
    maxInput.value.trim() === ""
  ) {
    showError("Preencha todos os campos antes de sortear.");
    return false;
  }

  if (quantity <= 0) {
    showError("A quantidade de números deve ser maior que zero.");
    return false;
  }

  if (max <= min) {
    showError("O valor máximo deve ser maior que o valor mínimo.");
    return false;
  }

  const availableRange = max - min + 1;

  if (noRepeat && quantity > availableRange) {
    showError("A quantidade não pode ser maior que o intervalo disponível quando não repetir número estiver marcado.");
    return false;
  }

  hideError();
  return true;
}

function renderNumbers(numbers) {
  resultNumbers.innerHTML = "";

  numbers.forEach((number, index) => {
    setTimeout(() => {
      const div = document.createElement("div");
      div.classList.add("number-card");
      div.textContent = number;
      resultNumbers.appendChild(div);
    }, index * 180);
  });
}

function animateSorting(callback) {
  resultNumbers.innerHTML = "";

  for (let i = 0; i < 4; i++) {
    const fake = document.createElement("div");
    fake.classList.add("number-card", "sorting");
    fake.textContent = "...";
    resultNumbers.appendChild(fake);
  }

  setTimeout(() => {
    callback();
  }, 1200);
}

function drawNumbers() {
  const quantity = Number(quantityInput.value);
  const min = Number(minInput.value);
  const max = Number(maxInput.value);
  const noRepeat = noRepeatInput.checked;

  const isValid = validateInputs(quantity, min, max, noRepeat);
  if (!isValid) return;

  animateSorting(() => {
    const results = [];

    if (noRepeat) {
      const usedNumbers = [];

      while (results.length < quantity) {
        const number = randomInt(min, max);

        if (!usedNumbers.includes(number)) {
          usedNumbers.push(number);
          results.push(number);
        }
      }
    } else {
      for (let i = 0; i < quantity; i++) {
        results.push(randomInt(min, max));
      }
    }

    renderNumbers(results);
  });
}

drawButton.addEventListener("click", drawNumbers);