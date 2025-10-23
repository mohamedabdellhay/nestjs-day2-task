export interface IUser {
  id: number;
  name: string;
  email: string;
  password: string;
  age?: number;
}

export interface IUserRequest {
  name: string;
  email: string;
  password: string;
  age?: number;
}

export interface IUserResponse {
  status: string;
  message: string;
  data:
    | {
        id: number;
        name: string;
        email: string;
        age?: number;
      }
    | {
        id: number;
        name: string;
        email: string;
        age?: number;
      }[];
}

export interface IUserUpdate {
  name?: string;
  email?: string;
  age?: number;
}
