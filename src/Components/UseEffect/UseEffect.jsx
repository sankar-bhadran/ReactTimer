import React, { useEffect, useState } from "react";
import { Custom } from "../Custom/Custom";

const UseEffect = () => {
  // const { userData, fetchData } = Custom(
  //   "https://jsonplaceholder.typicode.com/users"
  // );
  const [data, setData] = useState([]);
  // const fetchData = async function () {
  //   try {
  //     const data = await fetch("https://jsonplaceholder.typicode.com/users");
  //     const result = await data.json();
  //     setData(result);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };
  //   const fetchData = async () => {
  //     try {
  //       const data = await fetch("https://jsonplaceholder.typicode.com/users");
  //       const result = await data.json();
  //       setData(result);
  //     } catch (error) {
  //       console.log(error);
  //     }
  //   };

  async function fetchData() {
    try {
      const data = await fetch("  ");
      const result = await data.json();
      setData(result);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchData();
    console.log("useEffect is running");
  }, []);
  // console.log(data);

  return (
    <div>
      <div>
        <ul>
          {/* {data.map((el) => (
            <li key={el.id}>{el.name}</li>
          ))} */}

          {Array.isArray(data) ? (
            data.map((el) => <li key={el.id}>{el.name}</li>)
          ) : (
            <li>Loading...</li> // Display a loading message or handle the case when the data is not yet available
          )}
        </ul>
      </div>
    </div>
  );
};

export default UseEffect;
