import React, { useState } from 'react'

const App = () => {

  let [count,setCount]=useState(0)


 

  return (

   <div class="container">
   <h1 class="heading">Counter <span class="count">{count}</span></h1>
   <div class="btn">
    <button class="btn1" disabled={count<10?false:true} onClick={()=>setCount(++count)}> Increment </button>
    <button class="btn2" disabled={count>0?false:true} onClick={()=>setCount(--count)}> Decrement </button>
   </div>
   </div>

  )
}

export default App
