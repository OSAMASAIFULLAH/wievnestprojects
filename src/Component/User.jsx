import { useEffect, useState,useRef } from "react";
import { Oval } from "react-loader-spinner";
function User(){
const [error,seterror]=useState(false);
const [check,setcheck]=useState(false);
let handlecheck=()=>{
  setcheck(true)
}
    const [data,setdata]=useState([]);
    useEffect(()=>{
      setTimeout(() => {
       fetch('https://jsonplaceholder.typicode.com/users').then((val)=>
            val.json()
        ).then((value)=>{
            setdata(value)
            console.log(data)
        }).catch((err)=>{
       seterror(true)
        })  
      }, 1000);
       
        },[])
    return(
       <> 
     {
      
     error?     <div class="overflow-x-auto rounded-box border border-base-content/5 bg-gray-300 text-gray-900 min-w-screen  flex justify-center">
      <div class="card bg-gray-400 text-neutral-content w-96 border-2 border-red-600">
  <div class="card-body items-center text-center">
    <h2 class="card-title text-red-500">Error!</h2>
    <p className="text-gray-900">Some thing went wrong</p>
    <div class="card-actions justify-end">
      <button class="btn btn-primary">Go back</button>
    </div>
  </div>
</div>
</div>
:data.length==0?<div>
     <Oval
      height={80}
      width={80}
      color="#4fa94d"
      visible={true}
      ariaLabel="oval-loading"
      secondaryColor="#4fa94d"
      strokeWidth={2}
      strokeWidthSecondary={2}
    />
</div>:
  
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
        data.map((val)=> <tr className="text-gray-700">
        <th>{val.id}</th>
        <td>{val.name}</td>
        <td>{val.email}</td>
        <td>{val.address.city}</td>
        <td>{val.company.name}</td>
      </tr>)
      } 

    </tbody>
  </table>
      
     } 
 


        </>
    )
}
export default User;