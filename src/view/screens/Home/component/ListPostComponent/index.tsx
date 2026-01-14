import React from 'react'
import { FaBook, FaPencilRuler, FaGift } from 'react-icons/fa'
import { BsBagFill, BsFillPrinterFill } from 'react-icons/bs'
import { useToast } from '@/hooks/use-toast'

const categories = [
  {
    title: 'Sách/Truyện',
    img: <FaBook size={40} />,
  },
  {
    title: 'Dụng cụ học tập',
    img: <FaPencilRuler size={40} />,
  },
  {
    title: 'Văn phòng phẩm',
    img: <BsBagFill size={40} />,
  },
  {
    title: 'In ấn trực tuyến',
    img: <BsFillPrinterFill size={40} />,
  },
  {
    title: 'Quà tặng',
    img: <FaGift size={40} />,
  },
]

const ListPostComponent: React.FC = () => {
  const { toast } = useToast()
  return (
    <div className='flex flex-col w-screen space-y-4 '>
      <div className='w-full py-4 mx-16 text-2xl'>SẢN PHẨM</div>
      <div className='flex items-center justify-center gap-8'>
        {categories.map((category, index) => (
          <div
            key={index}
            className='py-2 text-primary 2xl:mt-0 mt-4 cursor-pointer h-40 w-48 flex flex-col items-center justify-center gap-4 rounded-md hover:bg-gray-100'
          >
            {category.img}
            <div className='text-black'>{category.title}</div>
          </div>
        ))}
      </div>

      <div className='flex justify-center w-full py-8'>
        <button
          className='py-2 px-7 font-medium rounded-full bg-primary text-white hover:shadow-lg'
          onClick={() => {
            toast({
              title: 'Xem tất cả',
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

export default ListPostComponent
