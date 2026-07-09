export function getThemeBackground(weather, theme) {
  const condition = weather?.weather?.[0]?.main;

  if (theme === "dark") {
    switch (condition) {
      case "Clear":
        return "from-slate-900 via-indigo-900 to-black";
      case "Clouds":
        return "from-slate-800 via-gray-800 to-black";
      case "Rain":
        return "from-slate-900 via-slate-800 to-gray-900";
      default:
        return "from-slate-900 via-indigo-900 to-black";
    }
  }

  switch (condition) {
    case "Clear":
      return "from-sky-300 via-blue-400 to-cyan-500";
    case "Clouds":
      return "from-gray-300 via-slate-400 to-slate-500";
    case "Rain":
      return "from-slate-500 via-slate-600 to-gray-700";
    default:
      return "from-sky-400 via-blue-500 to-indigo-700";
  }
}
