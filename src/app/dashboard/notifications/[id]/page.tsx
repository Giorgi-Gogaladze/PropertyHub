'use client'
import React, { useEffect, useState, use } from 'react'
import { INotification } from '@/interfaces/interface'
import Link from 'next/link'
import { getNotificationById } from '@/services/notifications/getNotification'
import { IoMdArrowRoundBack } from 'react-icons/io'
import { markAsRead } from '@/services/notifications/markAsRead'

type Props = {
    params: Promise<{ id: string }>
}

const NotificationDetailPage = ({ params }: Props) => {
    const { id } = use(params);
    const [notification, setNotification] = useState<INotification | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const loadAndRead = async () => {
            try {
                const data = await getNotificationById(id);
                setNotification(data);

                if (data && !data.readAt) {
                    await markAsRead(id);
                }
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadAndRead();
    }, []);

    if (loading) return <div className="p-6">Loading...</div>;
    if (error) return <div className="p-6 text-red-500">{error}</div>;

    return (
        <div className="p-6 max-w-2xl mx-auto">
            <Link href="/dashboard" className="text-xl text-blue-600 hover:underline mb-4 block">
                 <IoMdArrowRoundBack  className='text-xl'/>
                 <span>Back to all notifications</span>
            </Link>
            
            <div className="bg-white border rounded-xl p-8 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                        {notification?.type.replace('_', ' ')}
                    </span>
                    <span className="text-xs text-gray-400">
                        {notification && new Date(notification.createdAt).toLocaleString()}
                    </span>
                </div>

                <h1 className="text-3xl font-bold text-gray-900 mb-4">{notification?.title}</h1>
                <p className="text-lg text-gray-700 leading-relaxed mb-8">{notification?.body}</p>

                {notification?.data?.ticketId && (
                    <Link 
                        href={`/dashboard/buildings/${notification.data.buildingId}/ticket/${notification.data.ticketId}`}
                        className="inline-block bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors"
                    >
                        View Related Ticket
                    </Link>
                )}
            </div>
        </div>
    );
}

export default NotificationDetailPage;