import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { mangaFake } from '@/mockData/user'
import React from 'react'
import { useNavigate } from 'react-router-dom'

const CheckoutView: React.FC = () => {
  const navigate = useNavigate()
  const [step, setStep] = React.useState<number>(1)
  return (
    <>
      {step !== 3 && (
        <div className='container flex flex-col items-center mx-auto'>
          <div className='flex items-start justify-around w-full max-w-[1440px] my-8'>
            {step === 1 && (
              <div className='flex flex-col w-[700px]'>
                <div className='text-[32px]  font-medium pb-4'>Thông tin nhận hàng</div>
                <form action='' className='flex flex-col gap-10'>
                  <div className='flex justify-between space-x-8 text-xl '>
                    <div className='flex flex-col space-y-2 grow'>
                      <Input placeholder='Họ' type='text' name='' id='' className='p-2' />
                    </div>
                    <div className='flex flex-col space-y-2 grow'>
                      <Input type='text' name='' id='' className='p-2' placeholder='Tên' />
                    </div>
                  </div>

                  <div className='flex justify-between space-x-8 text-xl '>
                    <div className='flex flex-col space-y-2 grow'>
                      <Input type='text' name='' id='' className='p-2' placeholder='Email' />
                    </div>
                  </div>

                  <div className='flex justify-between space-x-8 text-xl '>
                    <div className='flex flex-col space-y-2 grow'>
                      <Input type='text' name='' id='' className='p-2' placeholder='Số điện thoại' />
                    </div>
                  </div>

                  <div className='flex justify-between space-x-8 text-xl '>
                    <div className='flex flex-col space-y-2 grow'>
                      <Input type='text' name='' id='' className='p-2' placeholder='Địa chỉ' />
                    </div>
                  </div>
                  <button
                    onClick={(event) => {
                      event.preventDefault()
                      setStep(2)
                    }}
                    className='px-8 py-2 w-fit text-white text-xl hover:shadow-lg rounded-full bg-primary'
                  >
                    Tiếp tục
                  </button>
                </form>
              </div>
            )}
            {step === 2 && (
              <div className='flex flex-col w-[700px] space-y-12'>
                <div className='flex flex-col w-full p-6 shadow-xl rounded-xl border-[0.5px] border-zinc-200 border-solid'>
                  <div className='text-lg'>
                    Đơn hàng <span className='font-bold'>#02144143</span>
                  </div>
                  <div className='text-[42px] font-semibold text-[#000080]'>750.000 đ</div>
                  <div className='text-gray-500'>Thông tin người nhận</div>
                  <div>
                    <div className='flex justify-between'>
                      <div className='flex flex-col'>
                        <div className='text-xl'>Nguyễn Văn A</div>
                        <div className='text-lg'>0123456789</div>
                        <div className='text-lg'>123 Đường ABC, Phường XYZ, Quận 1, TP.Hồ Chí Minh</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className='text-3xl font-[450]'>Chọn phương thức thanh toán</div>

                <div className='flex flex-col justify-center text-lg font-[500] space-y-4'>
                  <div className='flex items-center space-x-4'>
                    <Input type='radio' id='upon' name='radio' className='w-4' />
                    <Label className=' cursor-pointer' htmlFor='upon'>
                      Thanh toán khi nhận hàng
                    </Label>
                  </div>
                  <div className='flex cursor-pointer items-center space-x-4'>
                    <Input type='radio' id='qr' name='radio' className='w-4' />
                    <Label className=' cursor-pointer' htmlFor='qr'>
                      Thanh toán qua QR code
                    </Label>
                  </div>
                  <div className='flex cursor-pointer items-center space-x-4'>
                    <Input type='radio' id='visa' name='radio' className='w-4' />
                    <Label className=' cursor-pointer' htmlFor='visa'>
                      Thanh toán bằng thẻ Visa/MasterCard
                    </Label>
                  </div>
                </div>

                <div>
                  <button
                    onClick={(event) => {
                      event.preventDefault()
                      setStep(3)
                    }}
                    className='px-8 py-2 text-white rounded-full bg-primary text-wh200 text-xl hover:shadow-lg'
                  >
                    Thanh toán
                  </button>
                </div>
              </div>
            )}

            <div className='p-7 rounded-lg bg-orange-50 w-[460px] flex flex-col space-y-4'>
              <div className='text-[26px]'>Thông tin đơn hàng</div>
              <div className='flex flex-col gap-3'>
                {mangaFake.map((manga, index) => (
                  <div key={index} className='grid grid-cols-3 gap-2'>
                    <div>
                      {/* name book */}
                      {manga.attributes.title.en.slice(0, 12)}...
                    </div>
                    <div>x 1</div>
                    <div className='font-bold text-end'>150.000 đ</div>
                  </div>
                ))}
              </div>

              <div className='flex flex-col space-y-2'>
                <div className='text-gray-600'>Mã giảm giá</div>
                <div className='flex justify-between space-x-2'>
                  <Input type='text' className='w-[70%] bg-white p-2' />
                  <Button className='w-[30%] text-center px-4 py-2 rounded-md bg-primary text-white'>Nhập</Button>
                </div>
              </div>

              <div className='flex flex-col text-[18px] pt-6 space-y-2'>
                <div className='flex justify-between'>
                  <div>Tạm tính</div>
                  <div className='px-4 pr-0 py-2'>750.000 đ</div>
                </div>
                <div className='flex justify-between'>
                  <div>Phí ship</div>
                  <div className='px-4 pr-0 py-2'>20.000 đ</div>
                </div>
                <div className='flex justify-between'>
                  <div>Giảm giá</div>
                  <div className='px-4 pr-0 py-2'>
                    <span className='text-red-500'>- 50.000 đ</span>
                  </div>
                </div>
                <div className='flex justify-between'>
                  <div className='text-2xl font-bold'>Tổng cộng</div>
                  <div className='px-4 py-2 pr-0 font-bold'>720.000 đ</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {step === 3 && (
        <div className='container flex flex-col items-center justify-center mx-auto space-y-2 h-96'>
          <div className='text-3xl font-medium'>BẠN ĐÃ ĐẶT HÀNG THÀNH CÔNG</div>
          <div className='text-3xl font-extralight'>Mã đơn hàng #02144143</div>
          <div className='pt-8'>
            <button
              onClick={(event) => {
                event.preventDefault()
                navigate('/home')
              }}
              className='rounded-lg shadow-xl px-8 text-xl bg-primary py-3 text-white'
            >
              Quay về trang chủ
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default CheckoutView
