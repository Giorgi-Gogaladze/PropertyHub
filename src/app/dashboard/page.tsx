'use client'
import Button from '@/components/ui/button/Button'
import rolesFilter from '@/lib/useRoles';
import Image from 'next/image'
import React from 'react'



const Dashboard = () => {
  const {hasrole} = rolesFilter();

  const allowed = hasrole('super_admin', 'manager');

  if (!allowed) {
    return <div>now allowed</div>;
  }

  if(allowed){
  return (
      <section className='page pr-0 pl-0 '>
      <div className='flex flex-col gap-10'>
        <div className='flex justify-between h-50 items-center'>
          <h1 className='text-6xl leading-2 tracking-wide font-bold text-(--dark-gray-text)'>Buildings List</h1>
          <Button
          title='Create Building'
          width={300}
           />
        </div>

        <div className='w-full grid grid-cols-2 grid-rows-2 gap-8'>
          {buildings.map((building) => (
            <div 
            className='lg:col-span-1 row-span-1 col-span-2 border-4 border-white bg-red-300 w-full overflow-hidden rounded-3xl relative cursor-pointer transition transform duration-300 hover:scale-102 '
            key={building.id}>
              <Image
              src='/images/sunset-apartment1.jpg'
              alt='building'
              width={2000}
              height={2000}
              className='object-cover' />
              <div className='absolute top-10 left-20 z-20 text-white flex flex-col gap-4'>
                <h1 className='text-6xl tracking-wider font-bold'>{building.name}</h1>
                <div className='w-auto h-auto p-4 bg-(--blur-white) rounded-2xl'>
                  <p className='text-2xl text-black'>{building.address}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section> 
  )
}
}

export default Dashboard


const buildings = [
  {
    id: "a1b2c3d4-1111-2222-3333-444455556666",
    name: "Central Plaza",
    address: "123 Main Street, New York, NY",
    createdAt: "2026-01-10T09:15:30.000Z",
  },
  {
    id: "b2c3d4e5-2222-3333-4444-555566667777",
    name: "Sunrise Tower",
    address: "45 Sunset Blvd, Los Angeles, CA",
    createdAt: "2026-01-11T12:40:10.000Z",
  },
  {
    id: "c3d4e5f6-3333-4444-5555-666677778888",
    name: "Riverfront Offices",
    address: "78 River Road, Chicago, IL",
    createdAt: "2026-01-12T16:05:55.000Z",
  },
  {
    id: "d4e5f6g7-4444-5555-6666-777788889999",
    name: "Tech Park",
    address: "900 Innovation Drive, Austin, TX",
    createdAt: "2026-01-14T18:54:22.074Z",
  },
];