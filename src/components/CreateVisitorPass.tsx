'use client'
import React, { useState } from 'react'
import { createAccsss } from '@/services/access/createAccess'
import { IAccessData } from '@/interfaces/interface'
import Image from 'next/image'
import Button from './ui/button/Button'
import Input from './ui/input/Input'
import VisitorPassList from './VisitorPassList'

type Props = {
    buildingId: string;
    onSuccess?: () => void;
}

const CreateVisitorPass = ({ buildingId, onSuccess }: Props) => {
    const [formData, setFormData] = useState<IAccessData>({
        visitorName: '',
        validFrom: '',
        validTo: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const submissionData = {
                ...formData,
                validFrom: new Date(formData.validFrom).toISOString(),
                validTo: new Date(formData.validTo).toISOString(),
            };

            await createAccsss(buildingId, submissionData);
            alert("visitor pass created successfully!");
            
            setFormData({ visitorName: '', validFrom: '', validTo: '' });
            if (onSuccess) onSuccess();
        } catch (err: any) {
            setError(err.message);
            setTimeout(() => {
                setError('');
            }, 1500);
        } finally {
            setLoading(false);
        }
    };

    return (
    <main className='relative page border flex justify-between border-blue-800 py-5 bg-(--dark-gray-text) overflow-hidden rounded-2xl shadow-2xl p-8'>
        <div className='flex flex-col gap-12'>
            <Image
            src='/images/wide-bg.jpg'
            alt='bgimage'
            fill
            className='object-cover z-10' />
            <h1 className='text-white text-4xl z-30'>Create visitor Pass</h1>
            <div className="max-w-md bg-white p-6 rounded-xl border border-gray-200 shadow-sm z-30">
                <h2 className="text-xl font-bold mb-4 text-gray-800">New Visitor Pass</h2>
                
                {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg">
                        {error}
                    </div>
                )}
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div>
                        <Input
                        border={true}
                        type="text"
                        placeholder="Visitor Name..."
                        value={formData.visitorName}
                        onChange={(e) => setFormData({...formData, visitorName: e.target.value})}
                        />
                    </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Valid From</label>
                            <Input
                            border={true}
                            type="datetime-local"
                            value={formData.validFrom}
                            onChange={(e) => setFormData({...formData, validFrom: e.target.value})}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Valid To</label>
                            <Input
                            border={true}
                            type="datetime-local"
                            value={formData.validTo}
                            onChange={(e) => setFormData({...formData, validTo: e.target.value})}
                            />
                        </div>

                    <Button
                    type='submit'
                    isLoading={loading}
                    loadingTitle='Creating...'
                    title='Create Pass'
                    width={400}
                    />
                </form>
            </div>
        </div>
        <VisitorPassList  buildingId={buildingId}/>
    </main>
    )
}

export default CreateVisitorPass;