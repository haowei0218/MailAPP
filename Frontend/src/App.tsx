import './styles/App.css'
import Button from './components/button'
import HomePageTitle from './components/TItle'
import { useEffect, useState } from 'react'
import { useQuery } from '@apollo/client/react'

import { getMessage } from './graphql/graphql'
function App() {

  const { data, error, loading } = useQuery(getMessage)


  if (loading) return <p>loading..</p>
  if (error) return <p>error...</p>
  if (data) console.log('data:', data)

  return (
    <>
      <div className='relative w-full h-full'>
        <HomePageTitle />
        <div className='buttonList absolute top-[20%] left-[750px] gap-[50px]  flex  justify-center content-center w-[400px] h-[70px] '>
          <Button btnName={"我要寫信"} />
          <Button btnName={"我要回信"} />
        </div>

        <main className='mainContain'>


        </main>
      </div>

    </>
  )
}

export default App
