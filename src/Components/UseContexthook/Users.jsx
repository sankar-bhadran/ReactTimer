import React from "react";
import Details from "./Details";
import { useContext } from "react";
import UserContext from "../Context/UserContext";
const Users = () => {
  const data = useContext(UserContext);
  return (
    <div>
      <h2>Users : {data}</h2>
      <Details />
    </div>
  );
};

export default Users;
