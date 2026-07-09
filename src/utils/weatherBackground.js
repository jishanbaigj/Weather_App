export function getBackground(weather) {
  if (!weather) {
    return "from-sky-500 via-blue-600 to-indigo-900";
  }

  const condition = weather.weather[0].main;

  switch (condition) {
    case "Clear":
      return "from-sky-400 via-cyan-300 to-blue-500";

    case "Clouds":
      return "from-gray-400 via-slate-500 to-slate-700";

    case "Rain":
      return "from-slate-600 via-slate-700 to-gray-900";

    case "Snow":
      return "from-gray-100 via-blue-100 to-slate-300";

    case "Thunderstorm":
      return "from-slate-900 via-indigo-900 to-black";

    case "Mist":
    case "Fog":
      return "from-gray-300 via-gray-500 to-gray-700";

    default:
      return "from-blue-500 via-cyan-500 to-indigo-700";
  }
}