import type { ReactNode, ButtonHTMLAttributes } from 'react';
import { NavLink } from 'react-router';
import Button from './Button';

interface Props
extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  href: String;
}

export default function NavButton({children, href, ...props} :Props) {

  return (
    <NavLink to={"/"+href}>
      <Button
      {...props}
      >
        {children}
      </Button>
    </NavLink>
  );
}