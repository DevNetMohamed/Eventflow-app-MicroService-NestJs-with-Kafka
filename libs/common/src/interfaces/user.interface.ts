export interface IUser {
  id: string;
  email: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface IauthUser extends Pick<IUser, 'id' | 'email'> {
  role: string[];
}
