'use client'
import CreateUnit from '@/components/CreateUnit';
import { IBuilding, IBuildingUnit } from '@/interfaces/interface'
import useRoles from '@/lib/useRoles';
import { getBuilding } from '@/services/buildigns/getBuilding';
import { getBuildingUnits } from '@/services/buildigns/getBuildingUnits';
import Image from 'next/image';
import Link from 'next/link';
import React, { use, useEffect, useState } from 'react'
import { GoMoveToEnd } from 'react-icons/go';
import { MdApartment } from 'react-icons/md';

const page = ({params}: {params: Promise<{id: string}>}) => {
    const [building, setBuilding] = useState<IBuilding>();
    const [units, setUnist] = useState<IBuildingUnit[] | []>([])
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const {id} = use(params);
    const {hasrole} = useRoles()
    const allowed = hasrole('building_admin','super_admin', 'manager')

    useEffect(() => {
        getBuilding(id).then((data) => setBuilding(data));
        getBuildingUnits(id).then((data) => setUnist(data));
        setIsLoading(false)
    }, [id]);

    if (isLoading) return <p>Loading building...</p>;
  if (!building) return <p>Building not found</p>;

  return (
    <section className="page">
    <div className='flex flex-col'>
        <div className='flex justify-between h-50 items-center'>
          <h1 className='text-6xl leading-2 tracking-wide font-bold text-(--dark-gray-text)'>Building Detail</h1>
          <Link href={`/dashboard/buildings/${building.id}/memberships`} >
            <span className='flex items-center gap-2 cursor-pointer'>
                <h1 className='text-4xl leading-2 tracking-wide font-bold text-(--dark-gray-text)'>Go To Memberships</h1>
                <GoMoveToEnd className='text-4xl font-bold' />
            </span>
          </Link>
        </div>
        <div 
        className='lg:col-span-1 mt-5 row-span-1 col-span-2 border-4 border-white w-full overflow-hidden rounded-3xl relative cursor-pointer transition transform duration-300 hover:scale-102 '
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
        <div className='flex justify-start h-50 items-center'>
          <h1 className='text-3xl leading-2 tracking-wide font-bold text-(--dark-gray-text)'>Building Units</h1>
        </div>
        <div className='grid grid-cols-5 gap-4'>
            <main className='col-span-3 mb-40'>
                <div className='h-20 flex items-center justify-between px-3 bg-gray-200 border border-gray-300 text-2xl font-semibold'>
                    <div>unit</div>
                    <div>Unit Number</div>
                    <div>Floor</div>
                </div>
                <div>
                    {units ? (
                    <div>{units.map((unit) => (
                        <div key={unit.id} className='w-full h-20 flex items-center justify-between px-3 border font-bold border-gray-300 text-2xl text-(--dark-gray-text)'>
                            <div><MdApartment /></div>
                            <div>{unit.floor}</div>
                            <div>{unit.unitNumber}</div>
                        </div>
                    ))}</div>
                    ) : (
                    <div>no units for that building</div>
                )}
                </div>
            </main>
            {building?.id && 
            <CreateUnit 
            buildingId={building.id}
            onUnitCreate ={(newUnit) => setUnist((prevUnit) => [...prevUnit, newUnit])}
            />
            }
        </div>
    </div>
    </section>
  )
}

export default page
