import { useState } from "react";
function TodoComponent() {
    const [data,setdata]=useState("")
    const [task, settask] =useState ([])
    let HandleTask=(e)=>{
       setdata(e.target.value)
      console.log(data)
    }
    let AddTask=()=>{
        if(data.trim()==""){
          alert("invelid data")
        }
        else{
            settask((prev)=>[...prev,data])
        }
    }
    let HandleRemove=(indextoremove)=>{
        settask((prev)=>
            prev.filter((_ ,index)=>index!==indextoremove)
        );
    }
    return (
        <>
            <div className="glass">
                <div>
                    <div class="flex">
                        <div>
                            <label class="">

                                <input type="text" value={data} onChange={HandleTask} placeholder="add task" className="w-90 border-1 pt-2 pb-2 outline-0 " />
                            </label>
                        </div>
                        <button class="btn btn-primary p-5 rounded-r-lg rounded-l-none" onClick={AddTask}>ADD</button>
                    </div>
                    <ul class="list  rounded-box shadow-md">

                        <li class="p-4 text-3xl pb-2  opacity-90 tracking-wide font-bold  text-purple-600 font-mono">Work schedual</li>
                        {
                            task.map((item, index) => {
                                return (
                                    <li key={index} className="list-row">
                                        <div className="text-xl font-thin opacity- tabular-nums">{index + 1}</div>
                                        <div className="list-col-grow">
                                            <div className="pt-1">{item}</div>
                                        </div>
                                        <button className="btn btn-secondary" onClick={()=>{
                                            HandleRemove(index)
                                        }}> remove</button>
                                    </li>

                                )
                            })
                        }
                   </ul>
                </div>
            </div>
        </>
    )
}
export default TodoComponent;