import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const[count,setCount]=useState(0);
  const[count1,setCount1]=useState(0);
  useEffect(()=>{

  alert("It will run each render")
  },[count])

  return (
    <>
      <button onClick={()=>setCount(count+1)}>click me</button>
      <h1>count is {count}</h1>
      <button onClick={()=>setCount1(count1+1)}>click me1</button>
      <h1>count is {count1}</h1>
    </>
  )
}

export default App
