import React from 'react'
interface IButton {
    title?: string;
    width?: number;
}

const Button = ({title, width=200}: IButton) => {
  return (
    <button 
      style={{ width: `${width}px` }}
      className={`h-14 bg-(--blue-button) rounded-xl text-white font-medium leading-1.5 tracking-wider text-[22px] cursor-pointer transform transition duration-300 
      ease-in-out hover:scale-105  hover:bg-(--blue-button-dark) shadow-2xl`}>
        {title}
    </button>
  )
}

export default Button