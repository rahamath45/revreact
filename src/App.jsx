import { memo, useRef, useState } from 'react'
import './App.css'

function App() {
  const [count,setCount] = useState(0);
    
  let renderRef = useRef(0);
  renderRef.current += 1;
 
  console.log(`render count: ${renderRef.current}`)
  return (
    <>
      <h1> count : {count}</h1>
      <button type="button" onClick={()=> setCount(count + 1)}>Increment</button>

      <Counter1 count={count}/>
    </>
  )
}

const Counter1 = memo( ({count}) =>{
  console.log("counter1 rendered")
  return <div>count1 :{count}</div>

} )
export default App;
