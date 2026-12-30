import { WEATHER_API_KEY } from "./scriptt.js";

async function fetchData() {
  try {
    console.log("Fetching...");
    const apiKey = WEATHER_API_KEY; 
    const city = document.getElementById("cityInput").value.trim();
    const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`);

    if (!response.ok) {
      throw new Error("Could not fetch weather data");
    }

    const data = await response.json();
    console.log(data);
    
    document.getElementById("weatherResult").innerHTML = `
      <h3>${data.location.name}, ${data.location.country}</h3>
      <p>Temperature: ${data.current.temp_c}°C</p>
      <p>Condition: ${data.current.condition.text}</p>
    `;
  } catch (error) {
    console.error(error);
  }
}


document.getElementById("fetchBtn").addEventListener("click", fetchData);