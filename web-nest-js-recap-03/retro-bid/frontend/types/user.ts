export type UserRole = "member" | "moderator";

export interface User {
  id: string;
  username: string;
  role: UserRole;
}
