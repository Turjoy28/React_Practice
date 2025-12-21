import { useState } from "react";
import React from "react";

function AllChanges() {
  const[details,setDetails]=useState({counter:0,name:''});
  console.log(details);
  function inputChange(e){
    const value=e.target.value;
    setDetails((prev)=>({
      ...prev,
      name:value,
    }))
  }

  function countChange(e){
    
    setDetails(prev=>({
      ...prev,
      counter:prev.counter+1,
    
    })
    )
  }
  return (
    <>
      <input type='text' onChange={inputChange}/>
      <h1>{details.name}has clicked {details.counter}times</h1>
      <button onClick={countChange}>click</button>
    </>
  )
}
export default AllChanges;