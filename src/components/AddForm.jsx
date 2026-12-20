import { useState } from "react";

export default function Addform(){

    const [task, setTask] = useState("");

    const submitHandler = (evt) => {
        evt.preventDefault();
        console.log(task);
        
    }
        return(
        <>
        <form action="" onSubmit={submitHandler}>
            <input type="text" placeholder="Add Todo" onChange={(e)=> setTask(e.target.value)} />
            <button type="">Add task</button>
        </form>
        </>
    )
}