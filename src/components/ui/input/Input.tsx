'use client'
import React, { useState } from 'react'
import { RiEyeCloseLine,RiEyeLine } from 'react-icons/ri'

interface IInputProps {
    name?: string;
    title?: string;
    type?: string;
    icon?: boolean;
    width?: number;
    placeholder?: string;
    value?: string;
    font?: number;
    onChange?: (e:React.ChangeEvent<HTMLInputElement>) => void   
}

const Input = ({title, name, type='text', width=800, icon, font=24, placeholder, value, onChange}: IInputProps) => {
    const [showPass, setShowPass] = useState<boolean>(false);

  return (
    <div className='flex flex-row justify-between relative'>
        <input
        name={name}
        title={title}
        type={showPass ? 'text' : type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{ width: `${width}px`, fontSize:`${font}px`}}
        className='h-14 border-white bg-white px-5 m-0 outline-none rounded-lg'
        /> 
         {icon && (
                <div
                    className='absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer'
                    onClick={() => setShowPass(!showPass)}
                >
                    {showPass ? (
                        <RiEyeLine className='text-black text-3xl z-30'  />
                    ) : (
                        <RiEyeCloseLine className='text-black text-3xl z-30' />
                    )}
                </div>
            )}
    </div>
    
  )
}

export default Input