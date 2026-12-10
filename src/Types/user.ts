export type UserRole =
  'USER' |
  'ADMIN';

export interface User {
  id: number;
  username: string;
  name: string;
  role: UserRole;
}
