
import './App.css'
import Lottery from './05cLottery'
import { sum } from './05cHelper';


function App() {
  let winCondition=(ticket)=>{
    // return sum(ticket)===15;   //if ticket no ka sum is equal to 15
    //y ye condition                                    
    // return ticket.every((num)=> num===ticket[0])    // if tino no equal ho
    return ticket[0]===0;      //if 1st no zero ke equal ho
  }
  return (
    <>
    {/* <Lottery n={3} winningSum={15}/> */}
    <Lottery n={3} winCondition={winCondition}/>


    {/* <Lottery n={4} winningSum={20}/> */}
    </>
  )
}

export default App
