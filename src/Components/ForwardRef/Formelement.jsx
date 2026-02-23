import React, { useRef } from "react";
import Myinput from "./Myinput";
const Formelement = () => {
  const ref = useRef(null);
  const handleEdit = () => {
    ref.current.focus();
  };
  return (
    <div>
      <Myinput ref={ref} />
      <button onClick={handleEdit}>Edit</button>
    </div>
  );
};

export default Formelement;
