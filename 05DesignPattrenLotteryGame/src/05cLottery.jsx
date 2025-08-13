import { useState } from "react";

import { getTicket,sum} from "./05cHelper";
import Ticket from "./05bTicket";



export default function Lottery({n=3,winCondition}){
    let [ticket,setTicket]=useState(getTicket(n))
    let iswinning=winCondition(ticket);

    let buyTicket=()=>{
        setTicket(getTicket(n))
    }
    return(
        <div>
            <h1>Lottery Game!</h1>
            <Ticket ticketArr={ticket}/>
            <br />
            <button onClick={buyTicket}>By New Ticket</button>
            <h3>{iswinning && "Congratulations, you won!"}</h3>
        </div>
    );
}