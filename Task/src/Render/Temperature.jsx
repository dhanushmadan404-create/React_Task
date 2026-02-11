
import React from 'react'
import { useState } from 'react'
import "./Temperature.css"

const Temperature = () => {

  const [temperature, setTemperature] = useState(0);
  
  function addOne(){
      setTemperature(temperature+1)
  }

  function subOne(){
      setTemperature(temperature-1)
  }

  const CssComponent={
    border:"2px solid black"
  }

  return (
    <div className='container'>
        <h1 className='flex justify-center items-center'>Select Your Range of Temperature</h1>
        <input type="number" placeholder='Enter your temperature' value={temperature} onChange={(e) => setTemperature(Number(e.target.value))}/>
        <p className={{CssComponent}}>Current Temperature: {temperature}°C</p>
        <div className='buttons'>

        <button onClick={addOne}>Inc</button>
        <button onClick={subOne}>Dec</button>
        </div>
    </div>
  )
}

export default Temperature