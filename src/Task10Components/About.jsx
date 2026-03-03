import { Link } from "react-router-dom";
function About(){
    return(
        <>
             <div class="overflow-x-auto rounded-box border border-base-content/5 bg-gray-300 text-gray-900 min-w-screen  flex justify-center">
              <div class="card bg-gray-400 text-neutral-content w-96 ">
  <div class="card-body items-center text-center">
    <h2 class="card-title text-cyan-900 text-2xl font-bold">Page!</h2>
    <p className="text-purple-900 text-2xl font-bold">Well Come To About Page</p>
    <div class="card-actions justify-end">
      <Link class="btn bg-gray-500 " to="/">Home</Link>
      <Link className="btn bg-gray-500 " to="/contect">Contect</Link>
    </div>
  </div>
</div>
        </div>
        </>
    )
}
export default About;