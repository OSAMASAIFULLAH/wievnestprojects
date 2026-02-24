function ListRendering(){
    let Items=["Apple","banana","mango","potato","tomato"]
    return(
        <>
     
        <ul class="list bg-base-100 rounded-box shadow-md">
  
  <li class="p-4 text-3xl pb-2  opacity-90 tracking-wide">List of Items</li>
  {
  Items.forEach(element => {
    <li>{element}</li>
  })
  }
     {
Items.map((item, index) => {
  return (
    <li key={index} className="list-row">
      <div className="text-2xl font-thin opacity- tabular-nums">{index}</div>
      <div className="list-col-grow">
        <div className="pt-1">{item}</div>
      </div>
    </li>
  );
})
        }
  
  

  
</ul>
        </>
    )
}
export default ListRendering;