import React from 'react'
import { useRecoilState, useRecoilValue } from 'recoil'
import { logInFormState, logInState } from './store/atom'
// import { useNavigate } from 'react-router-dom'
import { useLogIn } from './store/hook'
import { FadeLoader } from 'react-spinners'
// import { useLogIn } from './store/hook'
// import { FadeLoader } from 'react-spinners'

import { Input } from '@/components/ui/input'
import { useNavigate } from 'react-router-dom'

const LogInView: React.FC = () => {
  const navigate = useNavigate()
  const [logInForm, setLogInForm] = useRecoilState(logInFormState)
  const logIn = useRecoilValue(logInState)
  const { onLogIn } = useLogIn()
  return (
    <div className='flex items-center  justify-center w-screen h-screen'>
      <form action='' className='w-[46.875rem] border rounded-2xl py-20 px-24'>
        <div className='flex flex-col space-y-8 '>
          {/* logo */}
          <div className='h-[80px] flex items-center  justify-center'>
            <img src='/logo.png' alt='' className='h-[280px]' />
          </div>
          <div className='text-2xl font-semibold text-center text-primary'>ĐĂNG NHẬP</div>
          <div className='flex flex-col space-y-8'>
            <Input
              type='text'
              placeholder='Tên đăng nhập hoặc email'
              className='h-12'
              value={logInForm.email}
              onChange={(event) => setLogInForm((preState) => ({ ...preState, email: event.target.value }))}
            />

            <div
              className={`${
                logIn.state === 'hasError' && 'border-[#D50000]'
              } text-xl h-14border-[1px] rounded-solid flex flex-row justify-between items-center`}
            >
              <Input
                type='password'
                value={logInForm.password}
                onChange={(event) => setLogInForm((preState) => ({ ...preState, password: event.target.value }))}
                placeholder='Mật khẩu'
                className='h-12'
              />
            </div>
          </div>
          {logIn.state === 'hasError' && <div className='text-[#D50000] text-xl pl-8'>{logIn.message}</div>}
          <div className='flex justify-center w-full'>
            <button
              onClick={(event) => {
                event.preventDefault()
                onLogIn()
              }}
              className='p-4  w-[17.75rem] bg-primary h-[80px] text-2xl font-bold flex justify-center text-white rounded-full items-center'
            >
              {logIn.state === 'loading' && <FadeLoader color='white' />}
              {(logIn.state === 'idle' || logIn.state === 'hasError') && 'Đăng nhập'}
            </button>
          </div>
          <div className='text-xl font-bold text-center'>Quên mật khẩu?</div>
          <div className='flex flex-row justify-center text-xl'>
            Chưa có tài khoản? &nbsp;{' '}
            <p onClick={() => navigate('/signup')} className='text-primary font-bold hover:cursor-pointer'>
              Đăng ký ngay
            </p>
          </div>
        </div>
      </form>
    </div>
  )
}
export default LogInView
