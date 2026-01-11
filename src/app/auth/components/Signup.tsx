'use client'
import Button from '@/components/ui/button/Button'
import Input from '@/components/ui/input/Input'
import React, { useState } from 'react'
import bg from './../../../../public/images/dottedbg.jpg'
import Image from 'next/image'
import { Roles } from '@/enums/role.enum'

const Signup = () => {
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [formData, setFromData] = useState<{
        email: string
        password: string
        role: Roles
    }>({
        email: "",
        password: "",
        role: Roles.resident,
    });
    

  return (
        <main className='w-full h-full overflow-hidden bg-blue-400 relative' >
            <Image
            src={bg}
            alt='building'
            width={2000}
            height={2000}
            className='object-cover h-full'
            />
            <div className='absolute inset-0 z-10 flex items-center flex-col gap-16 justify-center px-32 py-36'>
              <div className='text-white text-5xl font-semibold w-full flex justify-start px-10'>
                <h1>Sign Up</h1>
              </div>
              < div className=' w-full h-full backdrop-blur-md rounded-2xl z-10 flex flex-col justify-between p-10'>
                <div className='flex flex-col gap-4'>
                  <h1 className='small-title text-white'>Enter your email</h1>
                  <Input
                  placeholder='Email . . .'
                  name="email"
                   />
                </div>
                <div className='flex flex-col gap-4'>
                  <h1 className='small-title text-white'>Enter your password</h1>
                  <Input 
                  placeholder='Password . . .'
                  name="pasword"
                  type='password'
                  icon={true}
                  />
                </div>

                <div className='flex flex-col gap-4'>
                  <h1 className='small-title text-white'>Select Role</h1>
                  <div className='h-14 w-155 bg-white rounded-lg flex justify-between items-center px-5'>
                    <div>1</div>
                    <div>{ isModalOpen ? <></> : <></>}</div>
                  </div>
                </div>

                <div className='w-full h-auto flex justify-center'>
                  <Button title='Log In' width={620} />
                </div>
            </div>
            </div>
          </main>
  )
}

export default Signup