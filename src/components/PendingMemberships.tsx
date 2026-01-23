'use client'
import { IPendingMembership } from '@/interfaces/interface'
import { pendingMemberships } from '@/services/buildigns/pendingMemberships';
import React, { useEffect, useState } from 'react'
import Button from './ui/button/Button';
import { verifyMemberships } from '@/services/buildigns/verifyMemberships';
import { requestBuildingAccess } from '@/services/buildigns/requestBuildingAccess';
type Props = {
    buildingId: string;
    unitIdFromQuery: string ;
}


const PendingMemberships:React.FC<Props> = ({buildingId, unitIdFromQuery}) => {
    const [data, setData] = useState<IPendingMembership[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<any>();

    useEffect(() => {
        const fetchPendings = async() => {
            try {
                const res = await pendingMemberships(buildingId);
                setData(res.memberships || [])
            } catch (error) {
                console.log(error)
            } finally {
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

    const handleJoinRequest = async ()=> {
        try {
            setIsLoading(true);
            const newMembership = await requestBuildingAccess(buildingId, unitIdFromQuery);
            setData((prev) => [newMembership, ...prev]);
            alert("request sent! an admin will verify you soon");
        } catch (error: any) {
            setError(error?.message);
            setTimeout(() => {
              setError(null)  
            }, 1500);
        } finally {
            setIsLoading(false)
        }
    }


  return (
    <>
            <div className='flex flex-col gap-30'>
                <div className='flex justify-between'>
            {error ? (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl relative mb-4 animate-in fade-in slide-in-from-top-2">
                    <strong className="font-bold">Wait! </strong>
                <span className="block sm:inline">{error}</span>
            </div>
            ): (
            <>
            <h1 className='text-4xl text-(--dark-gray-text)'>Pending Membershps</h1>
                <Button
                width={350}
                font={20}
                loadingTitle='Creating Membership...'
                title='Create Pending Membership'
                isLoading={isLoading}
                onClick={() => handleJoinRequest()}
             />
             </>)}
        </div>
        <div>
            <div className=' w-full h-18 border border-gray-300 flex justify-between items-center px-4 rounded-t-3xl text-2xl text-(--dark-gray-text) bg-gray-200'>
                <div>user id</div>
                <div>verify button</div>
            </div>
            {data.length === 0 && (<div className='w-full h-30 flex items-center justify-center'>
                <p className='text-4xl text-(--dark-gray-text)'>No memberships to verify</p>
            </div>)}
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