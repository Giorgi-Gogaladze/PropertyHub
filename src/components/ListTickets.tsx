'use client'
import React, { SetStateAction, useState } from 'react'
import { TfiArrowCircleDown } from 'react-icons/tfi'
import Button from './ui/button/Button'
import Link from 'next/link'
const arr: any = []
type Params = {
    buildingId: string;
    setIsTicketModalOpen: React.Dispatch<SetStateAction<boolean>>;
}

const ListTickets: React.FC<Params> = ({buildingId, setIsTicketModalOpen}) => {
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
                       {arr.length ? 
                       (<>
                       {arr.map((post: any) => (
                        <Link 
                        key={post?.id}
                        href={`/dashboard/buildings/${buildingId}/post/${post.id}`}>
                            <div
                            className='flex flex-col items-start justify-center'>
                                <h1>Title: {post.title}</h1>
                                <p>Content: {post.content}</p>
                            </div>
                        </Link>
                       ) )}
                       </>)
                        : 
                        (<div className='w-full  h-18 text-3xl flex items-center justify-center'>
                            <h1>No Posts For That Building</h1>
                        </div>)}
                    </div>
                )}
            </div>
        </main>
  )
}

export default ListTickets