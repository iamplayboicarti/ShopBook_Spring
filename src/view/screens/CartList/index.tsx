import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { mangaFake } from '@/mockData/user'
import React from 'react'
import { useNavigate } from 'react-router-dom'

const CartListView: React.FC = () => {
  const navigation = useNavigate()
  return (
    <>
      <div className='container flex flex-col py-8 mx-auto max-w-[1080px] '>
        <div className='text-3xl'>GIỎ HÀNG</div>

        <div className='bg-gray-100 container mx-auto grid grid-cols-5 gap-8 px-8 py-4 mt-8 rounded-t-lg'>
          <div className='col-span-1 flex items-center justify-start gap-2'>
            <Input type='checkbox' className='w-6 h-6' />
            <p>Chọn tất cả</p>
          </div>
          <div className='col-span-1 '>Tên sách</div>
          <div className='col-span-1 '>Số lượng</div>
          <div className='col-span-1 '>Thành tiền</div>
        </div>
        {mangaFake.map((manga) => (
          <div key={manga.id} className='container mx-auto grid items-center grid-cols-5 gap-8 px-8 py-4 border-b'>
            <div className='flex flex-row items-center justify-start gap-3'>
              <Input type='checkbox' className=' border-black h-6 w-6 rounded-lg' />
              <img src={manga.link} alt='' className='w-16 h-20  bg-gray-300' />
            </div>
            <div className='col-span-1'>
              <p className='font-semibold text-xl'>{manga.author.attributes.name}</p>
            </div>
            <div className='col-span-1'>
              <Input defaultValue={1} type='number' className='w-[50px]' />
            </div>
            <div className='col-span-1'>150.000</div>
            <Button className='text-end col-span-1 w-fit ml-auto bg-red-500 text-white hover:bg-red-400'>Xóa</Button>
          </div>
        ))}

        <div className='container flex flex-col items-end pt-12 mx-auto space-y-8'>
          <div className='flex flex-row items-center space-x-16 text-xl font-bold'>
            <div>Tổng cộng</div>
            <div className='px-2 py-3 text-blue-500'>750.000 đ</div>
          </div>
          <div className=''>
            <Button onClick={() => navigation('/checkout')} className='text-white rounded-full px-12 py-6 text-lg'>
              THANH TOÁN
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}

export default CartListView
