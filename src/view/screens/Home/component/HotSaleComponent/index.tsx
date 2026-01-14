/* eslint-disable @typescript-eslint/no-explicit-any */
import { mangaFake } from '@/mockData/user'
import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { BiSolidCartAdd } from 'react-icons/bi'
import { useToast } from '@/hooks/use-toast'

const ItemPostComponent = ({ item }: { item: any }) => {
  const randomPrice = () => {
    const price = Math.floor(Math.random() * 200000) + 100000
    const vnPrice = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price)
    return vnPrice
  }
  const [price, setPrice] = React.useState(randomPrice())
  const [salePrice, setSalePrice] = React.useState(randomPrice())

  useEffect(() => {
    setPrice(randomPrice())
    const salePriceTmp = Math.floor(Number(price.replace(/\D/g, '')) * 0.5)
    setSalePrice(new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(salePriceTmp))
  }, [])

  const { toast } = useToast()
  const navigate = useNavigate()
  return (
    <div
      onClick={() => navigate('/product')}
      className='md:w-[20rem] z-40 relative lg:w-[14.75rem] w-[24rem] rounded-lg flex flex-col p-2 border shadow-lg items-center hover:shadow-2xl hover:cursor-pointer mb-4 item-content-hidden item'
    >
      <div className='w-full h-[23.5rem]'>
        <img src={item.link} alt='cover' className='w-full h-full object-cover rounded-lg' />
      </div>
      <div className='px-4 mt-2 text-xl text-center line-clamp-3'>{item.attributes.title.en}</div>
      <div className='text-center text-md my-2 text-gray-700'>{item.author.attributes.name}</div>
      <div
        onClick={(e) => {
          e.stopPropagation()
          toast({
            title: 'Thêm vào giỏ hàng',
            description: `Đã thêm ${item.attributes.title.en} vào giỏ hàng`,
          })
        }}
        className='flex items-center justify-between w-full bg-secondary rounded-lg px-4 py-2 mt-auto'
      >
        <div className='flex flex-col'>
          <div className='font-medium'>
            <span>{price}</span> <span className='p-1 bg-red-500 rounded-sm text-xs text-white ml-1'>- 50%</span>
          </div>
          <div className='font-medium text-lg text-red-500'>{salePrice}</div>
        </div>
        <BiSolidCartAdd size={30} className='text-primary cursor-pointer' />
      </div>
      <img src='/sale.png' alt='new' className='absolute -top-14 -left-4 w-[100px]' />
    </div>
  )
}
export const HotSaleComponent: React.FC = () => {
  const { toast } = useToast()

  const [items] = React.useState<Array<string>>(['a'])
  React.useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('item-content-show')
        } else {
          entry.target.classList.remove('item-content-show')
        }
      })
    })
    const hiddenElements = document.querySelectorAll('.item-content-hidden')
    const hiddenElementsRight = document.querySelectorAll('.item-content-hidden-right')
    hiddenElements.forEach((el) => observer.observe(el))
    hiddenElementsRight.forEach((el) => observer.observe(el))
  }, [items])
  return (
    <div className='container flex flex-col w-full mx-auto'>
      <div className='my-4'>
        <p className='text-2xl'>Flash Sale</p>
      </div>
      <div className='container flex flex-wrap justify-center px-8 gap-8 mx-auto '>
        <ItemPostComponent item={mangaFake[0]} />
        <ItemPostComponent item={mangaFake[1]} />
        <ItemPostComponent item={mangaFake[2]} />
        <ItemPostComponent item={mangaFake[4]} />
      </div>
      <div className='flex justify-center w-full py-8'>
        <button
          className='py-2 px-7 font-medium rounded-full bg-primary text-white hover:shadow-lg'
          onClick={() => {
            toast({
              title: 'Xem thêm',
              description: 'Chưa có dữ liệu',
            })
          }}
        >
          Xem thêm
        </button>
      </div>
    </div>
  )
}
