'use client'
import { INotificationsResp } from '@/interfaces/interface'
import { getNotifications } from '@/services/notifications/getNotifications';
import React, { useEffect, useState } from 'react'

const NotificationsPage = () => {
    const [data, setData] = useState<INotificationsResp | null>(null);
    const [error, setError] = useState('');
    useEffect(() => {
        const getAllNotifications = async() => {
            try {
                const result = await getNotifications();
                setData(data);
            } catch (error:any) {
                setError(error?.message)
            }
        };
        getAllNotifications()
    }, [])
  return (
    <div className="p-6 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Notifications</h1>

            {error && <p className="text-red-500 mb-4">{error}</p>}

            <div className="flex flex-col gap-3">
                {data?.notifications.map((notif) => (
                    <div 
                        key={notif.id} 
                        className={`p-4 rounded-lg border flex justify-between items-center ${
                            notif.readAt ? 'bg-white' : 'bg-blue-50 border-blue-200'
                        }`}
                    >
                        <div>
                            <h3 className={`font-semibold ${notif.readAt ? 'text-gray-700' : 'text-blue-900'}`}>
                                {notif.title}
                            </h3>
                            <p className="text-gray-600 text-sm">{notif.body}</p>
                            <span className="text-[10px] text-gray-400">
                                {new Date(notif.createdAt).toLocaleDateString()}
                            </span>
                        </div>

                        {!notif.readAt && (
                            <div className="h-2 w-2 bg-blue-500 rounded-full" />
                        )}
                    </div>
                ))}

                {data?.notifications.length === 0 && (
                    <p className="text-gray-500 italic text-center">No notifications yet.</p>
                )}
            </div>
        </div>
  )
}

export default NotificationsPage