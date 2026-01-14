import { Button } from '@/components/ui/button'
import { mangaFake } from '@/mockData/user'
import React from 'react'
import { useNavigate } from 'react-router-dom'

const OriginCartDetail: React.FC = () => {
  const navigate = useNavigate()
  return (
    <div className='container mx-auto p-2.5 flex flex-col justify-center items-center space-y-[1.625rem] w-[80rem]'>
      <div className='flex flex-col bg-orange-50 rounded-lg mr-auto  w-1/2 px-4 py-2 space-y-2'>
        <div className='py-2 text-xl flex gap-4 items-center'>
          <p>CHI TIẾT ĐƠN HÀNG</p>
          <div className='px-4 py-2 text-base bg-orange-400 rounded-full w-fit font-medium'>Đang giao</div>
        </div>
        <div className='flex flex-col py-3 text-xl font-[350] space-y-1'>
          <div className='flex items-center gap-4'>
            <div className='w-[150px] text-gray-500'>Mã đơn hàng</div>
            <div className=''>#123456</div>
          </div>
          <div className='flex items-center gap-4'>
            <div className='w-[150px] text-gray-500'>Ngày mua</div>
            <div className=''>01/01/2022</div>
          </div>
          <div className='flex items-center gap-4'>
            <div className='w-[150px] text-gray-500'>Tổng tiền</div>
            <div className=''>150.000d</div>
          </div>
          <div className='flex items-center gap-4'>
            <div className='w-[150px] text-gray-500'>Ghi chú</div>
            <div className=''>Không</div>
          </div>
        </div>
      </div>
      <div className='flex w-full px-4 bg-gray-100 rounded-lg'>
        <div className='py-2 pl-4 space-y-3 grow border-r'>
          <div className='text-xl '>Thông tin người nhận</div>
          <div className='flex flex-col space-y-3 font-light'>
            <div>
              <span>Người nhận:</span> <span className='font-semibold'>Nguyễn Văn A</span>
            </div>
            <div>
              <span>Số điện thoại:</span> <span className='font-semibold'>0123456789</span>
            </div>
            <div>
              <span>Địa chỉ:</span> <span className='font-semibold'>123 Nguyễn Văn Linh, Đà Nẵng</span>
            </div>
          </div>
        </div>
        <div className='h-auto'></div>
        <div className='w-1/2 py-2 space-y-3 pl-4'>
          <div className='text-xl'>Phương thức thanh toán</div>
          <div className='flex flex-col space-y-3 font-light'>
            <div>
              <span>Phương thức:</span> <span className='font-semibold'>Thanh toán khi nhận hàng</span>
            </div>
            <div>
              <span>Trạng thái:</span> <span className='font-semibold'>Chưa thanh toán</span>
            </div>
            <div></div>
          </div>
        </div>
      </div>
      <div className='flex flex-col w-full px-4 space-y-2 text-base'>
        <div className='flex justify-between w-full py-6 text-xl'>
          <div className='w-[6%] text-center'>STT</div>
          <div className='w-1/12'>Hình ảnh</div>
          <div className='w-3/12'>Tên sản phẩm</div>
          <div className='w-3/12'>Giá tiền</div>
          <div className='w-1/12'>Số lượng</div>
          <div className='w-1/12'>Thành tiền</div>
        </div>
        <div className='flex justify-between w-full py-2 text-xl border-t-[1px] border-gray-300 items-center '>
          <div className='w-[6%] text-center flex items-center justify-center'>
            <p>1</p>
          </div>
          <div className='w-1/12'>
            <div className='w-[80px] h-[112px] bg-gray-300'>
              <img src={mangaFake[3].link} alt='cover' className='w-[80px] h-[112px] object-cover' />
            </div>
          </div>
          <div className='w-3/12'>
            <span>
              <span className=''>Ore ga</span>
            </span>
          </div>
          <div className='w-3/12'>150.000 đ</div>
          <div className='w-1/12 text-center p-2'>1</div>
          <div className='w-1/12 '>150.000 đ</div>
        </div>
        <div className='flex flex-col justify-end'>
          <div className='flex justify-end items-cen'>
            <span>Thành tiền :</span>
            <div className='text-xl text-end w-[120px]'>150.000 đ</div>
          </div>
          <div className='flex justify-end items-cen'>
            <span>Phí vận chuyển :</span>
            <div className='text-xl text-end w-[120px]'>20.000 đ</div>
          </div>
          <div className='flex justify-end items-cen'>
            <span>Giảm giá :</span>
            <div className='text-xl text-end w-[120px]'>50.000 đ</div>
          </div>
          <div className='flex justify-end items-cen'>
            <span>Tổng tiền :</span>
            <div className='font-semibold text-xl text-end w-[120px]'>120.000 đ</div>
          </div>
        </div>
      </div>
      <div className='flex items-center justify-center w-full '>
        <Button onClick={() => navigate('/order')} className='px-4 py-2 rounded-lg text-white bg-primary'>
          Xem danh sách đơn hàng
        </Button>
      </div>
    </div>
  )
}

export default OriginCartDetail
