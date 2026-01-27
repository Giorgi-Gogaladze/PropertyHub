'use client'
import React, { useState } from 'react'
import { FiEye, FiEyeOff } from 'react-icons/fi';

interface IInputProps {
    name?: string;
    title?: string;
    type?: string;
    icon?: boolean;
    width?: number;
    placeholder?: string;
    value?: string;
    font?: number;
    blackText?: boolean;
    onChange?: (e:React.ChangeEvent<HTMLInputElement>) => void;
    border?: boolean;
}

const Input = ({title, name, type='text', width=620, icon, font=20, placeholder, value, onChange, blackText, border}: IInputProps) => {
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
        style={{ width: `${width}px`, fontSize:`${font}px`,}}
            className={`h-14 border bg-white px-5 m-0 ${border ? 'border-black' : 'border-white'} outline-none rounded-lg ${blackText ? 'text-black': ''}`}
        /> 
         {icon && (
                <div
                    className='absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer'
                    onClick={() => setShowPass(!showPass)}
                >
                    {showPass ? (
                        <FiEye className='text-black text-3xl z-30'  />
                    ) : (
                        <FiEyeOff className='text-black text-3xl z-30' />
                    )}
                </div>
            )}
    </div>
    
  )
}

export default Input