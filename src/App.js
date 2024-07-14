import React from 'react' 
import Aboutus from './pages/aboutus'
import Home from './pages/home'
import Ourimpact from './pages/ourimpact'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
    return (
        <BrowserRouter>
        <Routes>
          <Route path='/aboutus' element={<Aboutus/>}/>
          <Route path='/home' element={<Home/>}/>
          <Route path='/ourimpact' element={<Ourimpact/>}/>
        </Routes>
        </BrowserRouter>
    );
}

export default App
