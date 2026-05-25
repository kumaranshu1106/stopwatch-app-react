import React, { useEffect } from 'react'
import {useState }from 'react';

const App = () => {

  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() =>{
    if (!isRunning) return ;

    const interval = setInterval(() =>{
      setTime((prev) => prev+1);
    },1000);

    return ()=>clearInterval(interval);

  },[isRunning]);

  const formatTime = (totalSeconds) =>{
    const hours = Math.floor(totalSeconds/3600);
    const minutes = Math.floor((totalSeconds%3600)/60);
    const seconds = totalSeconds % 60;

    return `${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;
  }

  const startHandler = ()=>{
    setIsRunning(true);
  }

  const stopHandler = () =>{
    setIsRunning(false);
  }
  const resetHandler = () =>{
    setIsRunning(false);
    setTime(0);
  }

  return (
    <div className='app-container'>
      <p>{formatTime(time)}</p>
      <div className='ss-container'>
        <button className='start-button' onClick={startHandler}>Start</button>
        <button className='stop-button' onClick={stopHandler}>Stop</button>
      </div>
      <div>
        <button className='reset-button' onClick={resetHandler}>Reset</button>
      </div>
    </div>
  )
}

export default App
