type InputProps = {
  placeholder?: string;
  className?:any;
  name?: string;
  required?: boolean;
  defaultValue?: string;
};

const TextArea = ({placeholder,className,name,required,defaultValue}:InputProps) => {
  return (
   <textarea placeholder={placeholder} name={name} required={required} defaultValue={defaultValue} className={`${className} rounded-[26px] bg-white border border-primary outline-primary px-4 py-3.5 text-[14px] lg:text-base font-normal h-25 resize-none placeholder:text-foreground text-foreground`}/>
  )
}

export default TextArea