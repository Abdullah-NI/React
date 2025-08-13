import { useSelector } from "react-redux"
import AddForm from "./AddForm"
import { useDispatch } from "react-redux";
import { deleteTodo, markAsDone } from "../features/todo/todoSlice";

export default function Todo(){
    const todos=useSelector((state)=>state.todos)
    console.log(todos)
    const dispatch=useDispatch()

    const deleteHandler=(id)=>{
        console.log(id)
        dispatch(deleteTodo(id))
    }

    const markHandler=(id)=>{
        console.log(id)
        dispatch(markAsDone(id))
    }
    return (
        <>
        <AddForm/>
        <h2>Todos List</h2>
        <ul>
            {todos.map((todo)=>(
                <li  style={todo.isDone ? {textDecoration:"line-through"}:{}} key={todo.id}>{todo.task}
                <button onClick={()=>deleteHandler(todo.id)}>Delete</button>
                <button onClick={()=>markHandler(todo.id)}>Mark As Done</button>
                </li>
                
            ))}
        </ul>
        </>
    )
}