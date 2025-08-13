import { useState } from "react"

export default function LudoBoard(){
    let [moves,setMoves]=useState({blue:0,red:0,yellow:0,green:0})
    let [arr,setArr]=useState(["no moves"]);

    let updateBlue=()=>{
        console.log(`moves.blue=${moves.blue}`);

        // moves.blue+=1;
        // // setMoves(moves) //yaha moves object ki state me change nhi aay(chuki oonly key change hui hai abhi bhi address wahi hai jo phele tha) isliye dobara render nhi hoga new object ke sath render karana padega isliye iski copy  banake fir setMoves me dala
        // setMoves({...moves})

        //ya
        // setMoves({...moves,blue:moves.blue+1})

        //ya using callback
        setMoves((preMoves)=>{
            return {...preMoves,blue:preMoves.blue+1}
        })

        arr.push("blue moves")
        console.log(arr)
        setArr(arr)

        //ya
        setArr((preArr)=>{
            return [...preArr," blue moves"]
        })
    }

    let updateYellow=()=>{
        setMoves((preMoves)=>{
            return {...preMoves,yellow:preMoves.yellow+1}
        })
    }
    let updateGreen=()=>{
        setMoves((preMoves)=>{
            return {...preMoves,green:preMoves.green+1}
        })
    }
    let updateRed=()=>{
        setMoves((preMoves)=>{
            return {...preMoves,red:preMoves.red+1}
        })
    }
    return (
        <div>
            <p>Games Beginst!</p>
            <p>{arr}</p>
            <div className="board">
                <p>Blue moves={moves.blue}</p>
                <button style={{backgroundColor:"blue"}} onClick={updateBlue}>+1</button>
                <p>Yellow moves={moves.yellow}</p>
                <button style={{backgroundColor:"yellow"}}onClick={updateYellow}>+1</button>
                <p>Green moves={moves.green}</p>
                <button style={{backgroundColor:"green"}} onClick={updateGreen}>+1</button>
                <p>Red moves={moves.red}</p>
                <button style={{backgroundColor:"red"}} onClick={updateRed}>+1</button>
            </div>
        </div>
    )
}