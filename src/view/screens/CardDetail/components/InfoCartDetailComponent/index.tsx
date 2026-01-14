import React from 'react'
import { format } from 'date-fns'
import { CalendarIcon } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { FaPlus } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import { useToast } from '@/hooks/use-toast'

interface QuantityInfoCartDetailComponentProps {
  quantity: number
}
interface PriceInfoCartDetailComponentProps {
  price: number
}
interface InfoCartDetailComponentProps extends React.ComponentProps<'article'> {}
export const HeaderInfoCartDetailComponent = () => {
  return (
    <section className='inline-flex items-center space-x-2'>
      <p className='font-bold text-xl'>Địa chỉ giao hàng</p>
      <p className='text-xl'>: 123 Nguyễn Văn Linh, Đà Nẵng</p>
    </section>
  )
}
export const AddressInfoCartDetailComponent = () => {
  const [date, setDate] = React.useState<Date | undefined>(new Date())

  return (
    <section className='flex items-center justify-between'>
      <p className='text-xl'>Thời gian giao hàng</p>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant={'outline'}
            className={cn('w-[280px] justify-start text-left font-normal', !date && 'text-muted-foreground')}
          >
            <CalendarIcon />
            {date ? format(date, 'PPP') : <span>Pick a date</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className='w-auto p-0'>
          <Calendar mode='single' selected={date} onSelect={setDate} initialFocus />
        </PopoverContent>
      </Popover>
    </section>
  )
}
export const QuantityInfoCartDetailComponent: React.FC<QuantityInfoCartDetailComponentProps> = () => {
  const [quantity, setQuantity] = React.useState(1)

  const handleIncrease = () => {
    setQuantity(quantity + 1)
  }

  const handleDecrease = () => {
    setQuantity(quantity - 1)
  }
  return (
    <section className='flex flex-row items-center justify-between space-x-4 w-full'>
      <p className='font-bold'>Số Lượng</p>
      <div className='flex flex-row border-[1px] bg-white border-solid border-gray-400 justify-center items-center space-x-4 py-1 px-4 rounded-lg'>
        <button onClick={handleDecrease} className='w-8 h-8 rounded-full border' disabled={quantity === 1}>
          -
        </button>
        <p>{quantity}</p>
        <button onClick={handleIncrease} disabled={quantity === 10} className='w-8 h-8 rounded-full border'>
          +
        </button>
      </div>
    </section>
  )
}
export const PriceInfoCartDetailComponent: React.FC<PriceInfoCartDetailComponentProps> = () => {
  return (
    <section className='flex flex-row items-center justify-between w-full'>
      <p className='font-bold py-2 text-center'>Tổng tiền</p>
      <p className='font-bold py-2'>150.000đ</p>
    </section>
  )
}
export const ButtonInfoCartDetailComponent = () => {
  const navigate = useNavigate()
  const { toast } = useToast()
  return (
    <section className='flex flex-row items-center justify-center space-x-4 w-full p-[10px]'>
      <Button className='bg-primary text-white px-4 rounded-full py-2' onClick={() => navigate('/cart')}>
        Mua ngay
      </Button>
      <Button
        onClick={() => {
          toast({
            title: 'Thêm vào giỏ hàng thành công',
            description: 'Sản phẩm đã được thêm vào giỏ hàng',
          })
        }}
        className='bg-primary text-white px-4 rounded-full py-2'
      >
        Thêm vào giỏ hàng
      </Button>
    </section>
  )
}
export const InfoCartDetailComponent: React.FC<InfoCartDetailComponentProps> = () => {
  return (
    <article className='w-[640px] bg-orange-50 rounded-md flex flex-col p-4 space-y-4'>
      <HeaderInfoCartDetailComponent />
      <div className='w-full' />
      <AddressInfoCartDetailComponent />
      <QuantityInfoCartDetailComponent quantity={1} />
      <PriceInfoCartDetailComponent price={100000} />
      <ButtonInfoCartDetailComponent />
    </article>
  )
}
