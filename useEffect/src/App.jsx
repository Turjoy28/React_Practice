import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import HookExample from './components/hook_example'
function App() {
  const [count,setCount]=useState(0);
  const[inputValue,setInputValue]=useState("");
  const [toggle,setToggle]=useState(true);

   function incr(){
    setCount(count+1);
   }
  return (
    <>

      <input type="text" placeholder="Type Something" value={inputValue}
      onChange={(e)=>setInputValue(e.target.value)} />
      <p>you typed {inputValue}</p> 
       <h1>you clicked {count} times</h1>
        <button onClick={incr}>Click</button>

     {/* { toggle && <HookExample/>} */}
      {toggle?<HookExample/>:null}
 <button onClick={()=>setToggle(!toggle)}>Toggle</button>

    </>
  )
}

export default App
