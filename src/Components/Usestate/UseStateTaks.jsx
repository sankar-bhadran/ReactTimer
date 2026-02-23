import React, { useState } from "react";

const UseStateTaks = () => {
  const [color, setColor] = useState(false);
  const changeColor = () => {
    setColor(!color);
  };

  const theme = {
    darkTheme: {
      backgroundColor: "grey",
      color: "white",
      padding: "20px",
    },

    lightTheme: {
      backgroundColor: "white",
      color: "black",
      padding: "20px",
    },
  };

  return (
    <div>
      <div style={color ? theme.darkTheme : theme.lightTheme}>
        <h1>UseStateHook</h1>
      </div>
      <button onClick={changeColor}>CHANGE COLOR</button>
    </div>
  );
};

export default UseStateTaks;
