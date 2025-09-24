const inputs = document.querySelectorAll('input');
const celciusInput = document.querySelector('.celcius');
const fahrenheitInput = document.querySelector('.fahrenheit');
const kelvinInput = document.querySelector('.kelvin');
inputs.forEach((input) => {
  function calculateTemperature() {
    switch (input.name) {
      case "celcius":
        fahrenheitInput.value = ((input.value * 1.8) + 32).toFixed(2);
        kelvinInput.value = (+input.value + 273.15).toFixed(2);
        break;
      case "fahrenheit":
        celciusInput.value = ((input.value - 32) * 5 / 9).toFixed(2);
        kelvinInput.value = ((input.value - 32) * 5 / 9 + 273.15).toFixed(2);
        break;
      case "kelvin":
        celciusInput.value = (input.value - 273.15).toFixed(2);
        fahrenheitInput.value = ((input.value - 273.15) * 9 / 5 + 32).toFixed(2);
    }
  }

  input.addEventListener('change', () => {
    calculateTemperature();
  })

  input.addEventListener('keydown', (e) => {
    if (e === "Enter") {
      calculateTemperature();
    }
  })
})