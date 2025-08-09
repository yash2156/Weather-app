import React from 'react';
import searchlogo from '../assets/searchlogo.png';
import location from '../assets/location.png';
import logo from '../assets/logo.jpg';
import {useState} from 'react'
import { toast } from 'react-toastify';
import axios from 'axios';


const Navbar = ({onCitySearch,onLocationFetch}) => {
    const [searchQuery, setSearchQuery] = useState('')

    const handleSearchQuerry = (e) =>{
        setSearchQuery(e.target.value)
    }
    const handleSearchSubmit = async(e) => {
        e.preventDefault();
        if (!searchQuery) return;
        try{
            const encodedCity = encodeURIComponent(searchQuery);
            const response =await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${encodedCity}&appid=7787df62deb7df7569e4597a1f9f62ee&units=metric`);
            if (response.data && response.data.name){
                onCitySearch(searchQuery);
                 setSearchQuery('');
            }else{
                toast.error("City not found, please try again");
            }
           
           
        }catch (error){
            toast.error("city not found , please enter valid city");
        }
    };
    const handleLocationClick = () => {
        if(navigator.geolocation){
            navigator.geolocation.getCurrentPosition((pos)=>{
                const { latitude, longitude } = pos.coords;
                onLocationFetch(latitude, longitude);
                setSearchQuery('')
            },(error)=>{
                console.log (error)
                toast.error("Geolocation is not supported by your browser")
            })
        }
    }
  return (
    <div className="m-4">
      <div className="flex flex-col items-center justify-between gap-4 lg:flex-row">
        {/*logo*/}
        <img src={logo} alt="logo"className='w-20 select-none'/>
        {/*search bar*/}
        <form onSubmit={handleSearchSubmit} className="relative flex items-center w-full max-w-md bg-white rounded-lg shadow-md">
            <img src={searchlogo} alt ='search' className='absolute left-3 w-6 h-4 text-gray-400 select-none' />
            <input 
              type="text"
               value={searchQuery}
              onChange={handleSearchQuerry}
              placeholder="search for your preferred city..."
              className="w-full py-2 pl-10 pr-4 text-gray-700 placeholder-gray-400 border-none rounded-lg outline-none"
              />
              <button type='submit' className="bg-[#050e1fde] text-white px-5 py-2">
                Search
              </button>
        </form>
        <div onClick={handleLocationClick} className="flex items-center gap-3 px-4 text-sm font-medium text-white bg-green-500 rounded cursor-pointer ">
            {/* <img src={location} alt="location" className='absolute w-7 right-60 h-6'/> */}
            <p>current Location</p>
        </div>
      </div>
    </div>
  )
}

export default Navbar;
