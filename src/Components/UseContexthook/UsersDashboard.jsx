import React from "react";
import Users from "./Users";
import userContext from "../Context/UserContext";
const UsersDashboard = () => {
  const userName = "Nisha";
  return (
    <div>
      <h1>UsersDashboard</h1>
      <userContext.Provider value={userName}>
        <Users />
      </userContext.Provider>
    </div>
  );
};

export default UsersDashboard;
