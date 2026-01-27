import React from 'react'
interface IButton {
    title?: string;
    width?: number;
    onClick?: () =>void;
    isLoading?: boolean;
    loadingTitle?: string;
    font?: number;
    type?: "submit" | "reset" | "button" | undefined;
}

const Button = ({title, width=200, onClick, isLoading, loadingTitle, font=22, type='button'}: IButton) => {
  return (
    <button 
      type={type}
      disabled={isLoading}
      onClick={onClick}
      style={{ width: `${width}px` }}
      className={`h-14 bg-(--blue-button) rounded-xl text-white font-medium leading-1.5 tracking-wider text-[${font}px] cursor-pointer transform transition duration-300 
      ease-in-out hover:scale-105  hover:bg-(--blue-button-dark) shadow-2xl z-10`}>
        {isLoading ? `${loadingTitle}`: `${title}`}
    </button>
  )
}

export default Button