let apiKey = "3816ad45b296107a4bfa40d849254391";

function getWeather() {

  let city = document.getElementById("city").value;

  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  fetch(url)
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {

      if (data.cod == "404") {
        alert("City not found ❌");
        return;
      }

      document.getElementById("location").innerText = data.name;
      document.getElementById("temp").innerText =
        "Temperature: " + data.main.temp + "°C";
      document.getElementById("condition").innerText =
        "Condition: " + data.weather[0].main;

    })
    .catch(function (error) {
      alert("Network / API problem ❌");
      console.log(error);
    });
}
