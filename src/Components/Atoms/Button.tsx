import type { ReactNode, ButtonHTMLAttributes } from 'react';

interface Props
extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export default function Button({children, className, ...props} :Props) {
  return (
    <button
      className={'text-sm cursor-pointer focus:outline-none p-2 border-2 border-black hover:opacity-70 transition-opacity ' + className}
      {...props}
    >
      {children}
    </button>
  );
}