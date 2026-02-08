import React from 'react'
type InputProps = {
  placeholder?: string;
  className?:any;
};

const TextArea = ({placeholder,className}:InputProps) => {
  return (
   <textarea placeholder={placeholder} className={`${className} rounded-[26px] bg-white border border-primary outline-primary px-4 py-3.5 text-[14px] lg:text-base font-normal h-25 resize-none placeholder:text-foreground text-foreground`}/>
  )
}

export default TextArea