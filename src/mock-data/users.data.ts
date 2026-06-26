import {v4 as uuidv4} from "uuid";
import type {IUser} from "@/types/user.types";

export const USERS: IUser[] = [
    {
        id: uuidv4(),
        name: "Awe Std",
        email: "example@mail.ru",
        avatarPath: `https://avatars.githubusercontent.com/u/1?v=4`,
    },
    {
        id: uuidv4(),
        name: "Kate Smith",
        email: "example@mail.ru",
        avatarPath: `https://avatars.githubusercontent.com/u/2?v=4`,
    },
    {
        id: uuidv4(),
        name: "Anna Growth",
        email: "example@mail.ru",
        avatarPath: `https://avatars.githubusercontent.com/u/3?v=4`,
    },
    {
        id: uuidv4(),
        name: "Jennifer McCalister",
        email: "example@mail.ru",
        avatarPath: `https://avatars.githubusercontent.com/u/4?v=4`,
    },
    {
        id: uuidv4(),
        name: "Denny Horse",
        email: "example@mail.ru",
        avatarPath: `https://avatars.githubusercontent.com/u/5?v=4`,
    },
]