import React, { useEffect, useState } from "react";

const Timer = () => {
  const [time, setTime] = useState(0);
  const [active, setActive] = useState(false);
  const startTimer = () => {
    setActive(!active);
  };

  const resetTimer = () => {
    setActive(false);
    setTime(0);
  };

  useEffect(() => {
    let interval = null;
    if (active) {
      interval = setInterval(() => {
        setTime((time) => time + 1);
      }, 1000);
    } else if (!active && time !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [active, time]);

  return (
    <div>
      <div>
        <h1>{time}s</h1>
        <button onClick={startTimer}>{active ? "Pause" : "Start"}</button>
        <button onClick={resetTimer}>Reset</button>
      </div>
    </div>
  );
};

export default Timer;
