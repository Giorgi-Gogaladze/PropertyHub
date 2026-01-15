'use client'
import Image from 'next/image'
import React, {  useEffect, useState } from 'react'
import logo from '../../public/images/Icon.png'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import userImage from '../../public/images/user_image.jpg'
import { MdLogout } from 'react-icons/md'
import { handleLogout } from '@/services/auth/logout'
import {  useUserStore } from '@/stores/userStore'
import { userProfile } from '@/services/auth/userProfile'

const Navbar = () => {
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const pathname = usePathname();
    const {user, setUser} = useUserStore();

    useEffect(() => {
        const loadUser = async () => {
            const  user = await userProfile();
            setUser(user);
        };
        loadUser()
    }, [setUser])

  return (
    <nav className='w-full h-22 bg-white shadow-xl  px-16 py-3 z-20'>
        <div className='w-full h-full grid grid-cols-6 text-black'>
            <Link href='/dashboard'>
                <div className='h-full col-span-1 flex items-center mr-4 justify-start'>
                    <Image
                    src={logo}
                                alt='icon'
                                width={1000}
                                height={1000}
                                className='w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-16 lg:h-16'
                    />
                    <div className='text-(--blue-heading) text-sm sm:text-base md:text-xl lg:text-2xl xl:text-3xl font-semibold'>PropertyHub</div>
                </div>
            </Link>
            <div className='p-3 col-span-4  overflow-hidden flex items-center justify-start gap-4 sm:gap-6 md:gap-10 lg:gap-16 mx-12 px-12 border-l-4 border-gray-200 border-r-4 text-(--gray-text))'>
                <h1 className={`nav_heading ${pathname.startsWith('/dashboard') ? 'active' : ''}`}>
                    <Link href='/dashboard'>Dashboard</Link>
                </h1>
                <h1 className={`nav_heading ${pathname.startsWith('/nav1') ? 'active' : ''}`}>nav1</h1>
                <h1 className={`nav_heading ${pathname.startsWith('/nav2') ? 'active' : ''}`}>nav2</h1>
                <h1 className={`nav_heading ${pathname.startsWith('/nav3') ? 'active' : ''}`}>nav3</h1>
            </div>
            <div className='col-span-1 flex justify-end gap-16 items-center'>
                <div>1</div>
                <div>2</div>
                <div className='flex justify-between gap-2.5 items-center cursor-pointer relative'>
                    <div 
                    onMouseEnter={() => setIsModalOpen(true)}
                    className='w-10 h-10 rounded-full overflow-hidden '>
                        <Image
                        src={userImage}
                                    alt='useriamge'
                                    width={1000}
                                    height={1000}
                                    className='object-center' />
                    </div>
                    <div className=' relative'>
                        {isModalOpen && (
                            <div 
                            onMouseLeave={() => setIsModalOpen(false)}
                            className='absolute -bottom-51 right-0 w-90 h-40 bg-white border shadow-2xl border-gray-200 rounded-2xl flex flex-col'>
                                <div className='border-b border-gray-200 p-3'>
                                    <div className='flex gap-3'>
                                    <div className='w-18 h-18 rounded-full overflow-hidden flex text-black'>
                                        <Image
                                        src={userImage}
                                        alt='useriamge'
                                        width={1000}
                                        height={1000}
                                        className='object-center' />
                                    </div>
                                    <div className='flex flex-col justify-around items-center py-1'>
                                        <h1 className='font-medium leading-1.5 text-[1.2rem] text-(--gray-text)'>{user ? user?.email : 'Loading...'}</h1>
                                        <p className='font-normal tracking-wider text-[1rem] text-(--gray-text)'>Role: {user ? user?.role : "Loading..."}</p>
                                    </div>
                                </div>
                                </div>
                                <div 
                                onClick={() => handleLogout()}
                                className='w-full h-full flex items-center gap-3 p-3 cursor-pointer'>
                                    <MdLogout className='text-[2rem]' />
                                    <p className='font-medium leading-1.5 text-[1.4rem] text-(--gray-text) hover:text-(--blue-button)'>Log out</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    </nav>
  )
}

export default Navbar