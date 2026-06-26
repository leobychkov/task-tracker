export type UserID = string;

export interface IUser {
    id: UserID;
    name: string;
    email: string;
    avatarPath?: string;
}