import { useState } from 'react'
import './App.css'
import Newsapp from './Components/Newsapp.jsx'
// import Card from './Components/Card.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Newsapp/>
      {/* <Card/> */}
    </>
  )
}

export default App
