import { useState } from "react";
import C from "../C/C";

const P = () => {
  const [dataFromChild, setDataFromChild] = useState("");
  const handleData = (data) => {
    setDataFromChild(data);
  };
  return (
    <>
      <div>
        <h1>{dataFromChild}</h1>
        <C set={handleData} />
      </div>
    </>
  );
};

export default P;
