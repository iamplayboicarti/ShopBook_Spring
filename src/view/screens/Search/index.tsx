import { useToast } from '@/hooks/use-toast'
import { mangaFake } from '@/mockData/user'
import Ads from '@/view/component/Ads'
import React, { useEffect } from 'react'
import { BiSolidCartAdd } from 'react-icons/bi'
import { FaBookOpen, FaPager, FaTruckMonster } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

interface Item {
  cover_art: string
  link: string
  attributes: {
    title: {
      en: string
    }
  }
  author: {
    attributes: {
      name: string
    }
  }
}

const ItemPostComponent = ({ item }: { item: Item }) => {
  const randomPrice = () => {
    const price = Math.floor(Math.random() * 200000) + 100000
    const vnPrice = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price)
    return vnPrice
  }
  const [price, setPrice] = React.useState(randomPrice())

  useEffect(() => {
    setPrice(randomPrice())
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
            <span>{price}</span>
          </div>
        </div>
        <BiSolidCartAdd size={30} className='text-primary cursor-pointer' />
      </div>
    </div>
  )
}

const SearchView: React.FC = () => {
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
  //http://localhost:5173/search?q=123

  const url: URL = new URL(window.location.href)
  const search = url.searchParams.get('q')

  return (
    <article className='flex flex-col'>
      <div className='container flex flex-col w-full mx-auto'>
        <div className='my-4'>
          <p className='text-2xl'>Tìm kiếm: {search}</p>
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

      <div className='w-full  bg-[#4848A4] flex flex-col justify-center items-center space-y-8 py-8'>
        <p className='text-4xl font-medium text-white'>BOOKSTAR</p>
        <div className='flex flex-row space-x-36'>
          <div className='flex flex-col items-center space-y-4 w-52'>
            <FaTruckMonster size={120} color={'white'} />
            <p className='text-2xl text-center text-white'>Vân chuyển nhanh chóng</p>
          </div>
          <div className='flex flex-col items-center space-y-4 w-52'>
            <FaPager size={120} color={'white'} />
            <p className='text-2xl text-center text-white'>Khuyến mãi hấp dẫn</p>
          </div>
          <div className='flex flex-col items-center space-y-4 w-52'>
            <FaBookOpen size={120} color={'white'} />
            <p className='text-2xl text-center text-white'>Sách truyện phong phú</p>
          </div>
        </div>
      </div>

      <Ads />
    </article>
  )
}
export default SearchView
