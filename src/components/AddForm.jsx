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
  };
  return (
    <>
      <form action="" onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="Add Todo"
          onChange={(e) => setTask(e.target.value)}
        />
        <button type="">Add task</button>
      </form>
    </>
  );
}
