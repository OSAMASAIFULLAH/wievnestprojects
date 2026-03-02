import React from "react"

let Child=React.memo(function child({name}){
    console.log("child renderd")
    return(
        <div>{name}</div>
    )
})
export default Child