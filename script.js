async function getWeather() {
  const city = document.getElementById("cityInput").value;

  console.log("Clicked");

  const apiKey = "0c94582f783d4dbc8f1104220262804";
  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("API Error");
    }

    const data = await response.json();
    console.log(data);

    document.getElementById("weatherBox").classList.remove("hidden");

    document.getElementById("cityName").innerText =
      data.location.name + ", " + data.location.country;

    document.getElementById("temp").innerText =
      "Temperature: " + data.current.temp_c + "°C";

    document.getElementById("condition").innerText =
      "Condition: " + data.current.condition.text;

    // document.getElementById("icon").src =
    //   "https:" + data.current.condition.icon;

  } catch (error) {
    console.log(error);
    alert("Something went wrong");
  }
}