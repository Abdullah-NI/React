import TicketNum from "./05aaTicketNum";
import "./05bTicket.css"
export default function Ticket({ticketArr}){
    return (
        <div className="Ticket">
            <p>Ticket</p>
            {ticketArr.map((num,idx)=>(
                <TicketNum num={num} key={idx}/>
            ))}
        </div>
    )
}