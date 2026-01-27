'use client'
import CreatePostModal from '@/components/CreatePostModal';
import CreateTicketModal from '@/components/CreateTicketModal';
import CreateUnit from '@/components/CreateUnit';
import CreateVisitorPass from '@/components/CreateVisitorPass';
import ListPosts from '@/components/ListPosts';
import ListTickets from '@/components/ListTickets';
import { IBuilding, IBuildingUnit, IPendingMembership, ITicketData, ITicketResp } from '@/interfaces/interface'
import useRoles from '@/lib/useRoles';
import { getBuilding } from '@/services/buildigns/getBuilding';
import { getBuildingUnits } from '@/services/buildigns/getBuildingUnits';
import { getMyMembership } from '@/services/buildigns/getMyMembership';
import { getTickets } from '@/services/tickets/getTickets';
import Image from 'next/image';
import Link from 'next/link';
import React, { use, useEffect, useState } from 'react'
import { MdApartment } from 'react-icons/md';

const page = ({params}: {params: Promise<{id: string}>}) => {
    const [building, setBuilding] = useState<IBuilding>();
    const [units, setUnist] = useState<IBuildingUnit[] | []>([]);
    const [status, setStatus] = useState<IPendingMembership>();
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [isPostModalOpen, setIsPostModalOpen] = useState<boolean>(false); 
    const [isTicketModalOpen, setIsTicketModalOpen] = useState<boolean>(false);
    const [tickets, setTickets] = useState<ITicketResp[]>([]);
    const {id} = use(params);
    const {hasrole} = useRoles()
    const allowed = hasrole('building_admin','super_admin', 'manager');
     

    useEffect(() => {
       const loadPageData = async () => {
        try {
            setIsLoading(true);
            const [buildingData, unitsData, membershipData, ticketsData] = await Promise.all([
                getBuilding(id),
                getBuildingUnits(id),
                getMyMembership(id).catch(() => ({ status: 'none' })),
                getTickets(id) 
            ]);

            setBuilding(buildingData);
            setUnist(unitsData);
            setStatus(membershipData);
            setTickets(ticketsData);
        } catch (error) {
            console.error("Error loading building page:", error);
        } finally {
            setIsLoading(false);
        }
    };

    if (id) loadPageData();

    }, [id]);

    if (isLoading) return <p>Loading building...</p>;
  if (!building) return <p>Building not found</p>;

  return (
    <section className="page">
    <div className='flex flex-col'>
        <div className='flex justify-between h-50 items-center'>
          <h1 className='text-6xl leading-2 tracking-wide font-bold text-(--dark-gray-text)'>Building Detail</h1>
          <div className='flex w-100 h-full justify-center items-center gap-3.5 text-2xl'>
            <span>My membership Status:</span>
            <span className={`  px-5 py-2 rounded-sm border
                 ${status?.status === 'verified' ? 'text-green-700 bg-green-300 border-green-700' : `${status?.status} === 'rejected` ? 'text-red-700 bg-red-300 border-red-700' : ``}`}>{status?.status || 'None'}</span>
          </div>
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
        <ListPosts 
        setIsPostModalOpen={setIsPostModalOpen}
        buildingId={id} />
        <ListTickets
        buildingId={id}
        setIsTicketModalOpen={setIsTicketModalOpen}
        tickets={tickets}
         />
        <CreateVisitorPass buildingId={id} />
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
                        <Link
                        href={`/dashboard/buildings/${building.id}/memberships?unitId=${unit.id}`}
                        key={unit.id}>
                        <div  className='w-full h-20 flex items-center justify-between px-3 border font-bold border-gray-300 text-2xl text-(--dark-gray-text) cursor-pointer transition-colors duration-300 ease-in-out hover:bg-gray-200'>
                            <div><MdApartment /></div>
                            <div>{unit.floor}</div>
                            <div>{unit.unitNumber}</div>
                        </div>
                        </Link>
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
    {isPostModalOpen && (
        <CreatePostModal 
        setIsPostModalOpen={setIsPostModalOpen}
        buildingId={id} />
    )};
    {isTicketModalOpen && (
        <CreateTicketModal 
        setIsTicketModalOpen={setIsTicketModalOpen}
        buildingId={id}
        setTickets={setTickets} />
    )};
    </section>
  )
}

export default page
