import axios from 'axios';
import React, { useState } from 'react';

const Home = () => {

    const [data, setData] = useState('');
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);



    const weatherData = async () => {
         if (!data || data.trim() === '') {
    alert("Data to daal de bhai 😄");
    return;
  }

  try {
    setLoading(true);
    setError('');

    const response = await axios.get(
      `http://api.weatherapi.com/v1/current.json?key=70480af03621472f8fb65737250410&q=${data}&aqi=yes`
    );

    setWeather(response.data);

  } catch (err) {
    setError("Location galat hai bhai ya server issue hai ⚠️");
    setWeather(null);
  } finally {
    setLoading(false);
  }
};

    

    function userInput(e){
        setData(e.target.value.trimStart())
    }

    function submitHandler(e){
        e.preventDefault()
        weatherData()
        setData('')
    }

   return (
  <div className="w-full my-5 flex items-center flex-col lg:h-[80vh] lg:flex-row  gap-6">

    {/* FORM SECTION */}
    <div className="w-full lg:w-1/2  flex justify-center items-center">
      <form
        onSubmit={submitHandler}
        className="w-[95%] sm:w-[80%] lg:w-[70%] flex lg:h-[40vh] justify-center flex-col items-center border py-8 gap-6 shadow-2xs px-5"
      >
        <h1 className="px-4 py-2 w-full text-center bg-cyan-500 rounded">
          Location daal bhai......
        </h1>

        <input
          type="text"
          placeholder="Maalik bata kaha ki chahiye"
          className="w-full border-2 px-4 py-2 rounded"
          value={data}
          onChange={userInput}
        />

        <button
          type="submit"
          disabled={loading}
          className={`w-full sm:w-auto px-6 py-2 rounded-lg transition
          ${loading
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-amber-700 active:scale-95'
          }`}
        >
          {loading ? "Checking..." : "kar lete h check"}
        </button>
      </form>
    </div>

    {/* WEATHER SECTION */}
    <div className="w-full lg:w-1/2 bg-amber-500 p-4 flex flex-col gap-5 items-center lg:h-[40vh] border-2 mx-2">
      <h1 className="bg-gray-700 px-4 py-2 rounded">
        Weather Details
      </h1>

      {loading && <p className="text-white">Loading weather...</p>}
      {error && <p className="text-red-700 font-bold">{error}</p>}

      {weather && (
        <div className="w-full sm:w-[90%] lg:w-[80%] border p-5 flex flex-col gap-6 bg-amber-400 rounded">

          {/* LOCATION INFO */}
          <div className="flex flex-col sm:flex-row gap-4 text-center sm:text-left justify-between">
            <h2 className="font-bold">
              Location: <span className="font-normal">{weather.location.name}</span>
            </h2>
            <h3 className="font-bold">
              Country: <span className="font-normal">{weather.location.country}</span>
            </h3>
            <h3 className="font-bold">
              State: <span className="font-normal">{weather.location.region}</span>
            </h3>
          </div>

          {/* WEATHER DATA */}
          <div className="flex flex-col gap-3">
            <p>🌡 Temperature: {weather.current.temp_c}°C</p>
            <p>☁ Condition: {weather.current.condition.text}</p>
            <p>💨 Wind: {weather.current.wind_kph} kph</p>
            <p>💧 Humidity: {weather.current.humidity}%</p>
          </div>

        </div>
      )}
    </div>
  </div>
);

}

export default Home;
