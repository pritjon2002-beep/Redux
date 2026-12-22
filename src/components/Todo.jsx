import { useDispatch, useSelector } from "react-redux";
import Addform from "./AddForm";
import { deleteTodo } from "../features/todo/todoSlice";
import { markAsDone } from "../features/todo/todoSlice";

export default function Todo() {
  const todos = useSelector((state) => state.todos);
  console.log(todos);
  const dispatch = useDispatch();

  const delTodo = (id) => {
    dispatch(deleteTodo(id));
    console.log(id);
  };

  const markDone = (id) => {
    dispatch(markAsDone(id));
  };

  return (
    <>
      <Addform />
      <h1>todos</h1>
      <ul>
        {todos.map((todo) => {
          return (
            <li key={todo.id} style={{ fontSize: "2rem", marginTop: "2rem" }}>
              {" "}
              <span
                style={{
                  textDecoration: todo.isDone ? "line-through" : "none",
                  color: todo.isDone ? "green" : "inherit",
                }}
              >
                {todo.task}
              </span>{" "}
              &nbsp;
              <button
                style={{ fontSize: "2rem" }}
                onClick={() => delTodo(todo.id)}
              >
                delete
              </button>{" "}
              &nbsp;
              <button
                style={{ fontSize: "2rem" }}
                onClick={() => markDone(todo.id)}
              >
                markAsDone
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
