'use client'
import Image from 'next/image'
import React, { useState } from 'react'
import building from './../../../public/images/building1.jpg'
import Button from '@/components/ui/button/Button'
import Input from '@/components/ui/input/Input'
import Signup from './components/Signup'
import { login } from '@/services/auth/login'
import { useRouter } from 'next/navigation'

const AuthPage = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<string | null>(null);
  const [formData, setFromData] = useState({
    email: "",
    password: "",
  });
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {name, value} = e.target
    setFromData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async () => {
    setIsLoading(true);
    setErrors(null);
    try {
      const result = await login(formData);
      router.push('/dashboard');
    } catch (error: any) {
      setErrors(error.message);
    } finally {
      setIsLoading(false);
    }
  }


  return (
    <section className='page'>
      <div className='  border border-gray-200  overflow-hidden'>
        <div className='w-full h-full grid grid-cols-2 grid-rows-1 shadow-[0_25px_36px_rgba(0,0,0,0.7)]'>
          <div className='w-full h-full overflow-hidden dark-bg-image '>
            <Image
            src={building}
            alt='building'
            width={2000}
            height={2000}
            className='object-center'
            />
            <div className='absolute inset-0 z-10 flex items-center flex-col gap-16 justify-center px-32 py-36'>
              <h1 className='text-white text-5xl font-semibold'>Welcome to PropertyHub</h1>
              <div className=' w-full h-full backdrop-blur-md rounded-2xl z-10 flex flex-col justify-between p-10'>
                <div className='flex flex-col gap-6 text-white'>
                  <h1 className='text-white text-4xl'>Log In</h1>
                  <p className='text-xl'>Log in to your account.</p>
                </div>
                <div className='flex flex-col gap-4'>
                  <h1 className='small-title text-white'>Enter your email</h1>
                  
                  <Input
                  placeholder='Email . . .'
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                   />
                  {errors && (<div className='text-red-600 text-xl'>{errors}</div>)}
                </div>
                <div className='flex flex-col gap-4'>
                  <h1 className='small-title text-white'>Enter your password</h1>
                  <Input 
                  placeholder='Password . . .'
                  name="password"
                  type='password'
                  value={formData.password}
                  onChange={handleChange}
                  icon={true}
                  />
                </div>
                <div className='w-full h-auto flex justify-end'>
                  <Button 
                  title='Log In' 
                  width={150}
                  onClick={handleSubmit}
                  isLoading={isLoading}
                  loadingTitle='Logging In...' />
                </div>
              </div>
            </div>
          </div>
          <div>
            <Signup />
          </div>
        </div>
      </div>
    </section>
  )
}

export default AuthPage