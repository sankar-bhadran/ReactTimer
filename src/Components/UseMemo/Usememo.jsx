import React, { useMemo, useState } from "react";
import User from "../Todo/user";
const Usememo = () => {
  const userList = [
    { id: 1, name: "Sankar" },
    { id: 2, name: "Akash" },
    { id: 3, name: "Akhilesh" },
    { id: 4, name: "Aysuh" },
    { id: 5, name: "Adarsh" },
  ];
  const [users, setUsers] = useState(userList);
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  // const Display = useMemo(() => {
  //   return <User user={users} />;
  // }, [users]);

  const Display = useMemo(() => {
    return <User user={users} />;
  }, [users]);

  const enterName = (e) => {
    let value = e.target.value;
    setUsers([...users, { id: users.length + 1, name: value }]);
  };

  return (
    <div>
      <h1>UseMemo</h1>
      {/* <User user={users} /> */}
      {Display}
      <input type="text" onBlur={enterName} />
      <h2>{count}</h2>
      <button onClick={increment}>Increment</button>
    </div>
  );
};

export default Usememo;
