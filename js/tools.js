export const getIcon = (code) => {
  switch (code) {
    case "01d":
    case "01n":
      return "img/01.svg";
    case "02d":
    case "02n":
      return "img/02.svg";
    case "03d":
    case "03n":
    case "04n":
    case "04d":
      return "img/03.svg";
    case "09d":
    case "09n":
      return "img/09.svg";
    case "10d":
    case "10n":
      return "img/10.svg";
    case "11d":
    case "11n":
      return "img/11.svg";
    case "13d":
    case "13n":
      return "img/13.svg";
    case "50n":
    case "50d":
      return "img/50.svg";
    default:
      return "img/01.svg";
  }
};

export const getViewDate = (timestamp) => {
  let date = new Date(timestamp * 1000);
  let options = {
    weekday: "long",
    month: "long",
    day: "2-digit",
  };
  return date.toLocaleDateString("fr-FR", options);
};

export const getViewTime = (timestamp) => {
  let date = new Date(timestamp * 1000);
  return date.getHours();
};

export const formatDateFr = (dateString) => {
  const date = new Date(dateString);
  const options = {
    weekday: "long",
    day: "2-digit",
    month: "long",
  };
  return date.toLocaleDateString("fr-FR", options);
};