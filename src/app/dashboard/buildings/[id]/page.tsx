'use client'
import { IBuilding, IBuildingUnit } from '@/interfaces/interface'
import useRoles from '@/lib/useRoles';
import { getBuilding } from '@/services/buildigns/getBuilding';
import { getBuildingUnits } from '@/services/buildigns/getBuildingUnits';
import Image from 'next/image';
import React, { use, useEffect, useState } from 'react'

const page = ({params}: {params: Promise<{id: string}>}) => {
    const [building, setBuilding] = useState<IBuilding>();
    const [units, setUnist] = useState<IBuildingUnit[] | []>([])
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const {id} = use(params);
    const {hasrole} = useRoles()
    const allowed = hasrole('super_admin')

    useEffect(() => {
        getBuilding(id).then((data) => setBuilding(data));
        getBuildingUnits(id).then((data) => setUnist(data));
        setIsLoading(false)
    }, [id]);

    if (isLoading) return <p>Loading building...</p>;
  if (!building) return <p>Building not found</p>;

  return (
    <section className="page">
    <div className='flex flex-col gap-10'>
        <div className='flex justify-start h-50 items-center'>
          <h1 className='text-6xl leading-2 tracking-wide font-bold text-(--dark-gray-text)'>Building Detail</h1>
        </div>
        <div 
        className='lg:col-span-1 row-span-1 col-span-2 border-4 border-white w-full overflow-hidden rounded-3xl relative cursor-pointer transition transform duration-300 hover:scale-102 '
        key={building?.id}>
            <Image
            src='/images/apartment.jpeg'
            alt='building'
            width={2000}
            height={2000}
            className='object-cover' />
                <div className='absolute top-10 left-20 z-20 text-black flex flex-col gap-4'>
                    <h1 className='text-6xl tracking-wider font-bold'>{building?.name}</h1>
                    <div className='w-auto h-auto p-4 bg-(--blur-white) rounded-2xl'>
                        <p className='text-2xl text-black'>{building?.address}</p>
                    </div>
                </div>
        </div>
    </div>
    {allowed && (
        <div>
            has role
        </div>
    )}
    </section>
  )
}

export default page