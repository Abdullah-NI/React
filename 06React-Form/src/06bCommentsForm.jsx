import { useState } from "react";

export default function CommentForm(){
    let [formData,setFormData]=useState({
        username:"",
        remarks:"",
        rating:5
    })
    let handleInputChange=(event)=>{
        setFormData({...formData,[event.target.name]:event.target.value})
    }
    let handleSubmit=(event)=>{
        event.
        preventDefault()
        setFormData({
            username:"",
            remarks:"",
            rating:5
        })
    }
    return(
        <div>
            <h4>Give a comment</h4>
            <form onSubmit={handleSubmit} >
                <label htmlFor="usernames">UserName</label>
                <input id="usernames" placeholder="username" type="text" value={formData.username} name="username" onChange={handleInputChange}/>
                <br /><br />
                <label htmlFor="remarks">Remarks</label>
                <textarea id="remarks" value={formData.remarks} placeholder="add few remarks" name="remarks" onChange={handleInputChange}></textarea>
                <br /><br />
                <label htmlFor="rating">Rating</label>
                <input id="rating" placeholder="rating" type="number" min={1} max={5} value={formData.rating} name="rating" onChange={handleInputChange} />
                <br /><br />
                <button >Add Comment</button>
            </form>
        </div>
    );
}