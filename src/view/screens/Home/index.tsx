import React from 'react'
import { NewBookHomeComponent } from './component'
import { BestSellerComponent } from './component/BestSellerComponent'
import ListPostComponent from './component/ListPostComponent'
import { HotSaleComponent } from './component/HotSaleComponent'
import { FaShippingFast } from 'react-icons/fa'
import { RiServiceLine } from 'react-icons/ri'
import { MdPriceChange } from 'react-icons/md'
import Ads from '@/view/component/Ads'

const HomeView = () => {
  return (
    <article className='flex flex-col'>
      {/* <HeaderHomeComponent /> */}
      <NewBookHomeComponent />
      <BestSellerComponent />
      <HotSaleComponent />

      <div className='w-full flex flex-col justify-center items-center space-y-8 py-8 bg-gray-100'>
        <div className='flex flex-row space-x-36'>
          <div className='flex flex-col items-center space-y-4 w-52'>
            <RiServiceLine size={120} className='text-primary' />
            <p className='text-2xl text-center'>Dịch vụ tận tâm</p>
          </div>
          <div className='flex flex-col items-center space-y-4 w-52'>
            <FaShippingFast size={120} className='text-primary' />
            <p className='text-2xl text-center'>Vận chuyển chu đáo</p>
          </div>
          <div className='flex flex-col items-center space-y-4 w-52'>
            <MdPriceChange size={120} className='text-primary' />
            <p className='text-2xl text-center'>Giá cả hợp lý</p>
          </div>
        </div>
      </div>
      <ListPostComponent />

      <Ads />
    </article>
  )
}
export default HomeView
