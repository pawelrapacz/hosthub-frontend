import type { ComponentProps } from 'react';

export function Input(props: ComponentProps<'input'>) {
  return (
    <input
      className='border-2 p-2 focus:outline-none focus:rounded-none'
      {...props}
    />
  );
}

export function Username(props: ComponentProps<'input'>) {
  return (
    <Input
      type='text'
      placeholder='Login'
      autoComplete='username'
      autoCorrect='off'
      autoCapitalize='off'
      required
      {...props}
    />
  );
}

export function Password(props: ComponentProps<'input'>) {
  return (
    <Input
      type='password'
      placeholder='Hasło'
      autoComplete='current-password'
      required
      {...props}
    />
  );
}

export function NewPassword(props: ComponentProps<'input'>) {
  return (
    <Input
      type='password'
      placeholder='Nowe hasło'
      autoComplete='new-password'
      required
      {...props}
    />
  );
}
