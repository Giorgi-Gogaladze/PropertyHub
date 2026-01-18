'use client'
import React, { useState } from 'react'
import Input from './ui/input/Input'
import Button from './ui/button/Button'
import Image from 'next/image'
import { createUnits } from '@/services/buildigns/createUnit'
import { IBuildingUnit } from '@/interfaces/interface'
interface Prop {
  buildingId: string;
  onUnitCreate: (newUnit: IBuildingUnit) => void; 
}
type UnitFormData = {
  floor: number | null;
  unitNumber: string;
};

const CreateUnit:React.FC<Prop> = ({buildingId, onUnitCreate}) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const [data, setData] = useState<UnitFormData>({
    floor: null,
    unitNumber: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {value, name} = e.target;
    setData((prev) => ({...prev, [name]: name === "floor"
        ? value === "" ? null : Number(value)
        : value,}))
  }

  const handleSubmit = async () => {
    if(data.floor === null || !data.unitNumber) return;
    setIsLoading(true);
    const unit = await createUnits(data.unitNumber, data.floor, buildingId);
    setIsLoading(false);
    setData({floor: null,  unitNumber: ''})

    if(unit){
      setSuccess(true);

      onUnitCreate(unit.units[0]);
      setTimeout(() => {
        setSuccess(false);
      }, 1500);
    }else {
      alert('failed to create unit')
    }
  }


  return (
    <div className='relative w-full h-140 bg-gray-200 col-span-2 overflow-hidden rounded-3xl'>
      <Image
      src='/images/bg.jpg' 
      alt='image'
      fill
      className='w-full h-full object-cover'/>
      {success ? (
        <h1 className='absolute inset-0 w-full h-full z-20 text-green-600 text-4xl font-bold flex items-center justify-center'>Unit created successfully!</h1>
      ): (
        <div className='relative h-full z-10 flex flex-col items-center justify-around p-12'>
        <Input 
        placeholder='Unit Number...'
        name='unitNumber'
        onChange={handleChange} />

        <Input 
        placeholder='Floor Number...'
        name='floor'
        onChange={handleChange} />

        <Button
        isLoading={isLoading}
        loadingTitle='Creating Unit...'
        title='Create Unit'
        onClick={handleSubmit}
         />
      </div>
      )}
    </div>
  )
}

export default CreateUnit