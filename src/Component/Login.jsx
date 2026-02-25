function Login( {LoginHandle}){
  let handleClick=()=>{
    LoginHandle()
  }
    return(
        <>
        <div class="card bg-gray-100 text-neutral-content w-96">
  <div class="card-body items-center text-center">
    <h2 class="card-title text-purple-600 font-bold">Login</h2>
    <div class="join mt-8">
  <div>
    <label class="input validator join-item bg-gray-200 border-2 border-gray-500 text-gray-700">
      <svg class="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <g
          stroke-linejoin="round"
          stroke-linecap="round"
          stroke-width="2.5"
          fill="none"
          stroke="currentColor"
        >
          <rect width="20" height="16" x="2" y="4" rx="2"></rect>
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
        </g>
      </svg>
      <input type="email"  placeholder="mail@site.com" />
    </label>
    <label class="input validator mt-6 bg-gray-200 border-2 border-gray-500 text-gray-700">
  <svg class="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      stroke-linejoin="round"
      stroke-linecap="round"
      stroke-width="2.5"
      fill="none"
      stroke="currentColor"
    >
      <path
        d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"
      ></path>
      <circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>
    </g>
  </svg>
  <input
    type="password"
    placeholder="Password"
    minlength="8"

  />
</label>
  </div>
  
</div>
    <div class="card-actions justify-end mt-8">
      <button class="btn btn-ghost bg-cyan-800" onClick={handleClick}>SignIn</button>
    </div>
  </div>
</div>
        </>
    )
}
export default Login;