'use client'
import React, { useState } from 'react'
import { RiCloseLargeFill } from 'react-icons/ri';
import Input from './ui/input/Input';
import Button from './ui/button/Button';
import Image from 'next/image';
import { ICreateBuildingBody } from '@/interfaces/interface';
import { createBuilding } from '@/services/buildigns/createBuilding';
interface Props {
    onClose: () => void;
}


const CreateBuildingModal: React.FC<Props> = ({onClose}) => {
    const[isLoading, setIsLoading] = useState<boolean>(false);
    const [success, setSuccess] = useState(false);
    const [buildingData, setBuildingData] = useState<ICreateBuildingBody>({
        name: '',
        address: ''
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value } = e?.target;
        setBuildingData((prev) => ({...prev, [name]: value}))
    }

    const handleSubmit = async () => {
        if(!buildingData.address || !buildingData.name) return;
        setIsLoading(true);
        const building = await createBuilding(buildingData.name, buildingData.address);
        setIsLoading(false);

        if(building){
            setSuccess(true);

            setTimeout(() => {
                setSuccess(false);
                onClose()
            }, 1500);
        } else (
            alert('failed to create building')
        )
    }

  return (
    <div className='fixed inset-0 z-40 flex items-center justify-center'>
        <div 
        className='absolute inset-0 bg-black/20 backdrop-blur-md'/>
        <div className="relative w-200 h-150 rounded-3xl bg-black overflow-hidden">
            <Image
            src='/images/dottedbg.jpg'
            alt='dotted image'
            fill
            className='absolute inset-0 object-cover z-0' />
            <div
            onClick={onClose}
            className="absolute right-4 top-4 text-xl cursor-pointer z-10">
                <RiCloseLargeFill className='text-white text-3xl' />
            </div>
            <div className=' w-full h-full p-15 flex flex-col justify-around items-center z-20 '>
                {success ? (
                    <h1 className='text-green-400 text-5xl mt-2 z-20'>Created successfully!</h1>
                ): (
                <>    
                    <h1 className='text-white text-5xl tracking-wider font-bold z-10'>Create Building</h1>
                    <Input 
                    value={buildingData.name}  
                    name='name' 
                    placeholder='Building Name . . .' 
                    blackText={true}
                    onChange={handleChange}
                    />

                    <Input 
                    value={buildingData.address} 
                    name='address' 
                    placeholder='Building Address . . .' 
                    blackText={true}
                    onChange={handleChange}/>

                    <Button 
                    isLoading={isLoading} 
                    title='Create' 
                    loadingTitle='Creating...' 
                    onClick={handleSubmit}
                    />
                </>
                )}
                
            </div>
        </div>
    </div>
  )
}

export default CreateBuildingModal