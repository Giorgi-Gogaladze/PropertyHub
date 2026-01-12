'use client'
import Button from '@/components/ui/button/Button'
import Input from '@/components/ui/input/Input'
import React, { useState } from 'react'
import bg from './../../../../public/images/dottedbg.jpg'
import Image from 'next/image'
import { roles, Roles } from '@/enums/role.enum'
import { RiArrowDownSLine } from 'react-icons/ri'
import { register } from '@/services/register'

const Signup = () => {
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [errors, setErrors] = useState<string | null>(null);
    const [success, setSuccess] = useState<boolean>(false);
    const [formData, setFromData] = useState<{
        email: string
        password: string
        role: Roles
    }>({
        email: "",
        password: "",
        role: Roles.resident,
    });
    
    const handleRoleChange = (role: Roles) => {
      setFromData(prev => ({
        ...prev, 
        role
      }));
      setIsModalOpen(false);
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const {name, value} = e.target;
      setFromData((prev) => ({...prev, [name]: value}))
    }

    const handleSubmit = async () => {
      setIsLoading(true);
      setErrors(null);
      try {
        const res = await register(formData);
        console.log('res:', res)
        setSuccess(success);
      } catch (error: any) {
        console.log(error.message)
        setErrors(error.message)
      } finally {
        setIsLoading(false);
      }
    }

  return (
        <main className='w-full h-full overflow-hidden bg-blue-400 relative' >
            <Image
            src={bg}
            alt='building'
            width={2000}
            height={2000}
            className='object-cover h-full'
            />
            <div className='absolute inset-0 z-10 flex items-center flex-col gap-16 justify-center px-32 py-28'>
              <div className='text-white text-5xl font-semibold w-full flex justify-start px-10'>
                <h1>Sign Up</h1>
                {success && (
                  <h1>success</h1>
                )}
              </div>
              < div className=' w-full h-full backdrop-blur-md rounded-2xl z-10 flex flex-col justify-between p-10'>
                <div className='flex flex-col gap-4'>
                  <h1 className='small-title text-white'>Enter your email</h1>
                  <Input
                  placeholder='Email . . .'
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                   />
                </div>
                <div className='flex flex-col gap-4'>
                  <h1 className='small-title text-white'>Enter your password</h1>
                  <Input 
                  placeholder='Password . . .'
                  name="password"
                  type='password'
                  icon={true}
                  value={formData.password}
                  onChange={handleChange}
                  />
                </div>
                <div className='flex flex-col'>
                  <h1 className='small-title text-white mb-4'>Select Role</h1>
                  <div className={`h-14 w-full bg-white rounded-t-lg flex justify-between items-center px-5 ${!isModalOpen ? 'rounded-b-lg' : ''}`}>
                    <div className='text-xl'>{formData.role}</div>
                    <RiArrowDownSLine
                    onClick={() => setIsModalOpen(prev => !prev)}
                    className={`text-4xl transition-transform duration-300 ${isModalOpen ? 'rotate-180' : 'rotate-0'}`}
                     />
                  </div>
                  {isModalOpen && 
                    (
                      <div className={`h-35 w-full bg-white text-xl rounded-b-lg flex flex-col justify-between`}>
                        {roles.map((role) => (
                          <div
                          onClick={()  => handleRoleChange(role.value)}
                          key={role.title}
                          className='px-5 cursor-pointer  transition-colors duration-300 hover:text-blue-600'>
                            {role.value}
                          </div>
                        ))}
                      </div>
                    )}
                </div>
                <div className='w-full h-auto flex justify-center'>
                  <Button 
                  onClick={handleSubmit}
                  title='Sign Up' 
                  width={620}
                  loadingTitle='Registering...'
                  isLoading={isLoading}
                   />
                </div>
            </div>
            </div>
          </main>
  )
}

export default Signup