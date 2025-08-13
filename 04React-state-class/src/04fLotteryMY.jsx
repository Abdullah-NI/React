import { useState } from "react";

export default function LotteryM(){
    let[ticketNo,setTicketNo]=useState(111);
    let[lotteryMsg,setLotteryMsg]=useState("");

    let ticketGenrator=()=>{
        let ticketNo=Math.floor(Math.random()*999)+1;
        if(ticketNo<10){
            ticketNo="00"+ticketNo;
            // console.log(ticketNo)
            // console.log(typeof ticketNo)

        }else if(ticketNo<100){
            ticketNo="0"+ticketNo;
            // console.log(ticketNo)
            // console.log(typeof ticketNo)
        }
        else{
            // console.log(ticketNo)
            // console.log(typeof ticketNo)
        }

        setTicketNo(ticketNo)
        let sum=0
        let no=parseInt(ticketNo);
        // console.log(typeof no);
        while(no!=0){
            sum=sum+no%10
            no=parseInt(no/10);
        }
        // console.log(sum)

        if(sum==15){
            setLotteryMsg("Congratulations, you won!");
        }
        else{
            setLotteryMsg("")
        }
    }
    return(
        <div>
            <h1>Lottery,{lotteryMsg}</h1>
            <h4>Lottery Ticket={ticketNo}</h4>
            <button onClick={ticketGenrator}>Get New Ticket</button>
        </div>
    )
}