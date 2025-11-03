import './styles/App.css'
import Button from './components/button'
import HomePageTitle from './components/TItle'
import { useEffect, useState } from 'react'
import { useQuery } from '@apollo/client/react'
import { getMessage } from './graphql/graphql'
import { fakeData, Card } from './components/card'
import { BiSolidMessageRounded } from 'react-icons/bi'

function App() {
  const { data, error, loading } = useQuery(getMessage)

  if (loading) return <p>loading..</p>
  if (error) return <p>error...</p>
  if (data) console.log('data:', data)

  return (
    <>
      <div className='relative grid justify-center content-center w-full h-full'>
        <div className='grid h-[100px] justify-center content-center'>
          <HomePageTitle />
          <div className='buttonList flex justify-center gap-[50px] content-center w-[400px] h-[70px] '>
            <Button btnName={'我要寫信'} />
            <Button btnName={'我要回信'} />
          </div>
        </div>

        <main className='mainContain grid justify-center content-center gap-5 w-full h-[900px]'>
          {fakeData.map((card) => {
            return (
              <Card
                mainContent={card.mainContent}
                replyCount={card.replyCount}
                replyContent={card.replyContent}
                likeCount={card.likeCount}
              />
            )
          })}
          <footer className='footer flex gap-4 justify-center content-center text-center w-full h-full'>
            <BiSolidMessageRounded className='text-white w-[30px] h-[30px] ' />
            <p className='font-noto text-white text-xl '>
              也許，你的一封信，會剛好落在誰的心裡
            </p>
          </footer>
        </main>
      </div>
    </>
  )
}

export default App
