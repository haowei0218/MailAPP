import { AiFillLike } from 'react-icons/ai'

type card = {
  mainContent: string
  replyCount: number
  replyContent?: string
  likeCount: number
}

export const fakeData: card[] = [
  {
    mainContent: '最近覺得很焦慮 不知道該怎麼辦',
    replyCount: 1,
    replyContent: '照著自己的步調生活就好',
    likeCount: 4,
  },
  {
    mainContent: '課業壓力好大 好累 快撐不下去了',
    replyCount: 2,
    replyContent: '',
    likeCount: 7,
  },
  {
    mainContent: '我覺得我的朋友們好像不在乎我的感受',
    replyCount: 1,
    replyContent: '你不孤單喔 我在這裡陪你',
    likeCount: 6,
  },
]

export function Card({
  mainContent,
  replyCount,
  likeCount,
  replyContent,
}: card) {
  return (
    <div className='card h-[150px] grid w-[500px] content-center gap-5  bg-[rgb(25,66,112,0.8)] rounded-3xl p-1.5'>
      <main className='cardTitle text-white text-[20px] text-start pl-12'>
        {mainContent}
      </main>
      <section className='cardContent flex w-[100%] text-[16px] gap-1.5 text-white justify-around content-around'>
        {replyCount > 1 ? (
          <span className='w-[120px] h-[50px] text-center mr-30 text-[rgb(149,181,218)] bg-[rgb(61,104,153,0.5)] p-3.5 rounded-3xl'>
            {replyCount}則回覆
          </span>
        ) : (
          <span className='w-[250px] h-[50px] text-center bg-[rgb(61,104,153,0.5)] text-[rgb(149,181,218)] p-3.5 rounded-3xl'>
            {replyContent}
          </span>
        )}
        <span className='text-center w-[60px] h-full flex gap-1.5 justify-center text-[20px] text-[rgb(149,181,218)] content-center pt-4'>
          <AiFillLike className='w-[25px] h-[25px]' />
          {likeCount}
        </span>
      </section>
    </div>
  )
}
