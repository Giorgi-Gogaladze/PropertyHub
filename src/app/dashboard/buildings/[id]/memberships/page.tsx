'use client'
import PendingMemberships from '@/components/PendingMemberships'
import Button from '@/components/ui/button/Button'
import Input from '@/components/ui/input/Input'
import { membershipRoles, RoleInBuilding, Status, statusValues } from '@/enums/role.enum'
import { assignUserToUnit } from '@/services/buildigns/assignUserToUnit'
import Image from 'next/image'
import { useParams, useSearchParams } from 'next/navigation'
import React, { useState } from 'react'
import { RiArrowDownSLine } from 'react-icons/ri'

const page = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isRoleModalOpen, setIsRoleModalOpen] = useState<boolean>(false);
    const [isStatusModalOpen, setIsStatusModalOpen] = useState<boolean>(false);
    const [success, setSuccess] = useState<boolean>(false);

    const searchParams = useSearchParams();
    const params = useParams();

    const buildingId = params.id as string;
    const unitIdFromQuery = searchParams.get('unitId');

    const [formData, setFromData] = useState<{
            userId: string
            unitId: string | null
            status: Status
            roleInBuilding: RoleInBuilding
        }>({
            userId: '',
            unitId: unitIdFromQuery,
            status: Status.pending,
            roleInBuilding: RoleInBuilding.resident
        });

        const handleRoleChange = (roleInBuilding: RoleInBuilding) => {
              setFromData(prev => ({
                ...prev, 
                roleInBuilding,
              }));
              setIsRoleModalOpen(false)
        }

        const handleStatChange = (status: Status) => {
              setFromData(prev => ({
                ...prev, 
                status
              }));
              setIsStatusModalOpen(false)
        }

        const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
              const {name, value} = e.target;
              setFromData((prev) => ({...prev, [name]: value}))
            }

        const handleSubmit = async () => {
            if (!formData.unitId || !formData.userId) return;

            setIsLoading(true);

            const membership = await assignUserToUnit(buildingId, {
                unitId: formData.unitId,
                userId: formData.userId,
                status: formData.status,
                roleInBuilding: formData.roleInBuilding,
            });

            setIsLoading(false);

            setFromData({
                userId: '',
                unitId: '',
                status: Status.pending,
                roleInBuilding: RoleInBuilding.resident,
            });

            if (membership) {
                setSuccess(true);
                setTimeout(() => setSuccess(false), 1500);
            } else {
                alert('failed to assign user to unit');
            }
        };


  return (
    <div className='page'>
        <div className='flex flex-col gap-20'>
            <div className='flex justify-start h-35 items-center'>
                <h1 className='text-black font-bold text-4xl'>Memberships</h1>
            </div>
            <div className='grid grid-cols-5 gap-30'>

                <div className='col-span-2 h-200 relative rounded-3xl overflow-hidden pr-14'>
                    <Image
                    src='/images/building-img.jpeg'
                    alt='building'
                    fill
                    className='object-cover h-full -z-10'
                    />
                    {success ? (
                        <h1 className='absolute inset-0 w-full h-full z-20 text-green-600 text-4xl font-bold flex items-center justify-center'>User assaigned created successfully!</h1>
                    ) : (
                        <div className='flex flex-col items-start justify-around gap-10 p-12'>
                        <h1 className='text-white font-bold text-4xl'>Assign unit to user</h1>

                        <Input 
                        placeholder='User Id...'
                        name='userId'
                        value={formData.userId} 
                        onChange={handleChange}/>

                        <div className='flex flex-col w-full'>
                            <div
                                onClick={() => setIsRoleModalOpen(prev => !prev)}
                                className={`h-14 w-full bg-white rounded-t-lg flex justify-between items-center px-5 cursor-pointer
                                ${!isRoleModalOpen ? 'rounded-b-lg' : ''}`}>
                                <div className='text-xl'>{formData.roleInBuilding || 'Select Role'}</div>
                                <RiArrowDownSLine
                                className={`text-4xl transition-transform duration-300 ${
                                    isRoleModalOpen ? 'rotate-180' : 'rotate-0'
                                }`}
                                />
                            </div>
                            {isRoleModalOpen && (
                                <div className='w-full bg-white text-xl rounded-b-lg flex flex-col'>
                                {membershipRoles.map((role) => (
                                    <div
                                    onClick={() => handleRoleChange(role.value)}
                                    key={role.title}
                                    className='w-full px-5 py-3 cursor-pointer hover:bg-gray-100 transition-colors duration-300 hover:text-blue-600'>
                                    {role.value}
                                    </div>
                                ))}
                                </div>
                            )}
                        </div>

                        <div className='flex flex-col w-full'>
                            <div className={`h-14 w-full bg-white rounded-t-lg flex justify-between items-center px-5 ${!isStatusModalOpen ? 'rounded-b-lg' : ''}`}>
                                <div className='text-xl'>{formData.status || 'Select Status'}</div>
                                <RiArrowDownSLine
                                onClick={() => setIsStatusModalOpen(prev => !prev)}
                                className={`text-4xl transition-transform duration-300 ${isStatusModalOpen ? 'rotate-180' : 'rotate-0'}`}
                                    />
                                </div>
                                {isStatusModalOpen && (
                                    <div className={`h-auto w-full bg-white text-xl rounded-b-lg flex flex-col justify-between`}>
                                    {statusValues.map((stat) => (
                                        <div
                                        onClick={() => handleStatChange(stat?.value)}
                                        key={stat.title}
                                        className='w-full px-5 py-3 cursor-pointer hover:bg-gray-100  transition-colors duration-300 hover:text-blue-600'>
                                        {stat.value}
                                        </div>
                                    ))}
                            </div>
                            )}
                        </div>

                        <Button
                        loadingTitle='Creating Unit...'
                        title='Assign Unit'
                        isLoading={isLoading}
                        onClick={handleSubmit}
                        />
                    </div>
                    )}
                </div>

                <div className='col-span-3'>
                    <PendingMemberships 
                    buildingId = {buildingId}
                    unitIdFromQuery={unitIdFromQuery ?? ''} />
                </div>

            </div>
        </div>
    </div>
  )
}

export default page