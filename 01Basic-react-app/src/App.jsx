import './App.css'
import Title from './Title.jsx';
import ProductTab from './ProductTab.jsx';
// function App() {
//   return <p>this is para</p>
// }

// function App() {
//   return <button>click me</button>
// }

// function Title(){
//   return <h1>I am Title</h1>
// }

//ya dusri file banaker import karo

function Description(){
  return <h3>I am Description</h3>
}



// function App() {
//   return (
//     <div>
//       <h1>This is my app component</h1>
//       <p>inside app component we have :</p>
//       <Title/>
//       <Description/>
//     </div>
//   );
// }

//using react fragment
function App() {
  let name="abdullah";
  return (
    <>
      <h1>This is my app component</h1>
      <p>inside app component we have :</p>
      <Title/>
      <Description/>
      <p>2*2={2*2}</p>
      <p>hi ,{name}</p>
      <p>hi ,{name.toUpperCase()}</p>

      <ProductTab/>
    </>
  );
}


export default App
