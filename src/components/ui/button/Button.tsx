import React from 'react'
interface IButton {
    title?: string;
    width?: number;
    onClick?: () =>void;
    isLoading?: boolean;
    loadingTitle?: string;
    font?: number
}

const Button = ({title, width=200, onClick, isLoading, loadingTitle, font=22}: IButton) => {
  return (
    <button 
      disabled={isLoading}
      onClick={onClick}
      style={{ width: `${width}px` }}
      className={`h-14 bg-(--blue-button) rounded-xl text-white font-medium leading-1.5 tracking-wider text-[${font}px] cursor-pointer transform transition duration-300 
      ease-in-out hover:scale-105  hover:bg-(--blue-button-dark) shadow-2xl z-20`}>
        {isLoading ? `${loadingTitle}`: `${title}`}
    </button>
  )
}

export default Button