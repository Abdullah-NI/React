import { useEffect, useState } from "react";

export default function Joker(){
    let [joke,setJoke]=useState({});
    let URL="https://official-joke-api.appspot.com/random_joke"

    const getNewJoke= async()=>{
        let response=await fetch(URL)
        let jsonResponse=await response.json();
        console.log(jsonResponse)
        setJoke({setup:jsonResponse.setup,punchline:jsonResponse.punchline})
    }
    useEffect(()=>{
        async function getFirstJoke() {
            let response=await fetch(URL)
            let jsonResponse=await response.json();
            console.log(jsonResponse)
            
            //jab page 1st time render hoga to ,niche h2 hading me joke print nhi hoga chuki empty hai ,aur ab joke me ,joke a gaya hia but ye render nhi ho sakta hai ,iskiye hi niche setJoke use kara hai
            // joke={setup:jsonResponse.setup,punchline:jsonResponse.punchline}

            setJoke({setup:jsonResponse.setup,punchline:jsonResponse.punchline})
        }
        getFirstJoke();
    },[])
    return(
        <div>
            <h3>Joker!</h3>
            <h2>{joke.setup}</h2>
            <h2>{joke.punchline}</h2>
            <button onClick={getNewJoke}>New Joke</button>
        </div>
    )
}