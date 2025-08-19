import React from 'react'
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import Signup from './pages/Signup'
import Resetpassword from './pages/Resetpassword'
// import Admin from "./pages/Admin"


const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/dashboard' element={<Dashboard/>}/>
      {/* <Route path='/admin' element={<Admin/>}/>  */}
      {/* I WILL MAKE YOU CHILD OF DASHBOARD PAGE DA ADMINEY */}
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/reset-password' element={<Resetpassword/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
