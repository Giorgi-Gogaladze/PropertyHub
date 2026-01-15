'use client'
import React, { useEffect } from 'react'
import { useUserStore } from './stores/userStore'
import { userProfile } from './services/auth/userProfile';

const UserBootstrap = ({children}: {children: React.ReactNode}) => {
    const {setUser} = useUserStore();
    useEffect(() => {
        let cancelled = false;
        userProfile().then((user) => {
            if(!cancelled){
                setUser(user)
            }
        })

        return () => { cancelled = true}
    },[setUser])


  return (<>{children}</>)
}

export default UserBootstrap