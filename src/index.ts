import "./main.css";

const weatherContainer: HTMLDivElement = document.querySelector(".weather-container")!;
const searchBtn: HTMLButtonElement = document.querySelector(".search-btn")!;
const inputSearch: HTMLInputElement = document.querySelector(".input-search")!;

const API_KEY: string = "a045a1a5356155dc5712ab1318762afa";

interface Weather {
  name: string;
  temp: number;
  description: string;
  cod: number;
}

function fetchData(city: string): void {
  const API = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&APPID=${API_KEY}`;

  fetch(API)
    .then((res) => res.json())
    .then((data) => {
      if (data.cod === 200) {
        const weather: Weather = {
          name: data.name,
          temp: data.main.temp,
          description: data.weather[0].description,
          cod: data.cod,
        };

        weatherContainer.innerHTML = `
          <h3 class="text-[25px]"><b>Name: </b>${weather.name}</h3>
          <h3 class="text-[25px]"><b>Cod: </b>${weather.cod}</h3>
          <h3 class="text-[25px]"><b>Temp: </b>${weather.temp} °C</h3>
          <h3 class="text-[25px]"><b>Description: </b>${weather.description}</h3>
        `;
      } else {
        weatherContainer.innerHTML = "";
        alert("Shahar topilmadi");
      }
    })
    .catch((err) => {
      weatherContainer.innerHTML = `<p>Xatolik: ${err}</p>`;
      console.error("Xatolik:", err);
    });
}

searchBtn.addEventListener("click", (e) => {
  e.preventDefault()
  const city: any = inputSearch.value.trim();
  if (city) {
    fetchData(city);
  } else {
    alert("Iltimos, shahar nomini kiriting.")
  }
});

inputSearch.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});

function init() {
  fetchData("andijan");
}

init();
