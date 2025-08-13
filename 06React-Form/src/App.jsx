
import './App.css'

import NextLine from './NextLine'
import Form from './06aForm'
import CommentForm from './06bCommentsForm'
import Counter from './06cCounter(useEffect)'
import Joker from './06dJoker(use cases of UseEffect)'

function App() {
  return (
    <>
      <h1>form in React </h1>
      <Form/>
      <NextLine/>
      <CommentForm/>
      <NextLine/>
      <Counter/>
      <NextLine/>
      <Joker/>
    </>
  )
}

export default App
