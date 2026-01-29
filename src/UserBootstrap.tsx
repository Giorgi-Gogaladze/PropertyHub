'use client'
import React, { useEffect } from 'react'
import { useUserStore } from './stores/userStore'
import { userProfile } from './services/auth/userProfile';
import { usePathname } from 'next/navigation';

const UserBootstrap = ({children}: {children: React.ReactNode}) => {
    const pathname = usePathname()
    const {setUser} = useUserStore();

    useEffect(() => {
        if(pathname === '/auth') return;
        let cancelled = false;
        userProfile().then((user) => {
            if(!cancelled){
                setUser(user)
            }
        })

        return () => { cancelled = true}
    },[setUser, pathname])


  return (<>{children}</>)
}

export default UserBootstrap