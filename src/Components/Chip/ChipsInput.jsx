import React, { useEffect, useState } from "react";
import "./style.css";
function ChipsInput() {
  const [data, setData] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const handleData = (e) => {
    setInputValue(e.target.value);
  };

  const submitData = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (inputValue.trim() !== "") {
        setData([...data, { id: data.length, imp: inputValue }]);
        setInputValue("");
      }
    }
  };

  const handleDelete = (id) => {
    const newData = data.filter((val) => {
      return val.id !== id;
    });
    setData(newData);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        margin: "40px 0",
      }}
    >
      <h2>Chips Input</h2>
      <input
        type="text"
        value={inputValue}
        placeholder="Type a chip and press tag"
        style={{ padding: "8px", width: "200px" }}
        onChange={handleData}
        onKeyPress={submitData}
      />
      <div
        style={{
          marginTop: "15px",
          display: "flex",
          alignItems: "center",
          gap: "25px",
        }}
      >
        {data.map((val) => (
          <div
            style={{
              backgroundColor: "lightgray",
              borderRadius: "20px ",
              padding: "10px 15px",
              display: "flex",
              alignItems: "center",
            }}
            key={val.id}
          >
            {val.imp}
            <button
              style={{
                color: "red",
                backgroundColor: "transparent",
                border: "none",
                cursor: "pointer",
                marginLeft: "6px",
                fontSize: "25px",
              }}
              onClick={() => handleDelete(val.id)}
            >
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ChipsInput;
