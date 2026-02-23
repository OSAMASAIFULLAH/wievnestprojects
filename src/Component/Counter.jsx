import { useState } from "react";
function Counter(){
    const[number,setnumber]=useState(0);
   let HandleIncreament=()=>{
        setnumber(prev=>prev+1)
    }
   let HandleDecreament=()=>{
        setnumber(prev=>prev-1)
    }
   let HandleReset=()=>{
        setnumber(number*0)
    }
 return(
    <div>
      <div class="card bg-neutral text-neutral-content w-96">
  <div class="card-body items-center text-center">
    <h2 class="card-title">Counter</h2>
    <p>{number}</p>
    <div class="card-actions justify-end">
      <button class="btn btn-primary" onClick={HandleIncreament}>Increament</button>
      <button class="btn btn-ghost" onClick={HandleDecreament}>Decreament</button>
      <button class="btn btn-ghost" onClick={HandleReset}>Reset</button>
    </div>
  </div>
</div>  
    </div>
 )
}
export default Counter;