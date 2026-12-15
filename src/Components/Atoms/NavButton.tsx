import type { ReactNode, ButtonHTMLAttributes } from 'react';
import { NavLink } from 'react-router';
import Button from './Button';
import { cn } from 'cn';

interface Props
extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  href: string;
}

export default function NavButton({children, href, className, ...props} :Props) {
  return (
    <NavLink to={href} className={cn('inline-block', className)}>
      <Button className='w-full'
      {...props}
      >
        {children}
      </Button>
    </NavLink>
  );
}