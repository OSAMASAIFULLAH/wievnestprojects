import { useState } from 'react'
import Header from './Compenents/Header'
import Footer from './Compenents/Footer'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
<div>
      <Header/>
      <h1>Hello React 🚀</h1>
      <p>Setup Completed</p>
      <Footer/>
    </div>
    </>
  )
}

export default App
