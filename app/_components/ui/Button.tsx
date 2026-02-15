import { ButtonProps, Button as HeroButton } from "@heroui/button";
import { cn } from "@heroui/theme";
type Props = ButtonProps & {
  className?: string;
};

const Button = ({ children, className, ...props }: Props) => {
  return (
    <HeroButton
      {...props}
      className={cn(
        "bg-primary px-2.5 xl:px-3 2xl:px-4 py-1.5 xl:py-2 rounded-[100px] border broder-border text-secondary hover:shadow-[-2px_-2px_16px_0_rgba(57,82,255,0.60),2px_2px_16px_0_rgba(0,0,0,0.50)] text-base 2xl:text-[18px]",
        className,
      )}
    >
      {children}
    </HeroButton>
  );
};

export default Button;
