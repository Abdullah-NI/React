import './App.css'
import ProductTab from './02abProductTab.jsx';
import NextLine from './NextLine.jsx';
import MsgBox from './02bActivity.jsx';

function App() {
  let name="abdullah";
  return (
    <>
      <ProductTab/>
      <NextLine/>
      <MsgBox userName="Abdullah" textColor="blue"/>
      <MsgBox userName="Affan" textColor="green"/>
    </>
  );
}


export default App
