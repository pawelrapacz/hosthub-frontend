export type UserRole =
  'USER' |
  'ADMIN';

export interface User {
  id: number;
  username: string;
  name: string;
  lastname: string;
  role: UserRole;
}
