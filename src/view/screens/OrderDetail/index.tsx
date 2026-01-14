import { cn } from '@/lib/utils'
import React from 'react'
import { useNavigate } from 'react-router-dom'

const randomId = () => Math.floor(Math.random() * 100000)

const fakeData = [
  {
    orderId: randomId(),
    date: '10/11/2024',
    totalPrice: '150.000',
    status: 'Đang giao',
  },
  {
    orderId: randomId(),
    date: '10/09/2024',
    totalPrice: '150.000',
    status: 'Đã nhận hàng',
  },
  {
    orderId: randomId(),
    date: '10/08/2024',
    totalPrice: '150.000',
    status: 'Đã nhận hàng',
  },
]

const OrderDetailView: React.FC = () => {
  const navigate = useNavigate()
  return (
    <div className='container flex flex-col mx-auto mt-8'>
      <div className='text-2xl font-bold'>TÌNH TRẠNG ĐƠN HÀNG</div>
      <div className='mt-4 mb-20'>
        <div className='py-6 grid grid-cols-4 bg-gray-100 rounded-t-lg'>
          <div className='col-span-1 font-bold text-center'>Mã đơn hàng</div>
          <div className='col-span-1 font-bold text-center'>Ngày mua</div>
          <div className='col-span-1 font-bold text-center'>Thành tiền</div>
          <div className='col-span-1 font-bold text-center'>Tình trạng</div>
        </div>
        {fakeData.map((item) => (
          <div
            key={item.orderId}
            className='py-6 grid grid-cols-4 border-b border-gray-200 cursor-pointer hover:bg-gray-100'
            onClick={() => navigate(`/origin-cart-detail`)}
          >
            <div className='col-span-1 text-center font-bold text-primary'>{item.orderId}</div>
            <div className='col-span-1 text-center'>{item.date}</div>
            <div className='col-span-1 text-center'>{item.totalPrice}</div>
            <div
              className={cn('col-span-1 px-4 py-2 rounded-md w-fit mx-auto', {
                'bg-orange-400': item.status === 'Đang giao',
                'bg-green-500': item.status === 'Đã nhận hàng',
              })}
            >
              {item.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default OrderDetailView
