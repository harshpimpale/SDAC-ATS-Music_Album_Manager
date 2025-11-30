import React from 'react'
import Navbar from './Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import AddMusic from '../pages/AddMusic'
import EditMusic from '../pages/EditMusic'

const AppRouter = () => {
  return (
    <>
        <Navbar />
        <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/addMusic' element={<AddMusic />} />
        <Route path='/edit/:id' element={<EditMusic />} />
        </Routes>
    </>
  )
}

export default AppRouter
