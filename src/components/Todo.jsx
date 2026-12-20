import { useDispatch, useSelector } from "react-redux";
import Addform from "./AddForm";
import { deleteTodo } from "../features/todo/todoSlice";

export default function Todo(){
  const todos = useSelector((state) => state.todos);
  console.log(todos);
  const dispatch = useDispatch()

  const delTodo = (id) =>{
    dispatch(deleteTodo(id));
    console.log(id);
    
  }
  
    return(
        <>
        <Addform />
        <h1>todos</h1>
        <ul>
            {todos.map((todo) =>{
              return  <li key={todo.id} style={{fontSize: "2rem"}}>{todo.task} &nbsp;
               <button style={{fontSize: "2rem", marginTop:"2rem"}} onClick={()=>delTodo(todo.id)} >delete</button> 
               </li> 
            })}
        </ul>
        </>
    )
}