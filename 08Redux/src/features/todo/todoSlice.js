//reducers+action=slice file
import { createSlice, nanoid } from '@reduxjs/toolkit'
import { act } from 'react';

const initialState={   //AT =>ye ek trah se store hi haichuki object ke ander hai
    todos:[{id:"abc",task:"demo-task",isDone:false}],
};

export const todoSlice=createSlice({
    name:"todo",  //jo name feature ka diya hai wo
    initialState,
    reducers:{  // state,action pass karne hai
         //sare reducer fun yaha likhege
        addTodo:(state,action)=>{
            const newTodo={
                id:nanoid(),  //like uuid
                task:action.payload,
                isDone:false,
            };
            state.todos.push(newTodo);  //here direct mutation ,we not require deStructure of array to re render
        },
        deleteTodo:(state,action)=>{
           state.todos= state.todos.filter((todo)=> todo.id!==action.payload)
            // console.log(state.todos)

            //if curle braceses lagayge to return bhi karna hoga
        //    state.todos= state.todos.filter((todo)=> {
        //    return todo.id!==action.payload
        // })
        },
        markAsDone:(state,action)=>{
            state.todos=state.todos.map((todo)=>{
                if(todo.id==action.payload){
                    todo.isDone=true  
                }
                return todo
            })
            // console.log(state.todos)
        }
    }
});
export const {addTodo,deleteTodo,markAsDone}=todoSlice.actions  //in reducer ke liye action object creat ho jaygi
export default todoSlice.reducer;