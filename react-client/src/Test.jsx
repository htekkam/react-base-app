import React from 'react'
import { useEffect } from 'react'

const Test = () => {
    useEffect(() => {
  console.log("Mounted");

  return () => {
    console.log("Unmounted");
  };
}, []);
  return (
    <div>
      <h1>test</h1>
    </div>
  )
}

export default Test
