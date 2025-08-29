async function getWeather() {
  const city = document.getElementById("city").value;
  const apiKey ="a64417c5a20631a1d3cbc257f713094a";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=tr`;

  const response = await fetch(url);
  const data = await response.json();

  document.getElementById("result").innerHTML = `
    <h2>${data.name}</h2>
    <p>Sıcaklık: ${data.main.temp}°C</p>
    <p>Durum: ${data.weather[0].description}</p>
  `;
}
