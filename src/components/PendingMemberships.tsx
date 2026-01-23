'use client'
import { IPendingMembership } from '@/interfaces/interface'
import { pendingMemberships } from '@/services/buildigns/pendingMemberships';
import React, { useEffect, useState } from 'react'
import Button from './ui/button/Button';
import { verifyMemberships } from '@/services/buildigns/verifyMemberships';
type Props = {
    buildingId: string
}


const PendingMemberships:React.FC<Props> = ({buildingId}) => {
    const [data, setData] = useState<IPendingMembership[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    useEffect(() => {
        const fetchPendings = async() => {
            try {
                setIsLoading(true);
                const res = await pendingMemberships(buildingId);
                setData(res.memberships || [])
            } catch (error) {
                console.log(error)
            } finally {
                setIsLoading(false);
            }
        }
        if(buildingId) fetchPendings();
        
    }, []);

    const handleVerify = async (membershipId: string) => {
        try {
            await verifyMemberships(buildingId, membershipId);
            setData((prev)=> prev.filter((d) => d.id !== membershipId));
            alert('user verified successfully');
        } catch (error: any) {
            alert(error?.message)
        }
    }


  return (
    <>
    <div className='flex flex-col gap-30'>
        <h1 className='text-4xl text-(--dark-gray-text)'>Pending Membershps</h1>
        <div>
            <div className=' w-full h-18 border border-gray-300 flex justify-between items-center px-4 rounded-t-3xl text-2xl text-(--dark-gray-text) bg-gray-200'>
                <div>user id</div>
                <div>verify button</div>
            </div>
            {data.map((pending) => (
                <div 
                className='w-full h-20 border border-gray-300 flex justify-between items-center px-4 text-2xl text-(--dark-gray-text)'
                key={pending.id}>
                    <div>{pending.userId}</div>
                    <Button
                    title='Verify'
                    onClick={() => handleVerify(pending?.id)} />
                </div>
            ))}
        </div>
    </div>
    </>
  )
}

export default PendingMemberships