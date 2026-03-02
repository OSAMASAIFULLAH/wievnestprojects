import useStore from "./Store";
function Users(){
   let name=useStore((state) => state.user)
    let setUsers=useStore((state)=>state.setUser)
    console.log("user component has beed randered")
    return(
        <div>
            <p>{name}</p>
            <button onClick={()=>{setUsers("haider")}} className="btn btn-primary">change name</button>
        </div>
    )
}
export default Users;