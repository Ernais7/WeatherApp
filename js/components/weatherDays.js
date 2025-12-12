import { getIcon, formatDateFr } from "../tools.js";

export class WeatherDaily extends HTMLElement {
  update(list) {
    this.innerHTML = "";

    const regroupedByDay = {};

    list.forEach((item) => {
      const date = new Date(item.dt * 1000).toISOString().split("T")[0];
      if (!regroupedByDay[date]) {
        regroupedByDay[date] = [];
      }
      regroupedByDay[date].push(item);
    });

    for (let day in regroupedByDay) {
      const forecasts = regroupedByDay[day];
      const avgTemp =
        forecasts.reduce((sum, item) => sum + item.main.temp, 0) /
        forecasts.length;
      const icon = forecasts[0].weather[0].icon;

      const tmp = ` 
        <span class="dayDays">${formatDateFr(day)}</span> 
        <img src="img/thermo.svg" alt="">
        <span>température moyenne ${Math.round(avgTemp)}°C</span>
        <img class="icon" src="${getIcon(icon)}" alt="">
      `;

      const figure = document.createElement("figure");
      figure.innerHTML = tmp;
      this.appendChild(figure);
    }
  }
}

customElements.define("weather-daily", WeatherDaily);
