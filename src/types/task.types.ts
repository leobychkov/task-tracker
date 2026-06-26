import type {LucideIcon} from "lucide-react";
import type {IUser, UserID} from "@/types/user.types";

export type TaskID = string;

export interface Task {
    id: TaskID;
    title: string;
    icon?: LucideIcon;
    due: Date,

    progress: number;

    comments?: string[],
    attaches?: string[],
    links?: string[],

    subtasks?: SubTask[],

    // owner: UserID,
    owner: IUser,
    // performer: UserID,
    performer: IUser,
    // watchers?: UserID[],
    watchers?: IUser[],
}

export interface SubTask extends Omit<Task, "progress"> {
    isCompleted: boolean;
}