import { useState } from 'react'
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
function App() {
  const [count, setCount] = useState(0)
  var emp1=["usama","fullstack","skardu"]
  var emp2=["Adil","fullstack","lahore"]

  var footer=["Aboutus","contact","job","presskit"]
  var message="wievnest"


  return (
    <>
    <Header data={message}/>
    <div className='flex justify-evenly w-screen mt-20 mb-14 '>
   <TodoComponent/>
    </div>
    <Footer data={footer}/>

    </>
  )
}

export default App
