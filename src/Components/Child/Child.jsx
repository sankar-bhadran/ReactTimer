import React from "react";
import { useContext } from "react";
import { AppContext } from "../UseContext/Usecontext";

export const Child = () => {
  const { name, age } = useContext(AppContext);
  return (
    <div>
      Child{" "}
      <h1>
        {name}={age}
      </h1>
    </div>
  );
};
