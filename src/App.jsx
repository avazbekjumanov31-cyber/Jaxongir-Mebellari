
import React, { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { FaArrowUp } from "react-icons/fa6"

import Navbar from './components/shared/Navbar'

import Mebelkatalogi from './Mebelkatalogi'
import Bizhaqimizda from './Bizhaqimizda'
import Aloqa from './Aloqa'
import Admin from './Admin'

function App() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <>
      <Routes>

        <Route path='/' element={
          <>
            <Navbar />

            <section id="katalog">
              <Mebelkatalogi />
            </section>

            <section id="bizhaqimizda">
              <Bizhaqimizda />
            </section>

            <section id="aloqa">
              <Aloqa />
            </section>
          </>
        } />

        {/* Admin panel */}
        <Route path='/admin' element={<Admin />} />

      </Routes>

      {showTop && (
        <button
          onClick={() => window.scrollTo({
            top: 0,
            behavior: 'smooth'
          })}
          className='fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-orange-800 text-white flex items-center justify-center shadow-lg hover:bg-orange-700 transition duration-300 cursor-pointer'
        >
          <FaArrowUp className='text-xl' />
        </button>
      )}
    </>
  )
}

export default App
