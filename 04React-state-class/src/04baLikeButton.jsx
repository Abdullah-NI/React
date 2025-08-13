import { useState } from "react"
export default function LikeButton(){
    let[isLiked,setIsLiked]=useState(false);  //useState is hook which can be use inside component
    let[click,setClick]=useState(0);

    let toggleLike=()=>{
        // console.log("we are going to toggle");
        // let newVal=!isLiked
        setIsLiked(!isLiked)
        setClick(click+1)
    }
    let likestyles={
        color:"red"
    }
    return(
        <div>
            <p>click={click}</p>
            <p onClick={toggleLike}>
                {
                    isLiked?<i style={likestyles} className="fa-solid fa-heart"></i>:<i className="fa-regular fa-heart"></i>
                }
                
            </p>
        </div>
    )
}