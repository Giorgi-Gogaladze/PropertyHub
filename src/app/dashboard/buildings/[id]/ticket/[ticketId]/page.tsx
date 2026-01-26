'use client'
import { ITicketResp } from '@/interfaces/interface'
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
}, [ticketId, buildingId])

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">{ticketData?.title}</h1>
      <p className="mt-2 text-gray-600">{ticketData?.description}</p>
      <span className="badge mt-4">{ticketData?.status}</span>
    </div>
  )
}

export default page