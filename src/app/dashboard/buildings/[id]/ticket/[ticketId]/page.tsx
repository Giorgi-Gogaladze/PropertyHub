'use client'
import { ITicketResp } from '@/interfaces/interface'
import { assignTicket } from '@/services/tickets/assignTicket'
import { getTicket } from '@/services/tickets/getTicket'
import React, { use, useEffect, useState } from 'react'
type Props = {
  params: Promise<{
    ticketId: string;
    buildingId: string;
  }>
}

const page  = ({params}: Props) => {
const [ticketData, setTicketData] = useState<ITicketResp | null>(null);
const [errors, setErrors] = useState('');
const [assigneeId, setAssigneeId] = useState('');
const [isAssigning, setIsAssigning] = useState<boolean>(false);
const { ticketId, buildingId} = use(params);

useEffect(() => {
  const fetchTicket = async () => {
    try {
      const data = await getTicket(ticketId, buildingId);
    setTicketData(data);
    } catch (error: any) {
      setErrors(error?.message)
    }
  };

  fetchTicket()
}, [ticketId, buildingId]);

const handleAssignSubmit = async () => {
    if (!assigneeId) return alert('please enter a user id');
    
    setIsAssigning(true);
    setErrors(''); 

    try {
      const updatedTicket = await assignTicket(ticketId, buildingId, assigneeId);
      setTicketData(updatedTicket); 
      setAssigneeId(''); 
      alert('ticket assigned successfully!');
    } catch (error: any) {
      setErrors(error?.message);
    } finally {
      setIsAssigning(false);
    }
  };

  return (
    <div className='p-6 max-w-2xl mx-auto'>
    {errors && (
        <div className='bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4'>
          {errors}
        </div>
      )}
    <div className='border-b pb-4 mb-6'>
        <h1 className='text-2xl font-bold'>{ticketData?.title || 'Loading...'}</h1>
        <p className='mt-2 text-gray-600'>{ticketData?.description}</p>
        <div className='flex gap-2 mt-4'>
          <span className='px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm font-semibold uppercase'>
            {ticketData?.status}
          </span>
          <span className='px-2 py-1 bg-gray-100 text-gray-800 rounded text-sm'>
            Assigned to: {ticketData?.assignedToUserId || 'Unassigned'}
          </span>
        </div>
      </div>

      <div className='bg-gray-50 p-4 rounded-lg border'>
        <h3 className='font-semibold mb-3'>Assign to Staff</h3>
        <div className='flex gap-2'>
          <input
            type='text'
            placeholder='enter eser id...'
            className='flex-1 p-2 border rounded text-black'
            value={assigneeId}
            onChange={(e) => setAssigneeId(e.target.value)}
          />
          <button
            onClick={handleAssignSubmit}
            disabled={isAssigning}
            className='bg-black text-white px-4 py-2 rounded hover:bg-gray-800 disabled:bg-gray-400 transition-colors'
          >
            {isAssigning ? 'Assigning...' : 'Assign User'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default page