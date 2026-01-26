'use client'
import React, { SetStateAction, useState } from 'react'
import { TfiArrowCircleDown } from 'react-icons/tfi'
import Button from './ui/button/Button'
import Link from 'next/link'
import { ITicketResp } from '@/interfaces/interface'
const arr: any = []
type Params = {
    buildingId: string;
    setIsTicketModalOpen: React.Dispatch<SetStateAction<boolean>>;
    tickets: ITicketResp[];
}

const ListTickets: React.FC<Params> = ({buildingId, setIsTicketModalOpen, tickets}) => {
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  return (
    <main className='w-full h-auto'>
            <div className=' my-10 flex flex-col gap-8'>
                <div 
                className='flex justify-between '>
                    <div 
                    
                    className='flex gap-2 cursor-pointer'>
                        <h1 className=' text-(--dark-gray-text) text-4xl'>Building Tickets</h1>
                        <span>
                            <TfiArrowCircleDown 
                            onClick={() => setIsModalOpen(prev => !prev)}
                            className={`text-4xl text-green-500 font-bold cursor-pointer ${isModalOpen ? 'transition-transform ease-in-out duration-500 rotate-180' : ' duration-500 rotate-0'}`} />
                        </span>
                    </div>
                    <Button
                    title='Create Ticket'
                    loadingTitle='Creating Ticket...'
                    onClick={() => setIsTicketModalOpen((prev) => !prev)} 
                    />
                </div>
                {isModalOpen && (
                    <div className='w-full h-auto border border-gray-200 rounded-xl p-3'>
                       {tickets.length ? 
                       (<>
                       {tickets.map((tics: any) => (
                        <Link 
                        key={tics?.id}
                        href={`/dashboard/buildings/${buildingId}/ticket/${tics.id}`}>
                            <div
                            className='flex flex-col gap-2 items-start justify-center'>
                                <h1>Title: {tics.title}</h1>
                                <p>Description: {tics.description}</p>
                                <p>Status: {tics.status}</p>
                            </div>
                        </Link>
                       ) )}
                       </>)
                        : 
                        (<div className='w-full  h-18 text-3xl flex items-center justify-center'>
                            <h1>No Tickets For That Building</h1>
                        </div>)}
                    </div>
                )}
            </div>
        </main>
  )
}

export default ListTickets