import { useEffect, useState,useRef } from "react";
function User(){

const [check,setcheck]=useState(false);
let handlecheck=()=>{
  setcheck(true)
}
    const [data,setdata]=useState([]);
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/users').then((val)=>
            val.json()
        ).then((value)=>{
            setdata(value)
            console.log(data)
        })
        },[])
    return(
        <>
      
      <div class="overflow-x-auto rounded-box border border-base-content/5 bg-gray-300 text-gray-900 min-w-screen">
  <table class="table">
    {/* <!-- head --> */}
    <thead>
      <tr className="text-gray-900">
        <th></th>
        <th>Name</th>
        <th>email</th>
        <th>City</th>
        <th>Company</th>
      </tr>
    </thead>
    <tbody>
      {/* <!-- row 1 --> */}
      {
        data.map((val)=>   <tr>
        <th>{val.id}</th>
        <td>{val.name}</td>
        <td>{val.email}</td>
        <td>{val.address.city}</td>
        <td>{val.company.name}</td>
      </tr>)
      }

    </tbody>
  </table>
</div>
        </>
    )
}
export default User;