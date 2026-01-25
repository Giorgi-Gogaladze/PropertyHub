'use client'
import Image from 'next/image'
import React, { SetStateAction, useState } from 'react'
import Input from './ui/input/Input'
import Button from './ui/button/Button'
import { ITicketData, ITicketResp } from '@/interfaces/interface'
import { RiArrowDownSLine } from 'react-icons/ri'
import { Categories, categoryValues, Priority, priorityValues } from '@/enums/role.enum'
import { createTicket } from '@/services/tickets/createTicket'
type Params = {
    setIsTicketModalOpen: React.Dispatch<SetStateAction<boolean>>;
    buildingId: string;
    setTickets: React.Dispatch<SetStateAction<ITicketResp[]>>
}

const CreateTicketModal: React.FC<Params> = ({setIsTicketModalOpen, buildingId, setTickets}) => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isCategoryModalOpen, setisCategoryModalOpen] = useState<boolean>(false);
    const [isPriorityModalOpen, setisPriorityModalOpen] = useState<boolean>(false);
    const [ticketData, setTicketData] = useState<ITicketData>({
        title: '',
        description: '',
        category: Categories.other,
        priority: Priority.low,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target;
        setTicketData({ ...ticketData, [name]: value})
    }

    const handleCategoryChange = (category: Categories) => {
        setTicketData(prev => ({
            ...prev,
            category
        }))
        setisCategoryModalOpen(false)
    }

    const handlePriorityChange = (priority: Priority) => {
        setTicketData(prev => ({
            ...prev,
            priority,
        }))
        setisPriorityModalOpen(false)
    }

    const handleSubmit = async () => {
        if (!ticketData.title || !ticketData.description) {
        alert("Please fill in all fields");
        return;
        }
        try {
            setIsLoading(true);
            const res = await createTicket(buildingId, ticketData);
            setTickets((prev) => [res, ...prev])
            alert('ticket created successfully');
            setIsTicketModalOpen(false);
          } catch (error: any) {
            console.log(error)
          } finally {
            setIsLoading(false);
          }
    }

  return (
    <div 
    onClick={() => setIsTicketModalOpen(prev => !prev)}
    className='fixed inset-0 bg-black/40 backdrop-blur-2xl z-30 flex items-center justify-center'>
                <div
                onClick={(e) => e.stopPropagation()}
                 className='w-175 h-220 bg-white rounded-2xl relative overflow-hidden shadow-2xl'>
                    <Image
                    src='/images/dottedbg.jpg'
                    alt='image'
                    fill
                    className='object-cover' />
                    <div className='absolute inset-0 flex flex-col justify-around items-center p-10 z-50 text-white'>
                        <h1 className='text-white text-4xl'>Create Ticket For Building</h1>
                        <Input
                        name='title'
                        onChange={handleChange}
                        value={ticketData.title}
                        blackText={true}
                        placeholder='Post Title . . .' 
                        />

                        <Input
                        name='description'
                        onChange={handleChange}
                        value={ticketData.description}
                        blackText={true}
                        placeholder='Post Description . . .' 
                        />
                        
                        <div className="w-full min-w-75 mb-4">
                            <h1 className='small-title text-white mb-2 text-left'>Category</h1>
                            <div 
                                className={`h-14 w-full bg-white rounded-t-lg flex justify-between items-center px-5 cursor-pointer border-b border-gray-100 ${!isCategoryModalOpen ? 'rounded-b-lg' : ''}`}
                            >
                                <div className='text-xl text-black capitalize'>{ticketData.category}</div>
                                <RiArrowDownSLine
                                onClick={() => setisCategoryModalOpen(prev => !prev)}
                                className={`text-4xl text-black transition-transform duration-300 ${isCategoryModalOpen ? 'rotate-180' : 'rotate-0'}`}
                                />
                            </div>
                            {isCategoryModalOpen && (
                                <div className='w-full bg-white text-xl rounded-b-lg flex flex-col overflow-hidden shadow-xl'>
                                    {categoryValues.map((category) => (
                                        <div
                                            key={category.title}
                                            onClick={() => handleCategoryChange(category.value)}
                                            className='px-5 py-2 cursor-pointer transition-colors duration-300 text-black hover:bg-gray-100 hover:text-blue-600 capitalize'>
                                            {category.value}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="w-full min-w-75 mb-4">
                            <h1 className='small-title text-white mb-2 text-left'>Priority</h1>
                            <div 
                                className={`h-14 w-full bg-white rounded-t-lg flex justify-between items-center px-5 cursor-pointer border-b border-gray-100 ${!isPriorityModalOpen ? 'rounded-b-lg' : ''}`}
                            >
                                <div className='text-xl text-black capitalize'>{ticketData.priority}</div>
                                <RiArrowDownSLine
                                onClick={() => setisPriorityModalOpen(prev => !prev)}
                                className={`text-4xl text-black transition-transform duration-300 ${isPriorityModalOpen ? 'rotate-180' : 'rotate-0'}`}
                                />
                            </div>
                            {isPriorityModalOpen && (
                                <div className='w-full bg-white text-xl rounded-b-lg flex flex-col overflow-hidden shadow-xl'>
                                    {priorityValues.map((priority) => (
                                        <div
                                            key={priority.title}
                                            onClick={() => handlePriorityChange(priority?.value)}
                                            className='px-5 py-2 cursor-pointer transition-colors duration-300 text-black hover:bg-gray-100 hover:text-blue-600 capitalize'>
                                            {priority.value}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                        
                        <Button
                        isLoading={isLoading}
                        width={300}
                        title='Create Post'
                        onClick={handleSubmit}
                        loadingTitle='Creating Post...' />
                    </div>
                </div>
            </div>
  )
}

export default CreateTicketModal