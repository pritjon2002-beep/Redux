import { useSelector } from "react-redux";
import Addform from "./AddForm";

export default function Todo(){
  const todos = useSelector((state) => state.todos);
  console.log(todos);
  
    return(
        <>
        <Addform />
        <h1>todos</h1>
        <ul>
            {todos.map((todo) =>{
              return  <li key={todo.id} style={{fontSize: "2rem"}}>{todo.task} </li>
            })}
        </ul>
        </>
    )
}