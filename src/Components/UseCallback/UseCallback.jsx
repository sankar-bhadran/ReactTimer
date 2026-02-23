import React, { useCallback, useState } from "react";
import Todo from "../Todo/Todo";

const UseCallback = () => {
  const [count, setCount] = useState(0);
  const [todo, setTodos] = useState([]);
  const increment = () => {
    setCount(count + 1);
  };

  const addTodos = useCallback(() => {
    return setTodos((prev) => [...prev, `new Entry`]);
  }, [todo]);

  return (
    <div>
      <div>
        <Todo todos={todo} addTodo={addTodos} />
        <h1>{count}</h1>
        <button onClick={increment}>+</button>
      </div>
    </div>
  );
};

export default UseCallback;
