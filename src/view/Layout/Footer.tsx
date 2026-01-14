import React from 'react'
import { FaFacebook, FaInstagramSquare, FaTiktok } from 'react-icons/fa'

const FooterLayout: React.FC = () => {
  return (
    <div className='w-screen flex flex-row py-16 border-t-[0.5px] '>
      <div className='flex flex-col w-1/3 px-6 space-y-1 text-xl font-[400] justify-center items-center'>
        {/* <Logo className='h-32' /> */}
        <div className='h-[100px] w-[200px] flex items-center justify-center'>
          <img src='/logo.png' alt='' />
        </div>
        <div className='w-full text-center px-4 py-2'>0798899089</div>
        <div className='w-full text-center px-4 py-2'>Số 1, Đại Cồ Việt, Hai Bà Trưng, Hà Nội</div>
        <div className='w-full text-center px-4 py-2'>bookstar@gmail.com</div>
      </div>
      <div className='grid grid-cols-3 gap-6 pr-10 flex-1'>
        <div className='flex flex-col space-y-4 text-xl'>
          <div className='font-bold'>HỖ TRỢ</div>
          <div className='font-[350] text-start cursor-pointer hover:text-blue-500'>Hotline: 0798899089</div>
          <div className='font-[350] text-start cursor-pointer hover:text-blue-500'>Email: bookstar@gmail.com</div>
        </div>
        <div className='flex flex-col space-y-4 text-xl'>
          <div className='font-bold'>CHÍNH SÁCH</div>
          <div className='font-[350] text-start cursor-pointer hover:text-blue-500'>Điều khoản sử dụng</div>
          <div className='font-[350] text-start cursor-pointer hover:text-blue-500'>Chính sách bảo mật</div>{' '}
          <div className='font-[350] text-start cursor-pointer hover:text-blue-500'>Chính sách cộng đồng</div>
          <div className='font-[350] text-start cursor-pointer hover:text-blue-500'>
            Chính sách đổi trả và hoàn tiền
          </div>
        </div>

        <div className='flex flex-col gap-4 text-xl font-[400]'>
          <div className='font-bold'>Mạng xã hội</div>

          <div className='!m-0 font-[350] items-center justify-start flex space-x-2'>
            <a href='#' target='_blank' className='flex items-center gap-2 cursor-pointer hover:text-blue-500'>
              <FaFacebook />
              <span>Facebook</span>
            </a>
          </div>
          <div className='!m-0 font-[350] items-center justify-start flex space-x-2'>
            <a href='#' target='_blank' className='flex items-center gap-2 cursor-pointer hover:text-blue-500'>
              <FaInstagramSquare />
              <span>Instagram</span>
            </a>
          </div>
          <div>
            <a href='#' target='_blank' className='flex items-center gap-2 cursor-pointer hover:text-blue-500'>
              <FaTiktok />
              <span>Tiktok</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FooterLayout
