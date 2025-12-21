import { useState,useEffect } from "react";

function UseEffectChanges(){

    const[count,setCount]=useState(0);
    const[fiveCount,setfiveCount]=useState(0)
    useEffect(()=>{
        document.title=`${fiveCount,count} new messeges`
        
    },[fiveCount,count])


    return (
        <>
        <h1>{count} new messeges!!</h1>
        <button onClick={()=>setCount(count+1)}>Increase</button>
        <h1>{fiveCount} it will increment as five</h1>
        <button onClick={()=>setfiveCount(fiveCount+5)}>5 increment</button>
        </>
    )
}

export default UseEffectChanges;