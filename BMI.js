document.getElementById("calculateBtn").addEventListener("click", function () {
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value) / 100;

  if (isNaN(weight) || isNaN(height) || height <= 0) {
    document.getElementById("result").textContent = "Invalid input";
    return;
  }

  const bmi = (weight / (height * height)).toFixed(1);
  document.getElementById("result").textContent = bmi;
});
