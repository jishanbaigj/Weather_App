import { useCallback, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  getForecastByCity,
  getForecastByCoords,
  getWeatherByCity,
  getWeatherByCoords,
} from "../Services/weatherApi.js";

export default function useWeather(defaultCity = "Calicut") {
  const [city, setCity] = useState(defaultCity);
  const [coords, setCoords] = useState(null);

  const queryKey = coords ? ["coords", coords.lat, coords.lon] : ["city", city];

  const weatherQuery = useQuery({
    queryKey: ["weather", ...queryKey],
    queryFn: () =>
      coords
        ? getWeatherByCoords(coords.lat, coords.lon)
        : getWeatherByCity(city),
    enabled: Boolean(city || coords),
  });

  const forecastQuery = useQuery({
    queryKey: ["forecast", ...queryKey],
    queryFn: () =>
      coords
        ? getForecastByCoords(coords.lat, coords.lon)
        : getForecastByCity(city),
    enabled: Boolean(city || coords),
  });

  const fetchByCity = useCallback((nextCity) => {
    const cleaned = nextCity.trim();
    if (!cleaned) return;

    setCoords(null);
    setCity(cleaned);
  }, []);

  const fetchByCoords = useCallback((lat, lon) => {
    setCity("");
    setCoords({ lat, lon });
  }, []);

  const error = useMemo(() => {
    const apiError = weatherQuery.error || forecastQuery.error;
    if (!apiError) return "";

    return (
      apiError?.response?.data?.message ||
      apiError.message ||
      "Unable to load weather."
    );
  }, [weatherQuery.error, forecastQuery.error]);

  return {
    city,
    weather: weatherQuery.data,
    forecast: forecastQuery.data,
    loading: weatherQuery.isLoading || forecastQuery.isLoading,
    fetching: weatherQuery.isFetching || forecastQuery.isFetching,
    error,
    fetchByCity,
    fetchByCoords,
  };
}