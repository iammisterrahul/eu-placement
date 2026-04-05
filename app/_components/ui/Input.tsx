type InputProps = {
  placeholder?: string;
  className?:any;
  type?:string;
  name?: string;
  required?: boolean;
  defaultValue?: string;
};

const Input = ({placeholder,className,type,name,required,defaultValue}:InputProps) => {
  return (
     <input type={type} name={name} placeholder={placeholder} required={required} defaultValue={defaultValue} className={`${className} rounded-[26px] bg-white border border-primary outline-primary h-10 lg:h-12.5 px-4 text-[14px] lg:text-base font-normal placeholder:text-foreground text-foreground`}/>
  )
}

export default Input