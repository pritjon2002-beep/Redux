import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";

export default function Addform() {
  const [task, setTask] = useState("");
  const dispatch = useDispatch();

  const submitHandler = (evt) => {
    evt.preventDefault();
    console.log(task);
    dispatch(addTodo(task));
    setTask("");
  };
  let inputHandler = (event) => {
    event.preventDefault();
 setTask(event.target.value);
  }
  return (
    <>
      <form action="" onSubmit={submitHandler}>
        <input
          type="text"
          value={task}
          placeholder="Add Todo"
          onChange={inputHandler}
        />
        <button type="">Add task</button> 
      </form>
    </>
  );
}
