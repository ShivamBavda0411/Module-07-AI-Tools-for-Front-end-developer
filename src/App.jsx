import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import User from './User'
import Example from './Example'
import AxiosApi from './AxiosApi'
import ApiCrud from './ApiCrud'
// import { Route } from 'react-router'
import { About } from './About'
import { Contact } from './Contact'
import { Home } from './Home'
import {BrowserRouter , Route , Routes } from 'react-router'
import Navbar from './Navbar'
import UsermemoExample from './UsermemoExample'
import ContextExample from './ContextExample'

function App() {
  
  return (
    <>
    <ContextExample />
     {/* < UsermemoExample /> */}
    {/* <Navbar /> */}
     {/* <User /> */}
     {/* <Example /> */}
     {/* <AxiosApi /> */}
     {/* <ApiCrud /> */}
     {/* <BrowserRouter>
     <Routes>
        <Route path='/home' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
     </BrowserRouter>
      */}
    </>
  )
}

export default App
