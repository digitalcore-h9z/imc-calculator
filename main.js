function calculation() {
  let weight = document.getElementById("weight").value;
  let height = document.getElementById("height").value;
  let heightM = height / 100;
  let imc = weight / (heightM * heightM);
  let CalcIMC =
    imc < 18.5 ? "Underweight" : imc <= 24.9 ? "Normal weight" : "Overweight";
  document.getElementById("category-p-result").textContent =
    "Category: " + CalcIMC;
  document.getElementById("bmi-result").textContent =
    "Your BMI: " + imc.toFixed(1);
}

function reset() {
  document.getElementById("weight").value = "";
  document.getElementById("height").value = "";
  document.getElementById("category-p-result").textContent = "Category: ";
  document.getElementById("bmi-result").textContent = "Your BMI: ";
}
