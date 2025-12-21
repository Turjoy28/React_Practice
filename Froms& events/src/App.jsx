import './App.css';
import { useState } from 'react';
import SearchBar from "./SearchBar";
function App() {
  
  const [data,setData]=useState({});
  const updateData=(searchParams)=>{

    setData(searchParams);

  }

  return(
    <>
    <SearchBar callback={updateData}/>
    <p>Name:{"name" in data ? data['name']:"No data to Display"}</p>
    <p>Price:{"price" in data ? data['price']:"No data to Display"}</p>
    <p>Type:{"type" in data ? data['type']:"No data to Display"}</p>
    <p>Brand:{"brand" in data ? data['brand']:"No data to Display"}</p>
    
    </>
  )

} 

export default App;
