import { SearchContentHeaderComponent } from './components'

export const ContentHeaderComponent = () => {
  return (
    <article className=' flex items-center justify-between px-10 py-2 bg-white justify-items-center'>
      <div className='w-[150px] h-12 flex items-center col-span-2 animate-rotate-x'>
        <img src='/logo.png' className='-z-10' alt='logo' />
      </div>
      <SearchContentHeaderComponent />
    </article>
  )
}
