'use client'
import CreateBuildingModal from '@/components/CreateBuildingModal';
import NotificationsPage from '@/components/NotificationsPage';
import Button from '@/components/ui/button/Button'
import { IBuilding } from '@/interfaces/interface';
import rolesFilter from '@/lib/useRoles';
import { getBuildings } from '@/services/buildigns/getBuildings';
import Image from 'next/image'
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useEffect, useState } from 'react'



const Dashboard = () => {
  const [buildings, setBuildings] = useState<IBuilding[]>([]);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState(true);
  const {hasrole} = rolesFilter();
  const pathname = usePathname();

  useEffect(() => {
  let cancelled = false;

  getBuildings().then((data) => {
    if (!cancelled && data) {
      setBuildings(data);
    }
    setLoading(false);
  });

  return () => {
    cancelled = true;
  };
}, []);

  const allowed = hasrole('super_admin', 'manager');

  if (!allowed) {
    return <div>now allowed</div>;
  }

  if (loading) {
    return (
      <section className="page flex items-center justify-center">
        <p>Loading buildings...</p>
      </section>
    );
  }

  if(allowed){
  return (
    <>
      <section className='page pr-0 pl-0'>
      <div className='flex flex-col gap-10'>
        <div className='flex justify-between h-50 items-center'>
          <h1 className='text-6xl leading-2 tracking-wide font-bold text-(--dark-gray-text)'>Buildings List</h1>
          <Button
          title='Create Building'
          width={300}
          onClick={() => setIsModalOpen(true)}
           />
        </div>

        <div className='w-full h-18 bg-white shadow-2xl rounded-2xl border border-gray-200 flex items-center justify-around'>
          <Link 
          onClick={() => setIsNotificationsOpen(false)}
          href='/dashboard'><div className={`nav ${pathname.startsWith('/dashboard')&& !isNotificationsOpen ? 'active' : ''}`}>Buildings Overview</div></Link>
          <div
          onClick={() => setIsNotificationsOpen(true)}
          className={`nav ${isNotificationsOpen ? 'active' : ''}`}>Notifications</div>
          <Link href='/dashboard/residents'><div className={`nav ${pathname.startsWith('/dashboard/residents') ? 'active' : ''}`}>Residents</div></Link>
          <Link href='/dashboard/tickets'><div className={`nav ${pathname.startsWith('/dashboard/tickets') ? 'active' : ''}`}>Tickets</div></Link>
          <Link href='/dashboard/comunity-fed'><div className={`nav ${pathname.startsWith('/dashboard/comunity-fed') ? 'active' : ''}`}>Comunity Fed</div></Link>
        </div>

        {isNotificationsOpen ? (
          <NotificationsPage />
        ): (
        <div className='w-full grid grid-cols-2 grid-rows-2 gap-8'>
          {buildings.map((building) => (
            <Link 
            key={building.id}
            href={`/dashboard/buildings/${building?.id}`}>
            <div 
            className='lg:col-span-1 row-span-1 col-span-2 border-4 border-white w-full overflow-hidden rounded-3xl relative cursor-pointer transition transform duration-300 hover:scale-102 '
            key={building?.id}>
              <Image
              src='/images/sunset-apartment1.jpg'
              alt='building'
              width={2000}
              height={2000}
              className='object-cover' />
              <div className='absolute top-10 left-20 z-20 text-white flex flex-col gap-4'>
                <h1 className='text-6xl tracking-wider font-bold'>{building?.name}</h1>
                <div className='w-auto h-auto p-4 bg-(--blur-white) rounded-2xl'>
                  <p className='text-2xl text-black'>{building?.address}</p>
                </div>
              </div>
            </div>
            </Link>
          ))}
        </div>
        )}
      </div>
    </section> 
    {isModalOpen && (
    <CreateBuildingModal
    onClose={() => setIsModalOpen(false)} />
    )}
  </>
)}
}


export default Dashboard
