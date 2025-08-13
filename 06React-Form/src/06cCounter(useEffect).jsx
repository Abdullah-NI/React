import { useState,useEffect } from "react";

export default function Counter(){
    let [countx, setCountx] = useState(0);
    let [county, setCounty] = useState(0);
    let incCountx=()=>{
        setCountx((prevcount)=>{
            return prevcount+1;
        })
    }
    let incCounty=()=>{
        setCounty((prevcount)=>{
            return prevcount+1;
        })
    }

    //trigger for all
    // useEffect(function printSomthing(){
    //     console.log("this is side- effect");
    // })

    //trigger for countx
    // useEffect(function printSomthing(){
    //     console.log("this is side- effect");
    // },[countx])

    //trigger for countx and county
    useEffect(function printSomthing(){
        console.log("this is side- effect");
    },[countx,county])

    //trigger for only when render 1st time
    useEffect(function printSomthing(){
        console.log("1st time");
    },[])
    return(
        <div>
            <h1>Counter</h1>
            <p>countx={countx}</p>
            <button onClick={incCountx}>+1</button>
            <p>county={county}</p>
            <button onClick={incCounty}>+1</button>
        </div>
    )
}