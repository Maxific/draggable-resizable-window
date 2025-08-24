import { useState } from 'react'
import './App.css'
import TestBackground from './components/TestBackground'
import SwitchableCards from './components/SwitchableCards'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
      <TestBackground/>
    </>
  )
}

export default App
