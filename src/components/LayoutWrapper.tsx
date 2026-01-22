'use client'
import { usePathname } from 'next/navigation';
import React from 'react'
import Navbar from './Navbar';

const LayoutWrapper = ({children}: {children: React.ReactNode}) => {
  const pathname = usePathname();
  const isAuthPage = pathname === '/auth';
  return (
    <>
      {!isAuthPage && <Navbar />}
      {children}
    </>
  )
}

export default LayoutWrapper