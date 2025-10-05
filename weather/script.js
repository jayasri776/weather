function fetchWeather() {
  const city = document.getElementById("cityInput").value || "Kampala";
  document.getElementById("temperature").textContent = "22°C";
  document.getElementById("feelsLike").textContent = "Feels like 22°C";
  document.getElementById("condition").textContent = "Sunny";
  document.getElementById("forecastList").innerHTML = `
    <li>Tue: 25°C</li>
    <li>Wed: 26°C</li>
    <li>Thu: 25°C</li>
  `;
}

function changeDay(direction) {
  alert(
    direction === 1
      ? "Next day's weather coming soon!"
      : "Previous day's weather coming soon!"
  );
}

function changeCity() {
  document.getElementById("cityInput").focus();
}

function refreshWeather() {
  fetchWeather();
}

document.getElementById("readMore").addEventListener("click", () => {
  alert("Detailed weather info will be added soon!");
});
