import React, { useState } from 'react'

const MyButton = () => {
    const [counter, setCounter] = useState(0);
    const handleClickIncrease = () => {
        setCounter(counter+1);
    }
    const handleClickDecrease = () => {
        setCounter(counter-1);
    }
  return (
    <>
        <button style={{height:"50px", width:"100px"}}onClick={handleClickIncrease}>+</button>
        <button style={{height:"50px", width:"100px"}}>{counter}</button>
        <button style={{height:"50px", width:"100px"}}onClick={handleClickDecrease}>-</button>

    </>
  )
}

export default MyButton;