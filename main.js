const API_KEY = "2a3e50c0f383b1663179054c64e07a37";

document.getElementById("btn").addEventListener("click", () => {
  const city = document.getElementById("city").value;
  getWeather(city);
});

async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&lang=ja&units=metric`;

  const res = await fetch(url);     // APIを叩く
  const data = await res.json();    // JSONをJSオブジェクトに変換

  console.log(data); // デバッグ用

  document.getElementById("result").innerHTML = `
    <h2>${data.name} の天気</h2>
    <p>気温：${data.main.temp}℃</p>
    <p>天気：${data.weather[0].description}</p>
  `;
}
