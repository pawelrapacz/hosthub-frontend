import type { ReactNode, ButtonHTMLAttributes } from 'react';
import { NavLink } from 'react-router';
import Button from './Button';
import { cn } from 'cn';

interface Props
extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  href: string;
  state?: any;
  replace?: boolean;
}

export default function NavButton({children, href, className, state, replace, ...props} :Props) {
  return (
    <NavLink to={href} className={cn('inline-block', className)} state={state} replace={replace}>
      <Button className='w-full'
      {...props}
      >
        {children}
      </Button>
    </NavLink>
  );
}