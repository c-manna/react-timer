import React, { useEffect, useState } from 'react';
import './App.css';
export default function () {
  const [time, setTime] = useState(300); // 5 minutes
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (isRunning && time > 0) {
      interval = setInterval(() => {
        setTime((prev) => prev - 1);
      }, 1000);
      console.log(time);
    }

    // Stop when timer reaches 0
    if (time === 0) {
      setIsRunning(false);
    }

    return () => clearInterval(interval);
  }, [isRunning, time]);

  const formatTime = () => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;

    return `${minutes}:${String(seconds).padStart(2, '0')}`;
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>{formatTime()}</h1>

      <button onClick={() => setIsRunning(true)}>Start</button>

      <button onClick={() => setIsRunning(false)}>Pause</button>

      <button
        onClick={() => {
          setTime(300);
          setIsRunning(false);
        }}
      >
        Reset
      </button>

      <br />
      <br />

      <button onClick={() => setTime((t) => t + 30)}>+30 sec</button>

      <button onClick={() => setTime((t) => t + 60)}>+1 min</button>

      <button onClick={() => setTime((t) => t + 300)}>+5 min</button>
    </div>
  );
}
