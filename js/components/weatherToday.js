import { getIcon, getViewDate } from '../tools.js';

export class WeatherToday extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
        <img id="imagePrincipal" />
        <h2></h2>
        <div>
            <p class="locate"></p>
            <p class="date"></p>
        </div>
    `;
  }

  update(data, cityName) {
    this.querySelector("h2").textContent = Math.round(data.main.temp) + "°C";
    this.querySelector("#imagePrincipal").src = getIcon(data.weather[0].icon);
    this.querySelector(".date").textContent = getViewDate(data.dt);
    
    if (cityName) {
        this.querySelector(".locate").textContent = cityName;
    }
  }
}

customElements.define('weather-today', WeatherToday);