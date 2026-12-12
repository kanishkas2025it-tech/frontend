
import { useState } from "react"
function Counter() {
    const [count, setcount] = useState(0)
    



    let handlecount=()=>{
       setcount(count+1) 
    }
  return (
    <>
    <button onclick={handlecount}>count {count}</button>

    </>
  )
}

export default Counter