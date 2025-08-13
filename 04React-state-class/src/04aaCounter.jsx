import { useState } from "react"

function init(){
    console.log("init is executed")
    return Math.random();
}

export default function Counter(){
    // let count=0;
    // function incCount(){
    //     count+=1;
    //     console.log(count);
    // }
    
    // let arr=useState(0);
    // console.log(arr);
    let [stateVariable ,setateVariable]=useState(0);
    // let [count ,setCount]=useState(0)  //ya yha koi fun usse karo
    let [count ,setCount]=useState(init)

    console.log("Compontent is rerendered"); //re render tabhi hoga jab state varible ki state me change hoga
    console.log(`count=${count}`);

     function incCount(){
        // setCount(25) //use this if this vlaue does not depend on old value
        //if depend on old value use use in form of callback
        setCount((currCount)=>{
            return currCount +1;
        });
        setCount((currCount)=>{
            return currCount +1;
        });


        console.log(`\ninside incCount,count=${count}`);
    }
    return(
        <div>
            <h3>count={count}</h3>
            <button onClick={incCount}>Increase count</button>
        </div>
    )
}