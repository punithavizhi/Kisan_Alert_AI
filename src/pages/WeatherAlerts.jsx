import { useState } from "react";
import {
  Search,
  Thermometer,
  CloudRain,
  Droplets,
  Wind,
  CloudSun,
  AlertTriangle,
} from "lucide-react";

function WeatherAlerts() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const getWeather = async () => {
    if (!city) {
      alert("Please enter city name");
      return;
    }

    setLoading(true);

    try {
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );

      const data = await response.json();

      if (data.cod !== 200) {
        alert("City not found");
        setLoading(false);
        return;
      }

      setWeather(data);
    } catch (error) {
      console.log(error);
      alert("Unable to fetch weather.");
    }

    setLoading(false);
  };

  const irrigationAdvice = () => {
    if (!weather) return "";

    const temp = weather.main.temp;
    const humidity = weather.main.humidity;
    const condition = weather.weather[0].main;

    if (condition === "Rain") {
      return "🌧 Rain is expected. Irrigation is NOT required today.";
    }

    if (temp > 35) {
      return "☀ High temperature detected. Irrigate early morning or evening.";
    }

    if (humidity < 40) {
      return "💧 Low humidity detected. Crops require additional watering.";
    }

    return "✅ Weather conditions are normal. Continue regular irrigation schedule.";
  };

  return (
    <div className="min-h-screen bg-green-50 py-10 px-6">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-bold text-center text-green-700">
          🌦 Weather & Irrigation Alerts
        </h1>

        <p className="text-center mt-4 text-gray-600">
          Get live weather information and smart irrigation advice.
        </p>

        {/* Search */}

        <div className="bg-white rounded-3xl shadow-xl p-8 mt-10">

          <div className="flex gap-4">

            <input
              type="text"
              placeholder="Enter City (Example: Chennai)"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="flex-1 border rounded-xl p-4 text-lg"
            />

            <button
              onClick={getWeather}
              className="bg-green-600 hover:bg-green-700 text-white px-8 rounded-xl"
            >
              <Search size={25} />
            </button>

          </div>

        </div>

        {loading && (

          <h2 className="text-center mt-10 text-2xl font-bold text-green-700">
            Loading Weather...
          </h2>

        )}

        {weather && (

          <>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">

              <div className="bg-white rounded-2xl shadow-lg p-6">

                <Thermometer size={45} className="text-red-500" />

                <h3 className="mt-4 text-gray-500">
                  Temperature
                </h3>

                <h2 className="text-3xl font-bold">
                  {weather.main.temp}°C
                </h2>

              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6">

                <CloudSun size={45} className="text-yellow-500" />

                <h3 className="mt-4 text-gray-500">
                  Weather
                </h3>

                <h2 className="text-2xl font-bold capitalize">
                  {weather.weather[0].description}
                </h2>

              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6">

                <Droplets size={45} className="text-blue-500" />

                <h3 className="mt-4 text-gray-500">
                  Humidity
                </h3>

                <h2 className="text-3xl font-bold">
                  {weather.main.humidity}%
                </h2>

              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6">

                <Wind size={45} className="text-gray-700" />

                <h3 className="mt-4 text-gray-500">
                  Wind Speed
                </h3>

                <h2 className="text-3xl font-bold">
                  {weather.wind.speed} m/s
                </h2>

              </div>

            </div>

            {/* Irrigation */}

            <div className="bg-white rounded-3xl shadow-xl p-8 mt-10">

              <h2 className="text-3xl font-bold text-green-700 flex items-center gap-3">

                <CloudRain />

                AI Irrigation Recommendation

              </h2>

              <div className="bg-green-100 rounded-xl p-6 mt-6">

                <p className="text-lg leading-8">

                  {irrigationAdvice()}

                </p>

              </div>

            </div>

            {/* Weather Alert */}

            <div className="bg-white rounded-3xl shadow-xl p-8 mt-10">

              <h2 className="text-3xl font-bold text-red-600 flex gap-3">

                <AlertTriangle />

                Weather Alert

              </h2>

              <div className="bg-red-100 rounded-xl p-6 mt-6">

                <p className="text-lg">

                  {weather.weather[0].main === "Rain"
                    ? "⚠ Heavy rain expected. Avoid irrigation today."
                    : "✅ No severe weather warning."}

                </p>

              </div>

            </div>

          </>

        )}

      </div>

    </div>
  );
}

export default WeatherAlerts;