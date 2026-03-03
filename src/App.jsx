import React, { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './Component/Card'
import Header from './Component/Header'
import Footer from './Component/Footer'
import Counter from './Component/Counter'
import TextPreview from './Component/TextPreview'
import ListRendering from './Component/ListRendering'
import TodoComponent from './Component/TOdoComponent'
import Login from './Component/Login'
import Home from './Component/Home'
import User from './Component/User'
import Child from './Component/Child'
import Users from './Component/Users'
import Homes from './Task10Components/Homes'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import About from './Task10Components/About'
import Contect from './Task10Components/Contect'
export const Mycontext=React.createContext(); 
function App() {
  
  const [count, setCount] = useState(0)
  var emp1=["usama","fullstack","skardu"]
  var emp2=["Adil","fullstack","lahore"]
  let [showbtn,setshowbtn]=useState(false)
  let [isLogin,setisLogin]=useState(false)
  let handleLogIn=()=>{
       setisLogin(true)
       setshowbtn(true)
       console.log(isLogin) 
  }
  let handleLogout=()=>{
     setisLogin(false)
       setshowbtn(false)
  }

  var footer=["Aboutus","contact","job","presskit"]
  var message="wievnest"
   
  return (
    <>
   {/* <Header data={message} showLbtn={showbtn} logoutHandle={handleLogout}/> */}
    <div className='flex  w-screen h-screen items-center justify-center bg-gray-300'>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homes/>}/>
        <Route path="/About" element={<About/>}/>
        <Route path='/contect' element={<Contect/>}/>
      </Routes>
    </BrowserRouter>
    </div>
    {/* <Footer data={footer}/>  */}
    
   

    </>
  )
}

export default App
