import { useState } from "react";



function SearchBar(props) {

    const [name,setName]=useState("");
    const [price,setPrice]=useState(0);
    const [type,setType]=useState("");
    const [brand,setBrand]=useState("");
    
    const searchButtonPressed=()=>{
        props.callback({name:name,price:price,type:type,brand:brand})
    }   
  
    return (

        <>
            <h2>Search for an Item</h2>
            <form>
                <label htmlFor='name-feild'>Name: </label>
                <input id='name-feild' type='text' value={name} onChange={(e)=>setName(e.target.value)}/>
                <label htmlFor='price-feild'>Max Price: </label>
                <input id='price-feild' type='number' value={price} onChange={(e)=>setPrice(e.target.value)}/>
                <label htmlFor='type-feild'>Product Type: </label>
                <input id='type-feild' type='text' value={type} onChange={(e)=>setType(e.target.value)}/>
                <label htmlFor='brand-feild'>brandName: </label>
                <input id='brand-feild' type='text' value={brand} onChange={(e)=>setBrand(e.target.value)}/>
                <button type='button' onClick={searchButtonPressed}>Search</button>
            </form>
            
            
            
        </>

    )

}
export default SearchBar;