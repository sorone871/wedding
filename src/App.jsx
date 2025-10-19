import { useState } from 'react'
import Hero from './Components/Hero/Hero'
import Seccion1 from './Components/Seccion1/Seccion1'
import Timer from './Components/Timer/Timer'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Hero />
      <Seccion1 />
      <Timer />
    </>
  )
}

export default App
