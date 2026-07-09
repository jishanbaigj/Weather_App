import { useEffect, useMemo, useState } from "react";
import {
  Search,
  MapPin,
  LocateFixed,
  CloudRain,
  Cloud,
  Sun,
  Droplets,
  Wind,
  Eye,
  Gauge,
  Sunrise,
  Sunset,
  Compass,
  Umbrella,
  Moon,
  Thermometer,
  Activity,
  Bell,
  Settings,
  Map as MapIcon,
  BarChart3,
  Home,
  Sparkles,
  Navigation,
  Globe2,
  Layers,
  Satellite,
  Zap,
  CalendarDays,
  CloudSun,
  Waves,
  ShieldAlert,
  Palette,
  Languages,
  Volume2,
} from "lucide-react";
import "./index.css";
import WeatherSceneBackground from "./components/WeatherSceneBackground";
import useWeather from "./hooks/useWeather";

const iconMap = {
  Clear: Sun,
  Clouds: Cloud,
  Rain: CloudRain,
  Drizzle: CloudRain,
  Thunderstorm: CloudRain,
  Snow: Cloud,
  Mist: Cloud,
  Fog: Cloud,
  Haze: Cloud,
};

const translations = {
  English: {
    weather: "Weather",
    maps: "Maps",
    analytics: "Analytics",
    settings: "Settings",
    searchPlaceholder: "Search city, e.g. Mumbai, Delhi, London",
    searchButton: "Search",
    useMyLocation: "Use my current location",
    liveMap: "live map",
    noAlerts: "No severe alerts for this location.",
    loading: "Loading premium forecast...",
    applyLocation: "Use location",
    appearance: "Appearance",
    units: "Units",
    wind: "Wind",
    language: "Language",
    notifications: "Notifications",
    animations: "Animations",
    celsius: "Celsius",
    fahrenheit: "Fahrenheit",
    kmh: "km/h",
    mph: "mph",
    dark: "Dark",
    light: "Light",
    system: "System",
  },
  Hindi: {
    weather: "मौसम",
    maps: "मैप",
    analytics: "विश्लेषण",
    settings: "सेटिंग्स",
    searchPlaceholder: "शहर खोजें, जैसे मुंबई, दिल्ली, लंदन",
    searchButton: "खोजें",
    useMyLocation: "मेरी वर्तमान स्थिति उपयोग करें",
    liveMap: "लाइव नक्शा",
    noAlerts: "इस स्थान के लिए कोई गंभीर चेतावनी नहीं।",
    loading: "प्रीमियम पूर्वानुमान लोड हो रहा है...",
    applyLocation: "स्थान उपयोग करें",
    appearance: "दिखावट",
    units: "इकाइयाँ",
    wind: "हवा",
    language: "भाषा",
    notifications: "सूचनाएँ",
    animations: "एनिमेशन",
    celsius: "सेल्सियस",
    fahrenheit: "फ़ारेनहाइट",
    kmh: "किमी/घं",
    mph: "मील/घं",
    dark: "डार्क",
    light: "लाइट",
    system: "सिस्टम",
  },
};

function time(unix, timezone = 0) {
  if (!unix) return "--";
  return new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "UTC",
  }).format(new Date((unix + timezone) * 1000));
}

function hour(unix) {
  if (!unix) return "--";
  return new Intl.DateTimeFormat("en-IN", { hour: "numeric", hour12: true }).format(
    new Date(unix * 1000)
  );
}

function day(unix) {
  return new Intl.DateTimeFormat("en-IN", { weekday: "short" }).format(new Date(unix * 1000));
}

function coord(value, positiveLabel, negativeLabel) {
  if (typeof value !== "number") return "--";
  const label = value >= 0 ? positiveLabel : negativeLabel;
  return `${Math.abs(value).toFixed(2)}°${label}`;
}

function dailyForecast(list = []) {
  const map = new Map();

  list.forEach((item) => {
    const key = new Date(item.dt * 1000).toDateString();
    const old = map.get(key);

    if (!old) {
      map.set(key, {
        dt: item.dt,
        min: item.main.temp_min,
        max: item.main.temp_max,
        condition: item.weather[0].main,
        desc: item.weather[0].description,
        rain: Math.round((item.pop || 0) * 100),
        humidity: item.main.humidity,
        wind: Math.round((item.wind?.speed || 0) * 3.6),
      });
    } else {
      old.min = Math.min(old.min, item.main.temp_min);
      old.max = Math.max(old.max, item.main.temp_max);
      old.rain = Math.max(old.rain, Math.round((item.pop || 0) * 100));
    }
  });

  return Array.from(map.values()).slice(0, 5);
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good Morning";
  if (h < 17) return "Good Afternoon";
  return "Good Evening";
}

export default function App() {
  const { weather, forecast, loading, fetching, error, fetchByCity, fetchByCoords } = useWeather("Mumbai");
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("weather");
  const [unit, setUnit] = useState("Celsius");
  const [themeMode, setThemeMode] = useState("Light");
  const [windUnit, setWindUnit] = useState("km/h");
  const [language, setLanguage] = useState("English");
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  const [mapCenter, setMapCenter] = useState({ lat: 19.076, lon: 72.8777 });
  const [mapLocationLabel, setMapLocationLabel] = useState("Mumbai");

  const condition = weather?.weather?.[0]?.main || "Clouds";
  const desc = weather?.weather?.[0]?.description || "cloudy";
  const WeatherIcon = iconMap[condition] || Cloud;

  const temp = Math.round(weather?.main?.temp ?? 29);
  const feels = Math.round(weather?.main?.feels_like ?? 35);
  const humidity = weather?.main?.humidity ?? 82;
  const wind = Math.round((weather?.wind?.speed ?? 7.8) * 3.6);
  const visibility = Math.round((weather?.visibility ?? 7000) / 1000);
  const pressure = weather?.main?.pressure ?? 1003;
  const timezone = weather?.timezone ?? 0;
  const rainChance = forecast?.list?.[0]?.pop ? Math.round(forecast.list[0].pop * 100) : 0;
  const mapUrl = `https://api.maptiler.com/maps/streets-v4/?key=rSMoUqBn9vXzaVaZenPQ#2.2/${mapCenter.lat}/${mapCenter.lon}`;

  const hourly = forecast?.list?.slice(0, 8) || [];
  const daily = useMemo(() => dailyForecast(forecast?.list), [forecast]);
  const chartData = hourly.length ? hourly : Array.from({ length: 8 }, (_, i) => ({ dt: Date.now() / 1000 + i * 3600, main: { temp: temp + ((i % 3) - 1) }, weather: [{ main: condition }] }));
  const displayTemp = unit === "Fahrenheit" ? Math.round((temp * 9) / 5 + 32) : temp;
  const displayFeels = unit === "Fahrenheit" ? Math.round((feels * 9) / 5 + 32) : feels;
  const displayWind = windUnit === "mph" ? Math.round(wind / 1.609) : wind;
  const resolvedTheme = themeMode === "System" && typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches ? "theme-dark" : themeMode === "Dark" ? "theme-dark" : "theme-light";
  const copy = translations[language] || translations.English;
  const tabs = [
    { id: "weather", label: copy.weather, icon: Home },
    { id: "maps", label: copy.maps, icon: MapIcon },
    { id: "analytics", label: copy.analytics, icon: BarChart3 },
    { id: "settings", label: copy.settings, icon: Settings },
  ];
  const themeOptions = [
    { value: "Dark", label: copy.dark },
    { value: "Light", label: copy.light },
    { value: "System", label: copy.system },
  ];
  const unitOptions = [
    { value: "Celsius", label: copy.celsius },
    { value: "Fahrenheit", label: copy.fahrenheit },
  ];
  const windOptions = [
    { value: "km/h", label: copy.kmh },
    { value: "mph", label: copy.mph },
  ];
  const languageOptions = [
    { value: "English", label: "English" },
    { value: "Hindi", label: "Hindi" },
  ];

  useEffect(() => {
    if (weather?.coord) {
      setMapCenter({ lat: weather.coord.lat, lon: weather.coord.lon });
    }
    if (weather?.name) {
      setMapLocationLabel(weather.name);
    }
  }, [weather]);

  function onSearch(e) {
    e.preventDefault();
    if (!search.trim()) return;
    fetchByCity(search);
    setSearch("");
  }

  function onLocation() {
    navigator.geolocation?.getCurrentPosition((pos) => {
      fetchByCoords(pos.coords.latitude, pos.coords.longitude);
    });
  }

  function onMapLocationApply() {
    fetchByCoords(mapCenter.lat, mapCenter.lon);
    setMapLocationLabel(`Lat ${mapCenter.lat.toFixed(2)}, Lon ${mapCenter.lon.toFixed(2)}`);
  }

  function getCardWeatherClass(condition, icon) {
    const c = String(condition || "").toLowerCase();

    if (icon?.includes("n")) return "weather-card-night";
    if (c.includes("thunder")) return "weather-card-storm";
    if (c.includes("rain") || c.includes("drizzle")) return "weather-card-rain";
    if (c.includes("snow")) return "weather-card-snow";
    if (c.includes("mist") || c.includes("fog") || c.includes("haze")) return "weather-card-fog";
    if (c.includes("cloud")) return "weather-card-cloud";
    return "weather-card-sun";
  }

  const cardWeatherClass = getCardWeatherClass(
    weather?.weather?.[0]?.main,
    weather?.weather?.[0]?.icon
  );

  if (loading) {
    return (
      <main className="page">
        <div className="loader">Loading premium forecast...</div>
      </main>
    );
  }

  return (
    <>
      <WeatherSceneBackground
        condition={weather?.weather?.[0]?.main || "sunny"}
        temperature={typeof weather?.main?.temp === "number" ? weather.main.temp : 28}
        isDay={Boolean(weather?.weather?.[0]?.icon?.includes("d"))}
      />
      <main className={`page ${resolvedTheme} ${cardWeatherClass}`}>
        <div className="backgroundGlow glowOne" />
        <div className="backgroundGlow glowTwo" />

        <section className="appShell premiumShell">
        <aside className="sidebarNav glass">
          <div className="brandMark">
            <CloudSun size={26} />
            <div>
              <strong>SkyCast</strong>
              <span>Weather OS</span>
            </div>
          </div>

          <nav>
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                className={`navItem ${activeTab === id ? "active" : ""}`}
                onClick={() => setActiveTab(id)}
              >
                <Icon size={18} />
                {label}
              </button>
            ))}
          </nav>

          <div className="miniAlert">
            <ShieldAlert size={18} />
            <p>{copy.noAlerts}</p>
          </div>
        </aside>

        <section className="dashboardArea">
          <header className="topbar premiumTopbar">
            <div>
              <p className="eyebrow">{activeTab}</p>
              <h1>{getGreeting()} 👋</h1>
            </div>

            <div className="topActions">
              <button className="iconButton" aria-label="Notifications" title="Notifications">
                <Bell size={20} />
              </button>
              <button className="iconButton" onClick={onLocation} aria-label="Use my current location" title="Use my current location">
                <LocateFixed size={21} />
              </button>
            </div>
          </header>

          <form className="searchBox" onSubmit={onSearch} role="search">
            <Search size={20} aria-hidden="true" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={copy.searchPlaceholder} aria-label={copy.searchPlaceholder} />
            <button type="submit">{copy.searchButton}</button>
          </form>

          {error && <div className="errorBox">{error}</div>}
          {fetching && <div className="updating">Updating weather...</div>}

          {activeTab === "weather" && (
            <WeatherTab
              weather={weather}
              forecast={forecast}
              WeatherIcon={WeatherIcon}
              condition={condition}
              desc={desc}
              temp={displayTemp}
              feels={displayFeels}
              humidity={humidity}
              wind={displayWind}
              windUnit={windUnit}
              visibility={visibility}
              pressure={pressure}
              timezone={timezone}
              hourly={hourly}
              daily={daily}
              rainChance={rainChance}
            />
          )}

          {activeTab === "maps" && <MapsTab weather={weather} temp={displayTemp} wind={displayWind} humidity={humidity} rainChance={rainChance} mapCenter={mapCenter} setMapCenter={setMapCenter} onMapLocationApply={onMapLocationApply} mapLocationLabel={mapLocationLabel} mapUrl={mapUrl} copy={copy} />}
          {activeTab === "analytics" && <AnalyticsTab chartData={chartData} daily={daily} humidity={humidity} wind={displayWind} pressure={pressure} unit={unit} windUnit={windUnit} />}
          {activeTab === "settings" && <SettingsTab unit={unit} setUnit={setUnit} themeMode={themeMode} setThemeMode={setThemeMode} windUnit={windUnit} setWindUnit={setWindUnit} language={language} setLanguage={setLanguage} alertsEnabled={alertsEnabled} setAlertsEnabled={setAlertsEnabled} animationsEnabled={animationsEnabled} setAnimationsEnabled={setAnimationsEnabled} copy={copy} themeOptions={themeOptions} unitOptions={unitOptions} windOptions={windOptions} languageOptions={languageOptions} />}
        </section>
      </section>
    </main>
    </>
  );
}

function WeatherTab({ weather, forecast, WeatherIcon, condition, desc, temp, feels, humidity, wind, windUnit, visibility, pressure, timezone, hourly, daily, rainChance }) {
  return (
    <>
      <section className="mainGrid">
        <div className="heroCard glass">
          <div className="heroContent">
            <div>
              <div className="locationPill">
                <MapPin size={15} />
                {weather?.name || "Mumbai"}, {weather?.sys?.country || "IN"}
              </div>

              <div className="temperature">{temp}<span>°</span></div>
              <h2>{desc}</h2>
              <p className="dateText">
                Feels like {feels}°. {rainChance > 35 ? "Carry an umbrella today." : "A comfortable day for outdoor plans."}
              </p>

              <div className="readout">
                <span><span className="dot" aria-hidden="true" />{coord(weather?.coord?.lat, "N", "S")} {coord(weather?.coord?.lon, "E", "W")}</span>
                <span>local {time(Math.floor(Date.now() / 1000), timezone)}</span>
              </div>
            </div>

            <div className="weatherIcon floatingWeatherIcon">
              <WeatherIcon size={98} strokeWidth={1.3} aria-hidden="true" />
            </div>
          </div>

          <div className="aiSummary">
            <Sparkles size={18} />
            <p><strong>AI Summary</strong> {condition === "Rain" ? "Rain is likely, keep travel flexible and carry protection." : "Weather looks stable with no major disruption expected right now."}</p>
          </div>

          <div className="statsGrid">
            <Stat icon={Sun} title="Feels like" value={`${feels}°`} />
            <Stat icon={Droplets} title="Humidity" value={`${humidity}%`} />
            <Stat icon={Wind} title="Wind" value={`${wind} ${windUnit}`} />
            <Stat icon={Eye} title="Visibility" value={`${visibility} km`} />
          </div>
        </div>

        <div className="sideGrid">
          <Card title="Today's highlights">
            <div className="twoGrid">
              <Info icon={Gauge} title="Pressure" value={`${pressure} hPa`} />
              <Info icon={Umbrella} title="Rain chance" value={`${rainChance}%`} />
              <Info icon={Moon} title="Moon phase" value="Waxing" />
              <Info icon={Activity} title="AQI" value="Good" />
            </div>
          </Card>

          <Card title="Sun cycle">
            <div className="twoGrid">
              <Info icon={Sunrise} title="Sunrise" value={time(weather?.sys?.sunrise, timezone)} />
              <Info icon={Sunset} title="Sunset" value={time(weather?.sys?.sunset, timezone)} />
            </div>
          </Card>
        </div>
      </section>

      <Card title="Hourly forecast">
        <div className="hourlyScroll">
          {(hourly.length ? hourly : Array.from({ length: 8 })).map((item, i) => {
            const Icon = iconMap[item?.weather?.[0]?.main] || CloudRain;
            return (
              <div className="hourCard" key={item?.dt || i}>
                <p>{i === 0 ? "Now" : hour(item?.dt)}</p>
                <Icon size={32} />
                <strong>{Math.round(item?.main?.temp ?? temp)}°</strong>
              </div>
            );
          })}
        </div>
      </Card>

      <Card title="5-day forecast">
        <div className="dailyList">
          {daily.map((item, i) => {
            const Icon = iconMap[item.condition] || CloudRain;
            return (
              <div className="dayRow" key={item.dt}>
                <div className="dayName"><strong>{i === 0 ? "Today" : day(item.dt)}</strong><small>{item.desc}</small></div>
                <Icon size={28} />
                <div className="bar"><span style={{ width: `${Math.min(100, item.max * 3)}%` }} /></div>
                <p>{Math.round(item.max)}°<span>{Math.round(item.min)}°</span></p>
              </div>
            );
          })}
        </div>
      </Card>
    </>
  );
}

function MapsTab({ weather, temp, wind, humidity, rainChance, mapCenter, setMapCenter, onMapLocationApply, mapLocationLabel, mapUrl, copy }) {
  return (
    <section className="tabGrid">
      <div className="mapPanel glass">
        <div className="mapHud">
          <div className="locationPill"><Navigation size={15} /> {mapLocationLabel || weather?.name || "Mumbai"} {copy.liveMap}</div>
          <button type="button" onClick={onMapLocationApply}>{copy.applyLocation}</button>
        </div>
        <div className="mapControls">
          <label>
            <span>Lat</span>
            <input type="number" step="0.0001" value={mapCenter.lat} onChange={(e) => setMapCenter((prev) => ({ ...prev, lat: Number(e.target.value) }))} />
          </label>
          <label>
            <span>Lon</span>
            <input type="number" step="0.0001" value={mapCenter.lon} onChange={(e) => setMapCenter((prev) => ({ ...prev, lon: Number(e.target.value) }))} />
          </label>
        </div>
        <div className="mapVisual">
          <iframe
            title="Interactive weather map"
            className="mapIframe"
            src={mapUrl}
            loading="lazy"
            allowFullScreen
          />
          <div className="radarPulse pulseOne" />
          <div className="radarPulse pulseTwo" />
          <MapPin className="mapPin" size={34} />
          <div className="tempBubble">{temp}°</div>
        </div>
      </div>

      <div className="layerGrid">
        <Layer icon={CloudRain} title="Rain Radar" value={`${rainChance}%`} />
        <Layer icon={Thermometer} title="Temperature" value={`${temp}°C`} />
        <Layer icon={Wind} title="Wind Speed" value={`${wind} km/h`} />
        <Layer icon={Droplets} title="Humidity" value={`${humidity}%`} />
        <Layer icon={Satellite} title="Satellite" value="Ready" />
        <Layer icon={Zap} title="Lightning" value="None" />
      </div>
    </section>
  );
}

function AnalyticsTab({ chartData, daily, humidity, wind, pressure, unit, windUnit }) {
  const temps = chartData.map((x) => {
    const value = Math.round(x.main.temp);
    return unit === "Fahrenheit" ? Math.round((value * 9) / 5 + 32) : value;
  });
  const min = Math.min(...temps);
  const max = Math.max(...temps);

  return (
    <>
      <section className="analyticsGrid">
        <Metric icon={Thermometer} label="Avg temp" value={`${Math.round(temps.reduce((a, b) => a + b, 0) / temps.length)}°`} />
        <Metric icon={Droplets} label="Humidity" value={`${humidity}%`} />
        <Metric icon={Wind} label="Wind" value={`${wind} ${windUnit}`} />
        <Metric icon={Gauge} label="Pressure" value={`${pressure} hPa`} />
      </section>

      <Card title="Temperature trend">
        <div className="chartBox">
          {chartData.map((item, i) => {
            const t = unit === "Fahrenheit" ? Math.round((Math.round(item.main.temp) * 9) / 5 + 32) : Math.round(item.main.temp);
            const height = max === min ? 50 : 24 + ((t - min) / (max - min)) * 64;
            return (
              <div className="chartCol" key={item.dt || i}>
                <span style={{ height: `${height}%` }} />
                <small>{i === 0 ? "Now" : hour(item.dt)}</small>
                <strong>{t}°</strong>
              </div>
            );
          })}
        </div>
      </Card>

      <Card title="Climate insights">
        <div className="insightList">
          {daily.map((item, i) => (
            <div className="insightRow" key={item.dt}>
              <CalendarDays size={18} />
              <span>{i === 0 ? "Today" : day(item.dt)} has {item.rain}% rain probability, humidity around {item.humidity}% and wind near {item.wind} km/h.</span>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}

function SettingsTab({ unit, setUnit, themeMode, setThemeMode, windUnit, setWindUnit, language, setLanguage, alertsEnabled, setAlertsEnabled, animationsEnabled, setAnimationsEnabled, copy, themeOptions, unitOptions, windOptions, languageOptions }) {
  return (
    <section className="settingsGrid">
      <SettingCard icon={Palette} title={copy.appearance} subtitle="Choose your dashboard theme">
        <Segmented value={themeMode} options={themeOptions} onChange={setThemeMode} />
      </SettingCard>
      <SettingCard icon={Thermometer} title={copy.units} subtitle="Temperature preference">
        <Segmented value={unit} options={unitOptions} onChange={setUnit} />
      </SettingCard>
      <SettingCard icon={Wind} title={copy.wind} subtitle="Speed measurement">
        <Segmented value={windUnit} options={windOptions} onChange={setWindUnit} />
      </SettingCard>
      <SettingCard icon={Languages} title={copy.language} subtitle="Interface language">
        <Segmented value={language} options={languageOptions} onChange={setLanguage} />
      </SettingCard>
      <SettingCard icon={Bell} title="Notifications" subtitle="Rain, heatwave and AQI alerts">
        <Toggle checked={alertsEnabled} onChange={setAlertsEnabled} />
      </SettingCard>
      <SettingCard icon={Volume2} title="Animations" subtitle="Weather motion effects">
        <Toggle checked={animationsEnabled} onChange={setAnimationsEnabled} />
      </SettingCard>
    </section>
  );
}

function Card({ title, children }) {
  return <section className="glass card"><div className="cardHeader"><h3>{title}</h3></div>{children}</section>;
}

function Stat({ icon: Icon, title, value }) {
  return <div className="statBox"><Icon size={20} /><span>{title}</span><strong>{value}</strong></div>;
}

function Info({ icon: Icon, title, value }) {
  return <div className="infoBox"><Icon size={21} /><div><span>{title}</span><strong>{value}</strong></div></div>;
}

function Layer({ icon: Icon, title, value }) {
  return <div className="glass layerCard"><Icon size={23} /><span>{title}</span><strong>{value}</strong></div>;
}

function Metric({ icon: Icon, label, value }) {
  return <div className="glass metricCard"><Icon size={22} /><span>{label}</span><strong>{value}</strong></div>;
}

function SettingCard({ icon: Icon, title, subtitle, children }) {
  return <div className="glass settingCard"><div><Icon size={22} /><h3>{title}</h3><p>{subtitle}</p></div>{children}</div>;
}

function Segmented({ value, options, onChange = () => {} }) {
  return (
    <div className="segmented">
      {options.map((option) => {
        const optionValue = typeof option === "string" ? option : option.value;
        const optionLabel = typeof option === "string" ? option : option.label;
        return (
          <button
            key={optionValue}
            className={value === optionValue ? "selected" : ""}
            type="button"
            onClick={() => onChange(optionValue)}
          >
            {optionLabel}
          </button>
        );
      })}
    </div>
  );
}

function Toggle({ checked, onChange = () => {} }) {
  return <button type="button" className={`toggle ${checked ? "on" : ""}`} aria-label="Toggle setting" onClick={() => onChange(!checked)}><span /></button>;
}
