import "./components/weatherToday.js";
import "./components/weatherHours.js";
import "./components/weatherDays.js";

const getWeatherOf = async function (position) {
  try {
    const { latitude, longitude } = position.coords;

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&lang=fr&appid=00147bbb4e2f6559c355a3bb13010936`
    );
    const res1 = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&units=metric&lang=fr&appid=00147bbb4e2f6559c355a3bb13010936`
    );

    let cityName = "";
    try {
      const resL = await fetch(
        `https://api-adresse.data.gouv.fr/reverse/?lon=${longitude}&lat=${latitude}`
      );
      const userLocate = await resL.json();
      cityName = userLocate.features[0].properties.city;
    } catch (error) {
      console.error(error);
    }

    const data = await res.json();
    const data2 = await res1.json();

    updateUI(data, data2, cityName);
  } catch (error) {
    console.error(error);
  }
};

const getWeatherByCoords = async function (latitude, longitude) {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&lang=fr&appid=00147bbb4e2f6559c355a3bb13010936`
    );
    const res1 = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&units=metric&lang=fr&appid=00147bbb4e2f6559c355a3bb13010936`
    );

    let cityName = "";
    try {
      const resL = await fetch(
        `https://api-adresse.data.gouv.fr/reverse/?lon=${longitude}&lat=${latitude}`
      );
      const userLocate = await resL.json();
      cityName = userLocate.features[0].properties.city;
    } catch (error) {
      console.error(error);
    }

    const data = await res.json();
    const data2 = await res1.json();

    updateUI(data, data2, cityName);
  } catch (error) {
    console.error(error);
  }
};

const updateUI = function (data, data2, cityName) {
  const todayComp = document.querySelector("weather-today");
  const hourlyComp = document.querySelector("weather-hourly");
  const dailyComp = document.querySelector("weather-daily");

  if (todayComp) todayComp.update(data, cityName);
  if (hourlyComp) hourlyComp.update(data2.list);
  if (dailyComp) dailyComp.update(data2.list);
};

const searchCity = async function (cityName) {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
        cityName
      )}&limit=5&appid=00147bbb4e2f6559c355a3bb13010936`
    );
    const cities = await res.json();

    const suggestionsDiv = document.getElementById("suggestions");
    suggestionsDiv.innerHTML = "";

    if (cities.length > 0) {
      cities.forEach((city) => {
        const div = document.createElement("div");
        div.className = "suggestion-item";
        div.textContent = `${city.name}${
          city.state ? ", " + city.state : ""
        }, ${city.country}`;

        div.addEventListener("click", () => {
          getWeatherByCoords(city.lat, city.lon);
          document.getElementById("citySearch").value = city.name;
          suggestionsDiv.style.display = "none";
        });

        suggestionsDiv.appendChild(div);
      });
      suggestionsDiv.style.display = "block";
    } else {
      suggestionsDiv.style.display = "none";
    }
  } catch (error) {
    console.error(error);
  }
};

window.addEventListener("DOMContentLoaded", () => {
  navigator.geolocation.getCurrentPosition(getWeatherOf);

  const cityInput = document.getElementById("citySearch");
  const searchBtn = document.getElementById("searchBtn");
  const geolocBtn = document.getElementById("geolocBtn");

  let searchTimeout;

  cityInput.addEventListener("input", (e) => {
    clearTimeout(searchTimeout);
    if (e.target.value.length >= 2) {
      searchTimeout = setTimeout(() => {
        searchCity(e.target.value);
      }, 300);
    } else {
      document.getElementById("suggestions").style.display = "none";
    }
  });

  searchBtn.addEventListener("click", async () => {
    const cityName = cityInput.value;
    if (cityName.length >= 2) {
      const res = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
          cityName
        )}&limit=1&appid=00147bbb4e2f6559c355a3bb13010936`
      );
      const cities = await res.json();
      if (cities.length > 0) {
        getWeatherByCoords(cities[0].lat, cities[0].lon);
        document.getElementById("suggestions").style.display = "none";
      }
    }
  });

  cityInput.addEventListener("keypress", async (e) => {
    if (e.key === "Enter") {
      const cityName = cityInput.value;
      if (cityName.length >= 2) {
        const res = await fetch(
          `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
            cityName
          )}&limit=1&appid=00147bbb4e2f6559c355a3bb13010936`
        );
        const cities = await res.json();
        if (cities.length > 0) {
          getWeatherByCoords(cities[0].lat, cities[0].lon);
          document.getElementById("suggestions").style.display = "none";
        }
      }
    }
  });

  geolocBtn.addEventListener("click", () => {
    navigator.geolocation.getCurrentPosition(getWeatherOf);
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-container")) {
      document.getElementById("suggestions").style.display = "none";
    }
  });
});
