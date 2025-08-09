import React from 'react'
import sun from '../assets/sun.png';
import Clock from './Clock';
import sunrise from '../assets/sunrise.png';
import sunset from '../assets/sunset.png';
import humidity from '../assets/humidity.png';
import wind2 from '../assets/wind2.png'
import pressure from '../assets/pressure.png';
import uv from '../assets/uv.png'
import ForeCast from './ForeCast';
import axios from 'axios';
import { useEffect, useState } from 'react';

const CityAndTime = ({ cityName, lat, lon, setLat, setLon }) => {
    const [weatherData ,setWeatherData]= useState(null)
    const [forecastData, setForecastData] = useState(null);
    const [UVIndex, setUVIndex] = useState(null);

    const fetchData = async ()=>{
        try {
            const encodedCity = encodeURIComponent(cityName);
            let url;
            if(encodedCity){
                url=`https://api.openweathermap.org/data/2.5/weather?q=${encodedCity}&units=metrics&&appid=7787df62deb7df7569e4597a1f9f62ee`;
            }else if (lat && lon){
                url=`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metrics&&appid=7787df62deb7df7569e4597a1f9f62ee`;
            }else {
                toast.error("Missing city name or coordinates")
            }
            const currentWeather = await axios.get(url)
            setWeatherData(currentWeather.data);

            const {coord} = currentWeather.data;
            setLat(coord.lat);
            setLon(coord.lon);

            const forecast =await axios.get(`https://api.openweathermap.org/data/2.5/forecast?lat=${coord.lat}&lon=${coord.lon}&units=metric&appid=7787df62deb7df7569e4597a1f9f62ee`);
            setForecastData(forecast.data);

            const uv = await axios.get(`https://api.openweathermap.org/data/2.5/uvi?lat=${coord.lat}&lon=${coord.lon}&appid=7787df62deb7df7569e4597a1f9f62ee`);
            setUVIndex(uv.data.value);
        } catch (error){
            console.log(error)
        }
    }
    useEffect (() =>{
        if(!cityName && (!lat || !lon)) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const { latitude, longitude } = pos.coords;
                    setLat(latitude);
                    setLon(longitude);
                    fetchData(latitude, longitude);
                },
                (error)=>{
                    console.log("Geolocation error:", error);
                    toast.error("Location access denied .please enter a city manually")
                }
            )
        }else{
            fetchData(lat,lon);
        }
    }, [cityName, lat, lon])
    if(!weatherData || !forecastData){
        return <div className='flex items-center justify-center text-white text-2xl md:text-6xl'>Loading...</div>
    }
    const { main, weather, sys, wind } = weatherData;
    const{list}=forecastData

    const weatherIconUrl = `http://openweathermap.org/img/wn/${weather[0].icon}@2x.png`


  return (
    <>
    <div className='flex flex-col xl:flex-row gap-4'>
      {/*Left section :city and time*/}
      <div className='w-full xl:w-1/3 h-auto md:h-72 bg-[#050e1fde] shadow-2xl shadow-black rounded-g text-white p-4 flex flex-col justify-between items-center'>
      <h1 className='text-2xl md:text-3xl font-bold'>{cityName || weatherData.name}</h1>
      <img src={sun} alt ="weatherImage" className='w-10 select-none'/>
      <Clock/>
      </div>
      {/*Right section : weather details*/}
      <div className='flex-grow h-auto md:h-72 bg-[#050e1fde] shadow-2xl rounded-lg text-white p-4 flex flex-col justify-around md:flex-row items-center md:items-stretch gap-4'>
        {/*temperature and sunrise and sunset*/}
        <div className='flex flex-col items-center justify-between xl:justify-center gap-6 md:gap-4'>
            <h1 className='text05xl md:text-7xl font-bold'>{main.temp}&#8451;</h1>
            <p className='text-center'>
                Feels like:<span className='text-lg md:text-xl ml-2 font-bold'>{main.feels_like}&#8451;</span>
            </p>
            <div className='flex flex-col md:flex-row items-center gap-4 display'>
                <div className='flex items-center gap-2'>
                    <img src={sunrise} alt ="sunrise"className='h-8 md:h-10 select-none'/>
                    <div className='text-center'>
                        <h6>Sunrise</h6>
                        <p>{new Date(sys.sunrise * 1000).toLocaleTimeString()}</p>
                    </div>
                </div>
                <div className='flex items-center gap-2'>
                    <img src={sunset} alt ="sunset"className='h-8 md:h-10 select-none'/>
                    <div className='text-center'>
                        <h6>Sunset</h6>
                        <p>{new Date(sys.sunset * 1000).toLocaleTimeString()}</p>
                    </div>
                </div>
            </div>
        </div>
        {/*main weather icon*/ }
        <div className='flex flex-col justify-center items-center'>
            <img src ={weatherIconUrl} alt ='sun'className='w-25 h-20 md:w-25 md:h-52 select-none'/>
            <p className='font-bold text-xl md:text-3xl'>{[weather[0].description]}</p>
        </div>
        {/*additional weather information*/}
        <div className='md:grid md:grid-col-2 flex flex-row justify-between gap-2 md:p-4 display grid-cols-2'>
            <div className='flex flex-col items-center gap-2'>
                <img src={humidity} alt='humidity ' className='h-8 md:h-10 select-none'/>
                <p>{main.humidity}%</p>
                <h6>Humidity</h6>
            </div>
            <div className='flex flex-col items-center gap-2'>
                <img src={wind2} alt='windspeed ' className='h-8 md:h-10 select-none'/>
                <p>{wind.speed} km/h</p>
                <h6>Wind Speed</h6>
            </div>
            <div className='flex flex-col items-center gap-2'>
                <img src={pressure} alt='pressure' className='h-8 md:h-10 select-none'/>
                <p>{main.pressure} hPa</p>
                <h6>Pressure</h6>
            </div>
             <div className='flex flex-col items-center gap-2'>
                <img src={uv} alt='uv' className='h-8 md:h-10 select-none'/>
                <p>{UVIndex !== null ? UVIndex :'N/A'}</p>
                <h6>UV</h6>
            </div>
        </div>
      </div>
    </div>
    <ForeCast  forecast={list} />
    </>
    
  );
};

export default CityAndTime
