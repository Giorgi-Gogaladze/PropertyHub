'use client'
import { ITicketResp } from '@/interfaces/interface'
import { assignTicket } from '@/services/tickets/assignTicket'
import { getTicket } from '@/services/tickets/getTicket'
import { updateTicketStatus } from '@/services/tickets/updateTicketStatus'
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
const [isUpdatingStatus, setIsUpdatingStatus] = useState<boolean>(false);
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

  const handleStatusChange = async (newStatus: string) => {
    setIsUpdatingStatus(true);
    try {
        const updatedTicket = await updateTicketStatus(ticketId, buildingId, newStatus);
        setTicketData(updatedTicket);
        alert(`Status updated to ${newStatus}`);
    } catch (error: any) {
        setErrors(error.message);
    } finally {
        setIsUpdatingStatus(false);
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
        
        <div className='flex flex-wrap gap-3 mt-4'>
          <div className='flex flex-col'>
            <span className='text-xs text-gray-400 uppercase font-bold'>Status</span>
            <span className='px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm font-semibold uppercase w-fit'>
              {ticketData?.status}
            </span>
          </div>
          <div className='flex flex-col'>
            <span className='text-xs text-gray-400 uppercase font-bold'>Assignee</span>
            <span className='px-2 py-1 bg-gray-100 text-gray-800 rounded text-sm w-fit'>
              {ticketData?.assignedToUserId || 'Unassigned'}
            </span>
          </div>
        </div>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        
        <div className='bg-gray-50 p-4 rounded-lg border'>
          <h3 className='font-semibold mb-3 text-sm'>Assign to Staff</h3>
          <div className='flex flex-col gap-2'>
            <input
              type='text'
              placeholder='Enter user ID...'
              className='p-2 border rounded text-black text-sm'
              value={assigneeId}
              onChange={(e) => setAssigneeId(e.target.value)}
            />
            <button
              onClick={handleAssignSubmit}
              disabled={isAssigning}
              className='bg-black text-white px-4 py-2 rounded hover:bg-gray-800 disabled:bg-gray-400 text-sm transition-colors'
            >
              {isAssigning ? 'Assigning...' : 'Update Assignee'}
            </button>
          </div>
        </div>

        <div className='bg-gray-50 p-4 rounded-lg border'>
          <h3 className='font-semibold mb-3 text-sm'>Update Status</h3>
          <div className='flex flex-col gap-2'>
            <select
              value={ticketData?.status || 'open'}
              disabled={isUpdatingStatus}
              onChange={(e) => handleStatusChange(e.target.value)}
              className='p-2 border rounded text-black text-sm bg-white cursor-pointer'
            >
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
            <p className='text-[10px] text-gray-500 italic'>Updates immediately on selection</p>
          </div>
        </div>

      </div>
    </div>
  )
}

export default page