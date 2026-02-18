import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './Component/Card'
import Header from './Component/Header'
import Footer from './Component/Footer'
function App() {
  const [count, setCount] = useState(0)
  var emp1=["usama","fullstack","skardu"]
  var emp2=["Adil","fullstack","lahore"]

  var footer=["Aboutus","contact","job","presskit"]
  var message="wievnest"


  return (
    <>
    <Header data={message}/>
    <div className='flex justify-evenly w-screen mt-20'>
    <Card data={emp1}/>
    <Card data={emp2}/>
    </div>
    <Footer data={footer}/>

    </>
  )
}

export default App
