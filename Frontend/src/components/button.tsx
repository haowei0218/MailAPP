type ButtonTypes = {
  btnName: string
}
export default function Button({ btnName }: ButtonTypes) {
  return (
    <button
      type='button'
      className='writeMailBtn w-[150px] h-[50px] border border-white text-white rounded-3xl hover:cursor-pointer hover:bg-blue-500'
    >
      {btnName}
    </button>
  )
}
