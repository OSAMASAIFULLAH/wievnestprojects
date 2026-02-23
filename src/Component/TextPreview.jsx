import { useState } from "react";
function TextPreview(){
const [text,setText]=useState("")
let HandleChange=(e)=>{
e.preventDefault()
setText(e.target.value)

}
let HandleReset=()=>{
    setText("")
}
    return(
      <>
    <fieldset class="fieldset">
  <legend class="fieldset-legend">What is your name?</legend>
  <input type="text" class="input" value={text} placeholder="Type here" onChange={HandleChange}/>
  <p class="label text-2xl font-bold">{text}</p>
   <button class="btn btn-ghost" onClick={HandleReset}>Reset</button>
</fieldset>
      </>
    )
}
export default TextPreview;