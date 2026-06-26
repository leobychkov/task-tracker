import type {ProjectStats} from "@/components/layout/project-stats/data/project-stats.types";

export const PROJECT_STATS_DATA: ProjectStats[] = [
	{
		id: 1,
		title: "Active Projects",
		value: 92,
		icon: "/images/icons/project-stats/active-projects.svg",
		bgColor: "bg-violet-300",
	},
	{
		id: 2,
		title: "Ongoing Projects",
		value: 35,
		icon: "/images/icons/project-stats/ongoing-projects.svg",
		bgColor: "bg-yellow-300",
	},
	{
		id: 3,
		title: "Working hours",
		value: 1149, // minutes
		icon: "/images/icons/project-stats/working-hours.svg",
		bgColor: "bg-pink-300",
	},
]