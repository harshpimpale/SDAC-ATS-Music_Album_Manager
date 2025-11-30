import { useState } from 'react'
import reactLogo from './assets/react.svg'
import {BrowserRouter} from 'react-router-dom'
import viteLogo from '/vite.svg'
// import './App.css'
import AppRouter from './components/AppRouter'
import "bootstrap/dist/css/bootstrap.min.css"

function App() {

  return (
    <>
      <BrowserRouter>
        <AppRouter/>
      </BrowserRouter>
    </>
  )
}

export default App
