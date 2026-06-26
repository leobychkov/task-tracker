import type {IMenuItem} from "@/components/layout/sidebar/menu/menu.types";
import {
	CalendarDays,
	ChartNoAxesColumn,
	LayoutGrid,
	MessageCircleMore,
	NotebookText,
	Settings,
	UsersRound
} from "lucide-react";
import {Pages} from "@/config/pages";

export const MAIN_MENU: IMenuItem[] = [
	{
		icon: LayoutGrid,
		label: "Dashboard",
		href: Pages.DASHBOARD,
	},
	{
		icon: MessageCircleMore,
		label: "Messages",
		href: Pages.MESSAGES,
	},
	{
		icon: ChartNoAxesColumn,
		label: "Insight",
		href: Pages.INSIGHT,
	},
	{
		icon: UsersRound,
		label: "Team",
		href: Pages.TEAM,
	},
	{
		icon: CalendarDays,
		label: "Schedule",
		href: Pages.SCHEDULE,
	},
	{
		icon: NotebookText,
		label: "Reports",
		href: Pages.REPORTS,
	},
	{
		icon: Settings,
		label: "Settings",
		href: Pages.SETTINGS,
	},
]