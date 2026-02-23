import React from "react";

const user = ({ user }) => {
  // console.log(user);
  console.log("rendering");
  return (
    <div>
      <ul>
        {user.map((ele) => (
          <li key={ele.id}>{ele.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default user;
