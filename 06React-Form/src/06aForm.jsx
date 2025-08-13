import { useState } from "react";

export default function Form(){
    // let[fullName,setFullName]=useState("");
    // let[userName,setUserName]=useState("");
    let[formData,setFormData]=useState({fullName:"",userName:"",password:""})

    // let handleNameChange=(event)=>{
    //     setFullName(event.target.value)
    // }
    // let handleUserName=(event)=>{
    //     setUserName(event.target.value)
    // }

    let handleInputChange=(event)=>{
        let fieldName=event.target.name;
        let newValue=event.target.value;
        // console.log(newValue);
        setFormData((currData)=>{
            // currData[fieldName]=newValue;
            // return {...currData}

            //ya
            // return {...currData,[fieldName]:newValue}

            //ya
            return {...currData,[event.target.name]:event.target.value}
        })

    }
    let handleSubmit=(event)=>{
        event.preventDefault()
        setFormData({fullName:"",userName:"",password:""})
    }
    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="fullname">Full Name</label>
            <input id="fullname" type="text" placeholder="enter full name" value={formData.fullName} onChange={handleInputChange} name="fullName"/>
            <br /><br />
            <label htmlFor="username">User Name</label>
            <input id="username" type="text" placeholder="enter user name" value={formData.userName} onChange={handleInputChange} name="userName"/>
            <br /><br />
            <label htmlFor="password">Password</label>
            <input id="password" type="password" placeholder="enter password" value={formData.password} onChange={handleInputChange} name="password"/>
            <br />
            <button>submit</button>
        </form>
    )
}