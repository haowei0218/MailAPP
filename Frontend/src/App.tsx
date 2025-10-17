import { useState } from 'react'
import './styles/App.css'
import Button from './components/button'
import HomePageTitle from './components/TItle'

function App() {

  return (
    <>
      <div className='relative w-full h-full'>
        <HomePageTitle />
        <div className='buttonList absolute top-[20%] left-[750px] gap-[50px]  flex  justify-center content-center w-[400px] h-[70px] '>
          <Button btnName={"我要寫信"} />
          <Button btnName={"我要回信"} />
        </div>
      </div>

    </>
  )
}

export default App
