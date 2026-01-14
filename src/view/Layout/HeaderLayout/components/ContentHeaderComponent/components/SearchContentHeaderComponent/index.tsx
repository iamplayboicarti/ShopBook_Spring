import React from 'react'
import { FaSearch, FaShoppingCart } from 'react-icons/fa'

import { useNavigate } from 'react-router-dom'

export const SearchContentHeaderComponent = () => {
  const navigate = useNavigate()
  const [textInput, setTextInput] = React.useState<string | null>(null)
  return (
    <section className='flex gap-4 w-full justify-end'>
      <div className='flex border-2 border-primary rounded-2xl py-2 px-4 border-solid w-[300px] animate-fade-left'>
        <input
          placeholder='Tìm kiếm sách'
          type='text'
          className='grow'
          value={textInput || ''}
          onChange={(event) => {
            setTextInput(event.target.value)
          }}
          onSubmit={() => navigate(`/search?q=${textInput}`)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') navigate(`/search?q=${textInput}`)
          }}
        />
        <button onClick={() => navigate(`/search?q=${textInput}`)}>
          <FaSearch className='text-primary' />
        </button>
      </div>
      <FaShoppingCart onClick={() => navigate('/cart')} size={44} className='text-primary hover:cursor-pointer' />
    </section>
  )
}
