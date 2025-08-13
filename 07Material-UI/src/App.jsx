
// import './App.css'
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import Alert from '@mui/material/Alert';
function App() {
 
  return (
    <>
      <h1>Material UI Demo</h1>
      <Button variant="contained">Click me1</Button>
      <Button variant="contained" disabled>Click me 2</Button>
      <Button variant="contained" color='success' size='small'>Click me1</Button>
      <Button variant="contained" startIcon={<DeleteIcon />}>Delete</Button>

      <Alert severity="error">This is an error Alert.</Alert>
    </>
  )
}

export default App
