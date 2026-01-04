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
    setError("Location galat hai bhai ya server issue hai ⚠️",err);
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
        <div className='w-full h-180 my-5 lg:flex  items-center '>
            <div className=' lg:w-1/2 w-full h-full flex flex-col justify-center ms-3 my-2 '>
            <form onSubmit={submitHandler} className='flex flex-col items-center border lg:h-100 justify-center mx-2 shadow-2xs'>
                <h1 className=' mt-6 px-4 py-2 w-[80%] bg-cyan-500 rounded'>Location daal bhai......</h1>

                <input type="text"
                placeholder=' Maalik bata kaha ki chahiye'
                className=' w-[80%] border-2 mt-4 mb-10 px-4 py-2 rounded' 
                value={data}
                onChange={userInput}
                />

                <button
                type='submit'
                disabled={loading} 
                className={`border mx-5 py-2 px-4 rounded-lg 
                ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-amber-700 active:scale-95'}`}
                >{loading ? "Checking..." : "kar lete h check"}
                </button>
            </form>
            </div>


            <div className='border-2 lg:w-full h-full w-full  mx-2 my-2 bg-amber-500 p-4 flex flex-col justify-center gap-5 items-center'>
                <h1 className='bg-gray-700 w-fit px-4 py-2 rounded '>weather details</h1>
                {loading && <p className="text-white">Loading weather...</p>}
                {error && <p className="text-red-700 font-bold">{error}</p>}
            
{weather  &&(
                <div className='border h-100 w-[80%] px-15 py-10 flex flex-col gap-15 '>
                    <div className='flex gap-10 bg-amber-400 justify-center items-center py-3 px-3 rounded' >
                        <h2 className='font-bold text-2xl'>location: <span className='text-lg font-normal'>{weather.location.name}</span></h2>
                        <h3 className='font-bold text-2xl'>Country: <small className='text-lg font-normal'>{weather.location.country} </small></h3>
                        <h3 className='font-bold text-2xl'><big>state:</big> <small className='text-lg font-normal'>{weather.location.region}</small></h3>
                    </div>
                    <div className='flex flex-col gap-4'>
                 <p className='font-bold text-2xl'>🌡 Temperature: <span className='text-lg font-normal'>  {weather.current.temp_c}°C</span></p>
                <p className='font-bold text-2xl'>☁ Condition: <span className='text-lg font-normal'>{weather.current.condition.text}</span></p>
                <p className='font-bold text-2xl'>💨 Wind: <span className='text-lg font-normal'>{weather.current.wind_kph} kph</span></p>
                <p className='font-bold text-2xl'>💧 Humidity: <span className='text-lg font-normal'>{weather.current.humidity}%</span></p>
                    </div>
                </div>
)}
            </div>  
        </div>
    );
}

export default Home;
