import React from 'react'

const ForeCast = ({forecast}) =>{
    // const forecast =[
    //     {temperature: "20°C" , day:"friday",date:"10 june",icon:"⛅"},
    //     {temperature: "22°C" , day:"saturday",date:"11 june",icon:"☀️"},
    //     {temperature: "19°C" ,day:"sunday",date:"12 june",icon:"🌧️"},
    //     {temperature: "21°C" ,day:"monday",date:"13 june",icon:"⛅"},
    //     {temperature: "23°C" ,day:"tuesday",date:"14 june",icon:"☀️"},
    // ]
    // const hourlyForeCast =[
    //     {time: "12:00 PM",icon:"⛅",degree:"26°C",windSpeed:'3km/h'},
    //     {time: "1:00 PM",icon:"☀️",degree:"27°C",windSpeed:'3.5km/h'},
    //     {time: "2:00 PM",icon:"🌤️",degree:"28°C",windSpeed:'4km/h'},
    //     {time: "3:00 PM",icon:"☀️",degree:"29°C",windSpeed:'4.5km/h'},
    //     {time: "4:00 PM",icon:"☀️",degree:"30°C",windSpeed:'5km/h'},
    // ]
    const dailyForeCast = forecast.reduce((acc, item)=>{
        const date  = new Date(item.dt * 1000).toLocaleDateString()
        if(!acc.find(f=> f.date === date)){
            acc.push({
                temperature: `${item.main.temp}°C`,
                day: new Date(item.dt * 1000).toLocaleString('en-EN', { weekday: 'short' }),
                date: date,
                icon: `http://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`
            })
        }
        return acc;
    },[]).slice(0,5)
    
    const hourlyForeCast = forecast.slice(0,5).map(items=>({
        time :new Date(items.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        icon: `http://openweathermap.org/img/wn/${items.weather[0].icon}@2x.png`,
        degree: `${items.main.temp}°C`,
        windSpeed: `${items.wind.speed} km/h`

    }))


  return (
    <div className='flex'>
        <div className='xl:w-96 w-full h-1/2 px-4 py-4 bg-[#050e1fde] shadpw-2xl shadow-black m-4 mt-10 rounded -lg text-white'>
            <h2 className='flex items-center justify-center font-bold text-2xl'>5 days Forcast:</h2>
            {dailyForeCast.map((cast, index)=>(
                <div key={index} className='flex flex-row justify-between items-center p-2'>
                   <img src ={cast.icon} alt="weather icon" className=' select-none w-16 h-16'/>
                    <p className='font-bold items-center'>{cast.temperature}</p>
                    <p className='font-bold'>{cast.day},{cast.date}</p>
                </div>
            ))}
        </div>
        <div className='flex-grow h-auto px-4 py-4 bg-[#050e1fde] shadow-2xl shadow-black m-4 mt-10 rounded-lg text-white'>
            <h1 className='text-2xl font-bold mb-4 flex items-center justify-center'>hourly ForeCast</h1>
            <div className='flex justify-around items-center gap-4 h-54 mt-14 flex-row'>
                {hourlyForeCast.map((hourCast,index)=>( 
                 <div key={index} className='flex flex-col items-center gap-5 bg-[#1c2938] rounded-lg p-4 w-28 text-center shadow-md '>
                    <p className='text-sm font-medium'>{hourCast.time}</p>
                    <img src={hourCast.icon} alt="hourCast icon" className=' w-16 h-16 select-none' />
                    <p>{hourCast.degree}</p>
                    <p>{hourCast.windSpeed}</p>
                </div>
            ))}
            </div>
            
        

        </div>
      
    </div>
  )
}

export default ForeCast
