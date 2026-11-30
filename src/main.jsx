import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './App.jsx'
import Hero from './Hero.jsx'
import Intro from './Intro.jsx'
import Footer from './Footer.jsx'


 function App (){
  const [modalfavoritos,setmodalfavoritos] = useState(false)
  return (
  <div>
    <Home setmodalfavoritos={setmodalfavoritos}/>
    <Hero />
    <Intro modalfavoritos={modalfavoritos}
    setmodalfavoritos={setmodalfavoritos}/>
    <Footer />
 </div>
)

}
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App/>
  </StrictMode> )
