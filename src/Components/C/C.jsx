import React from "react";

const C = ({ set }) => {
  const sendData = () => {
    set("Hello World From child");
  };

  return (
    <div>
      <button onClick={sendData}>Press</button>
    </div>
  );
};

export default C;
