import { useState } from "react"
import { v4 as uuidv4 } from 'uuid';

export default function TodoList(){
    let [todoArr,setTodoArr]=useState([{task:"sample task",id:uuidv4(),isDone:false}]);
    let [newTodo,setNewTodo]=useState("");
    
    
    let updateTodoValue=(event)=>{
        // console.log(event.target.value)
        setNewTodo(event.target.value);  //AT=>it means newTodo=event.targer.value
                                        // and re render karao
    }
    let addNewTask=()=>{
        // setTodoArr([...todoArr,{task:newTodo,id:uuidv4()}])
        //using callback
        setTodoArr((preTodoArr)=>{
          return  [...preTodoArr,{task:newTodo,id:uuidv4(),isDone:false}]
        });
        // console.log(newTodo)
        setNewTodo("")  //AT=means newTodo ki value me change kara taki (add karne per likha hua task empty ho jaye)page dobara render 
                        // render ho sake 
    }

    let deleteTask=(id)=>{
        // console.log(id)
        // let newTodoArr=todoArr.filter((todo)=>todo.id!=id)
        // console.log(newTodoArr);

        //acc to me
        // setTodoArr((preTodoArr)=>{
        //    return preTodoArr.filter((todo)=>todo.id!=id)
        // })

        // acc to mam
        setTodoArr(()=>todoArr.filter((preTodoArr)=>preTodoArr.id!=id));
       
    }

    let upperCaseAll=()=>{
        // let newCopy=todoArr.map((todo)=>{
        //     return {...todo,task:todo.task.toUpperCase()}
        // })
        // console.log(newCopy)
        // setTodoArr(newCopy)

        //ya
        setTodoArr((preTodoArr)=>
            preTodoArr.map((todo)=>{
            return {...todo,task:todo.task.toUpperCase()}
            })
        )

    }
    let UpperCaseOne=(id)=>{
        // console.log("one");

        setTodoArr((preTodoArr)=>
            preTodoArr.map((todo)=>{
            if(todo.id==id){
                 return {...todo,task:todo.task.toUpperCase()}
            }else{
                return todo
            }
           
            })
        )
    }
    let markAll=()=>{
        // console.log("mark done")
        setTodoArr((preTodoArr)=>
           preTodoArr.map((todo)=>{
            return {...todo,isDone:true}
           })
        )
    }
    let markOne=(id)=>{
        setTodoArr((preTodoArr)=>
            preTodoArr.map((todo)=>{
            if(todo.id==id){
                 return {...todo,isDone:true}
            }else{
                return todo
            }
           
            })
        )
    }
    return (
        <div>
            <input placeholder="add a task" onChange={updateTodoValue} value={newTodo}/>
            &nbsp; &nbsp;
            <button onClick={addNewTask}>Add Task</button>
            <br /><br /><br />
            <hr />


            <h4>Task Todo</h4>
            <ul>
                {
                    todoArr.map((todo)=>(
                        <li key={todo.id}>
                            {/* { todo.isDone ? <span style={{textDecoration:"line-through"}}>{todo.task}</span>:<span>{todo.task}</span>} */}
                            {/* ya */}
                            <span style={todo.isDone ? {textDecoration:"line-through"}:{}}>{todo.task}</span>
                            &nbsp;&nbsp;&nbsp;
                            <button onClick={()=> deleteTask(todo.id)} >Delete</button>
                            <button onClick={()=>UpperCaseOne(todo.id)}>UpperCaseOne</button>
                            <button onClick={()=>markOne(todo.id)}>Mark as Done</button>
                        </li>
                    ))
                }
            </ul>
            <button onClick={upperCaseAll}>UpperCase All</button>
            <button onClick={markAll}>Mark AS Done to All</button>
        </div>
    )
}