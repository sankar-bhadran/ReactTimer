import React, { useEffect, useState } from "react";

export const Custom = (url) => {
  const [userData, setUserData] = useState([]);
  const fetchData = async () => {
    try {
      const data = await fetch(url);
      const result = data.json();
      setUserData(result);
    } catch (error) {
      console.log(error);
    }
  };

  return { userData, fetchData };
};
