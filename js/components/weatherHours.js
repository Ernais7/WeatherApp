import { getIcon, getViewTime } from '../tools.js';

export class WeatherHourly extends HTMLElement {
  update(list) {
    this.innerHTML = "";

    for (let h = 1; h <= 8; h++) {
        if (!list[h]) break;

        const tmp = `
            <p class="HourCurrentDay">${getViewTime(list[h].dt)}H</p> 
            <img src="${getIcon(list[h].weather[0].icon)}" alt="" /> 
            <p class="TmpCurrentDay">${Math.round(list[h].main.temp)}°C</p>
        `;

        const figure = document.createElement("figure");
        figure.innerHTML = tmp;
        this.appendChild(figure);
    }
  }
}

customElements.define('weather-hourly', WeatherHourly);