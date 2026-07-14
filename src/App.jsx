import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AddVolunteer from './components/AddVolunteer'
import HomePage from './components/HomePage'
import ViewVolunteer from './components/ViewVolunteer'
import NavBar from './components/-NavBar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <NavBar/>
      <Routes>

        <Route path='/' element={<HomePage/>}/>
        <Route path='/add' element={<AddVolunteer/>}/>
        <Route path='/view' element={<ViewVolunteer/>}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
