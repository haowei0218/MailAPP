import { useState } from 'react'
import './styles/App.css'

function App() {

  return (
    <>
      <div className='relative w-full h-full'>
        <div className='absolute top-[10%] flex justify-center content-center title w-full h-20 hover:text-red-600 text-center '>
          <h1 className='text-4xl text-white'>
            <span>有</span>
            <span>什</span>
            <span>麼</span>
            <span>想</span>
            <span>說</span>
            <span>的</span>
            <span>話</span>
            <span>?</span>
          </h1>
        </div>
      </div>

    </>
  )
}

export default App
