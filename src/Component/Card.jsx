function Card(props){
    return(
<>
<ul class="list bg-gray-300 text-black rounded-box shadow-md p-10">
  
  <li class="p-4 pb-2 text-xs opacity-60 tracking-wide">Employes</li>
  
  <li class="list-row">
    <div><img class="size-10 rounded-box" src="https://img.daisyui.com/images/profile/demo/1@94"/></div>
    <div>
      <div>Name</div>
      <div class="text-xs uppercase font-semibold opacity-60">{props.data[0]}</div>
      <div>Role</div>
      <div class="text-xs uppercase font-semibold opacity-60">{props.data[1]}</div>
      <div>City</div>
      <div class="text-xs uppercase font-semibold opacity-60">{props.data[2]}</div>
    </div>



  </li>
  
 
  
</ul>
</>
    )
}
export default Card;