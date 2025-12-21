import REACT from 'react';

const Card=(props)=>{
    return(
        <>
        {props.name}
        {props.children}

        </>
    )
}

export default Card