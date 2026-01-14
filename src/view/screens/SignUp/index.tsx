import React from 'react'
import { Input } from '@/components/ui/input'
import { useNavigate } from 'react-router-dom'
import { useToast } from '@/hooks/use-toast'

const LogInView: React.FC = () => {
  const { toast } = useToast()
  const navigate = useNavigate()
  return (
    <div className='flex items-center  justify-center w-screen h-screen'>
      <form action='' className='w-[46.875rem] border rounded-2xl py-20 px-24'>
        <div className='flex flex-col space-y-8 '>
          {/* logo */}
          <div className='h-[80px] flex items-center  justify-center'>
            <img src='/logo.png' alt='' className='h-[280px]' />
          </div>
          <div className='text-2xl font-semibold text-center text-primary'>ĐĂNG KÝ</div>
          <div className='flex flex-col space-y-8'>
            <Input type='text' placeholder='Tên đăng nhập hoặc email' className='h-12' />

            {/* email */}
            <Input type='text' placeholder='Email' className='h-12' />

            {/* password */}
            <Input type='password' placeholder='Mật khẩu' className='h-12' />

            {/* confirm password */}
            <Input type='password' placeholder='Nhập lại mật khẩu' className='h-12' />

            <button
              onClick={(event) => {
                event.preventDefault()
                toast({
                  title: 'Đăng ký',
                  description: 'Tính năng đang phát triển',
                })
              }}
              className='p-4 h-[80px] w-[17.75rem] bg-primary mx-auto text-2xl font-bold flex justify-center text-white rounded-full items-center'
            >
              Đăng ký
            </button>
          </div>

          <div className='flex flex-row justify-center text-xl'>
            Đã có tài khoản? &nbsp;{' '}
            <p onClick={() => navigate('/login')} className='text-primary font-bold hover:cursor-pointer'>
              Đăng nhập
            </p>
          </div>
        </div>
      </form>
    </div>
  )
}
export default LogInView
