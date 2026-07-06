// Hero Converter
function convertWeight() {
  const inputValue = document.getElementById("weight-input").value;
  const conversionType = document.getElementById("conversion-type").value;
  const resultSpan = document.getElementById("conversion-result");

  if (inputValue === "" || isNaN(inputValue)) {
    resultSpan.textContent = "Please enter a valid number";
    return;
  }

  const number = parseFloat(inputValue);

  if (conversionType === "poundsToKg") {
    const result = number * 0.4536;
    resultSpan.textContent = number + " lb = " + result.toFixed(2) + " kg";
  } else {
    const result = number * 2.2046;
    resultSpan.textContent = number + " kg = " + result.toFixed(2) + " lb";
  }
}

document.getElementById("convert-btn").addEventListener("click", convertWeight);