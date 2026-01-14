/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { useResetRecoilState } from 'recoil'
import { logInState } from '../LogIn/store/atom'
import { useNavigate } from 'react-router-dom'
import { Input } from '@/components/ui/input'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useToast } from '@/hooks/use-toast'

const formUserSchema = z.object({
  firstName: z.string().min(2, {
    message: 'First name must be at least 2 characters.',
  }),
  lastName: z.string().min(2, {
    message: 'Last name must be at least 2 characters.',
  }),

  email: z.string().email({
    message: 'Invalid email address.',
  }),

  phoneNumber: z.string().min(10, {
    message: 'Phone number must be at least 10 characters.',
  }),

  dateOfBirth: z.string().min(10, {
    message: 'Date of birth must be at least 10 characters.',
  }),
})

const formPasswordSchema = z.object({
  password: z.string().min(8, {
    message: 'Password must be at least 8 characters.',
  }),
  confirmPassword: z.string().min(8, {
    message: 'Password must be at least 8 characters.',
  }),
})

const UserDetail: React.FC = () => {
  const navigate = useNavigate()
  const [state, setState] = React.useState<'Detail' | 'ChangePassword'>('Detail')
  const resetLogin = useResetRecoilState(logInState)
  const { toast } = useToast()

  const userForm = useForm({
    resolver: zodResolver(formUserSchema),
    defaultValues: {
      firstName: 'Thanh',
      lastName: 'Thanh',
      email: 'test@gmail.com',
      phoneNumber: '0123456789',
      dateOfBirth: '01/01/2000',
    },
  })

  const passwordForm = useForm({
    resolver: zodResolver(formPasswordSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  })

  const onSubmitUser = (data: any) => {
    console.log(data)
    toast({
      title: 'Thông báo',
      description: 'Cập nhật thông tin thành công',
    })
  }

  const onSubmitPassword = (data: any) => {
    console.log(data)
    toast({
      title: 'Thông báo',
      description: 'Đổi mật khẩu thành công',
    })
  }

  return (
    <div className='container flex flex-row px-24 mx-auto mt-20 space-x-12 mb-8'>
      <div className='w-[34rem] flex flex-col items-center justify-start bg-orange-50 h-[50rem] rounded-lg'>
        <div className='flex flex-col items-center justify-center w-full space-y-4 h-80 '>
          <div className='w-[120px] aspect-square flex items-center justify-center'>
            <img src='/avatar.jpg' alt='' className=' rounded-full' />
          </div>
          <div className='text-2xl'>Thanh Thanh</div>
        </div>
        <div className='w-full'>
          <button
            onClick={(event) => {
              event.preventDefault()
              setState('Detail')
            }}
            className={`${
              state === 'Detail' ? 'bg-orange-200' : ''
            } w-full p-4 space-y-4 text-base font-medium text-start text-black border-zinc-400`}
          >
            Thông tin cá nhân
          </button>
        </div>
        <div className='w-full'>
          <button
            onClick={(event) => {
              event.preventDefault()
              setState('ChangePassword')
            }}
            className={`${
              state === 'ChangePassword' ? 'bg-orange-200' : ''
            } w-full p-4 space-y-4 text-base font-medium text-start text-black border-zinc-400`}
          >
            Đổi mật khẩu
          </button>
        </div>
        <div className='flex items-end w-full text-black grow'>
          <div
            onClick={() => {
              resetLogin()
              navigate('/home')
            }}
            className='hover:cursor-pointer mx-auto bg px-4 py-2 flex flex-row rounded-full bg-primary items-center mb-4 font-bold  text-white'
          >
            <p>Đăng xuất</p>
          </div>
        </div>
      </div>

      {state === 'Detail' && (
        <div className='flex flex-col w-full space-y-12'>
          <div className='text-2xl '>Thông tin cá nhân</div>

          <Form {...userForm}>
            <form onSubmit={userForm.handleSubmit(onSubmitUser)} className='flex flex-col w-full gap-6'>
              <div className='flex justify-between gap-4'>
                <FormField
                  control={userForm.control}
                  name='firstName'
                  render={({ field }) => (
                    <FormItem className='w-full'>
                      <FormLabel>Họ</FormLabel>
                      <FormControl>
                        <Input placeholder='Họ' {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={userForm.control}
                  name='lastName'
                  render={({ field }) => (
                    <FormItem className='w-full'>
                      <FormLabel>Tên</FormLabel>
                      <FormControl>
                        <Input placeholder='Tên' {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={userForm.control}
                name='email'
                render={({ field }) => (
                  <FormItem className='w-full'>
                    <FormLabel>Địa chỉ email</FormLabel>
                    <FormControl>
                      <Input placeholder='Email' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className='flex justify-between gap-4'>
                <FormField
                  control={userForm.control}
                  name='phoneNumber'
                  render={({ field }) => (
                    <FormItem className='w-full'>
                      <FormLabel>Số điện thoại</FormLabel>
                      <FormControl>
                        <Input placeholder='Số điện thoại' {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={userForm.control}
                  name='dateOfBirth'
                  render={({ field }) => (
                    <FormItem className='w-full'>
                      <FormLabel>Ngày sinh</FormLabel>
                      <FormControl>
                        <Input placeholder='Ngày sinh' {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className='flex flex-row space-x-12 text-xl'>
                <button type='submit' className='py-3 w-[10.75rem] rounded-full bg-primary text-white ml-auto'>
                  Lưu
                </button>
              </div>
            </form>
          </Form>
        </div>
      )}
      {state === 'ChangePassword' && (
        <div className='flex flex-col w-full space-y-12'>
          <div className='text-2xl'>Đổi mật khẩu</div>

          <Form {...passwordForm}>
            <form onSubmit={passwordForm.handleSubmit(onSubmitPassword)} className='flex flex-col w-full gap-6'>
              <FormField
                control={passwordForm.control}
                name='password'
                render={({ field }) => (
                  <FormItem className='w-full'>
                    <FormLabel>Mật khẩu mới</FormLabel>
                    <FormControl>
                      <Input type='password' placeholder='Mật khẩu mới' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={passwordForm.control}
                name='confirmPassword'
                render={({ field }) => (
                  <FormItem className='w-full'>
                    <FormLabel>Xác nhận mật khẩu</FormLabel>
                    <FormControl>
                      <Input type='password' placeholder='Xác nhận mật khẩu' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className='text-base font-light'>
                Sử dụng tối thiểu 8 ký tự, và tối đa 15 ký tự. Chỉ bao gồm số, chữ thường, chữ in hoa và ký tự đặc biệt.
              </div>

              <div className='flex flex-row space-x-12 text-xl'>
                <button type='submit' className='py-3 w-[10.75rem] rounded-full bg-primary text-white ml-auto'>
                  Lưu
                </button>
              </div>
            </form>
          </Form>
        </div>
      )}
    </div>
  )
}

export default UserDetail
