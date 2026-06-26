import type {Task} from "@/types/task.types";
import {pluralForm} from "@/utils/format.utils";
import {MessageSquareMore, Pencil, Plus, Image as ImageIcon, Link as LinkIcon, CircleCheck} from "lucide-react";
import Image from "next/image"
import type {IUser} from "@/types/user.types";

type Props = {
    task: Task
}

function calculateTaskProgress(task: Task): number {
    let progressValue = task.progress;
    if (task.subtasks && task.subtasks.length) {
        let completedSubtasksCount = 0;
        task.subtasks.forEach(subtask => {
            if (subtask.isCompleted) {
                completedSubtasksCount++;
            }
        })

        progressValue = Math.ceil((100 * completedSubtasksCount) / task.subtasks.length);
    }

    return progressValue;
}

function getUsers(task: Task): IUser[] {
    const users: IUser[] = [];

    console.log("task watchers", task.watchers);

    // Сначала добавляем аватар исполнителя задачи
    if (task.performer.avatarPath) {
        users.push(task.performer);
    }

    // Если у задачи есть наблюдатели, то стараемся полностью заполняем ими массив
    task.watchers?.forEach(watcher => {
        if (watcher.avatarPath && users.length < 3) {
            users.push(watcher);
        }
    });

    // Если после заполнения аватаров осталось свободное место, то добавляем аватар исполнителя
    if (users.length < 3) {
        users.push(task.owner);
    }

    console.log("---------------")

    return users.toReversed();
}

export default function LastTaskCard({task}: Props) {
    const progressValue = calculateTaskProgress(task);
    const avatars = getUsers(task);

    console.log("due", task.due);

    return (
        <div className="bg-white rounded-lg p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between">
                <div className="flex items-start">
                    {
                        task.icon && (
                            <div className="p-2 rounded-full bg-primary/10 mr-3">
                                <task.icon size={25} className="text-primary"/>
                            </div>
                        )
                    }

                    <div>
                        <p className="">{task.title}</p>

                        {/* TODO проверить правильность расчета оставшегося времени на выполнение задачи */}
                        <p className="text-neutral-400 text-sm">
                            Due: {
                                task.due.getDay() === 0 ? "Today" : (
                                    `${task.due.getDay()} ${pluralForm(task.due.getDay(), ["day", "days", "days"])}`
                                )
                            }
                        </p>
                    </div>
                </div>

                <div className="-space-x-4 flex items-center">
                    {
                        avatars.map(((user, idx) => (
                            <Image
                                key={`${user.id}-${idx}`}
                                src={user.avatarPath || ""}
                                alt={user.name}
                                className={"rounded-full border-2 border-white block"}
                                width={40}
                                height={40}
                            />
                        )))
                    }
                </div>
            </div>

            <div>
                <div className="rounded-full h-[50] bg-violet-200 my-4">
                    <div
                        className="rounded-full h-full bg-primary flex items-center justify-center"
                        style={{ width: `${progressValue}%` }}
                    >
                        {
                            progressValue === 100 && (
                                <div className="flex gap-1.5 items-center">
                                    <CircleCheck size={17} stroke="white" />
                                    <p className="text-white text-md">Done</p>
                                </div>
                            )
                        }

                        {
                            progressValue < 100 && (
                                <p className="text-white text-md">{progressValue}%</p>
                            )
                        }
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex gap-3">
                        <div className="flex gap-0.5 items-center">
                            <MessageSquareMore size={15} opacity={0.5}/>

                            <p>
                                {task.comments && task.comments.length ? task.comments.length : 0}
                            </p>
                        </div>

                        <div className="flex gap-0.5 items-center">
                            <ImageIcon size={15} opacity={0.5}/>

                            <p>
                                {task.attaches && task.attaches.length ? task.attaches.length : 0}
                            </p>
                        </div>

                        <div className="flex gap-0.5 items-center">
                            <LinkIcon size={15} opacity={0.5}/>

                            <p>
                                {task.links && task.links.length ? task.links.length : 0}
                            </p>

                        </div>
                    </div>

                    <div className="flex gap-1.5">
                        <button>
                            <Plus />
                        </button>

                        <button>
                            <Pencil />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}