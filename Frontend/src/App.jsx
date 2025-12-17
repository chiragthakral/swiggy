import React from 'react'
import {BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './Component/Navbar'
import GettheApp from './Views/GettheApp'
import PartnerWithus from './Views/PartnerWithus'
import Signin from './Views/Signin'
import Home from './Views/Home'
import Details from './Views/Details'
function App() {
  return (
    <Router>
      <Navbar/>
      <Routes>
        <Route path='' element={<Home/>}/>
        <Route path='GettheApp' element={<GettheApp/>}/>
        <Route path='ParnerWithus' element={<PartnerWithus/>}/>
        <Route path='Signin' element={<Signin/>}/>
        <Route path='Details/:id' element={<Details/>}/>
      </Routes>      
    </Router>
  )
}

export default App
