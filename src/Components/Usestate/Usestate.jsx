import React from "react";
import { useState } from "react";

const Usestate = () => {
  const [word, setWords] = useState();

  const handleChange = (e) => {
    let value = e.target.value;
    let changedWord = "";
    for (let i = 0; i < value.length; i++) {
      if (i % 2 === 0) {
        changedWord += value[i].toUpperCase();
      } else if (i % 2 === 1) {
        changedWord += value[i].toLowerCase();
      }
    }
    // console.log(changedWord);
    setWords(changedWord);
  };

  return (
    <div className="App">
      <div>
        <h2>Add Letters</h2>
        <input type="text" name="letter" onChange={handleChange} />
        <h1>{word}</h1>
      </div>
    </div>
  );
};

export default Usestate;
