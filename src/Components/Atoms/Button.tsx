import { cn } from 'cn';
import type { ComponentProps } from 'react';


export default function Button({children, className, ...props}: ComponentProps<'button'>) {
  return (
    <button
      className={cn('text-sm cursor-pointer focus:outline-none p-2 border-2 border-black hover:opacity-70 transition-opacity ', 
        className)}
      {...props}
    >
      {children}
    </button>
  );
}