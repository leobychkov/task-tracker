import type {Task} from "@/types/task.types";
import {v4 as uuidv4} from "uuid";
import {Plane, ShoppingBasket, TabletSmartphone} from "lucide-react";
import {USERS} from "@/mock-data/users.data";

export const TASKS: Task[] = [
    {
        id: uuidv4(),
        title: "Mobile App Feature Update",
        icon: TabletSmartphone,
        due: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
        comments: ["Comment 1", "Comment 2", "Comment 3"],
        attaches: [
            "https://google.com",
            "https://google.com",
            "https://google.com",
            "https://google.com",
            "https://google.com",
            "https://google.com"
        ],
        links: [
            "https://ya.ru",
            "https://ya.ru",
        ],
        progress: 52,
        owner: USERS[0],
        performer: USERS[2],
        watchers: [USERS[3], USERS[4], USERS[1]],
        // subtasks: [
        //     {
        //         id: uuidv4(),
        //         title: "Main screen",
        //         owner: USERS[0].id,
        //         performer: USERS[2].id,
        //         due: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        //         isCompleted: false,
        //     },
        //     {
        //         id: uuidv4(),
        //         title: "Backend feature update",
        //         owner: USERS[0].id,
        //         performer: USERS[0].id,
        //         due: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        //         isCompleted: false,
        //     },
        //     {
        //         id: uuidv4(),
        //         title: "Add analytics",
        //         owner: USERS[0].id,
        //         performer: USERS[0].id,
        //         due: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        //         isCompleted: true,
        //     },
        //     {
        //         id: uuidv4(),
        //         title: "Testing feature",
        //         owner: USERS[0].id,
        //         performer: USERS[1].id,
        //         due: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
        //         isCompleted: true,
        //     },
        // ]
    },
    {
        id: uuidv4(),
        title: "Travel App User Flow",
        icon: Plane,
        due: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
        comments: ["Comment 1"],
        attaches: [
            "https://google.com",
            "https://google.com",
        ],
        links: [
            "https://ya.ru",
        ],
        progress: 100,
        owner: USERS[2],
        performer: USERS[0],
        subtasks: [
            {
                id: uuidv4(),
                title: "main page",
                owner: USERS[2],
                performer: USERS[0],
                isCompleted: true,
                due: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
            }
        ]
    },
    {
        id: uuidv4(),
        title: "E-commerce Website Redesign",
        icon: ShoppingBasket,
        due: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        comments: ["Comment 1", "Comment 2", "Comment 3"],
        progress: 63,
        attaches: [
            "https://google.com",
            "https://google.com",
            "https://google.com",
            "https://google.com",
            "https://google.com",
            "https://google.com"
        ],
        links: [
            "https://ya.ru",
            "https://ya.ru",
            "https://ya.ru",
            "https://ya.ru",
            "https://ya.ru",
            "https://ya.ru",
            "https://ya.ru",
            "https://ya.ru",
        ],
        owner: USERS[3],
        performer: USERS[3],
        subtasks: [
            {
                id: uuidv4(),
                title: "Redesign main page",
                owner: USERS[3],
                performer: USERS[3],
                due: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
                isCompleted: true,
            },
            {
                id: uuidv4(),
                title: "Redesign cart page",
                owner: USERS[3],
                performer: USERS[3],
                due: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
                isCompleted: true,
            },
            {
                id: uuidv4(),
                title: "Redesign about page",
                owner: USERS[3],
                performer: USERS[3],
                due: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
                isCompleted: true,
            },
            {
                id: uuidv4(),
                title: "Redesign catalog page",
                owner: USERS[3],
                performer: USERS[3],
                due: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
                isCompleted: true,
            },
            {
                id: uuidv4(),
                title: "Redesign contacts page",
                owner: USERS[3],
                performer: USERS[3],
                due: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
                isCompleted: true,
            },
            {
                id: uuidv4(),
                title: "Redesign contacts page",
                owner: USERS[3],
                performer: USERS[3],
                due: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
                isCompleted: false,
            },
            {
                id: uuidv4(),
                title: "Redesign contacts page",
                owner: USERS[3],
                performer: USERS[3],
                due: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
                isCompleted: false,
            },
            {
                id: uuidv4(),
                title: "Redesign contacts page",
                owner: USERS[3],
                performer: USERS[3],
                due: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
                isCompleted: false,
            },
        ]
    },

]