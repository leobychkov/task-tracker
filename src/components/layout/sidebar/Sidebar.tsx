import type {PropsWithChildren} from "react";
import SidebarHeading from "@/components/layout/sidebar/SidebarHeading";
import SidebarProfile from "@/components/layout/sidebar/SidebarProfile";
import SidebarMenu from "@/components/layout/sidebar/SidebarMenu";
import SidebarProjects from "@/components/layout/sidebar/SidebarProjects";

export default function Sidebar(props: PropsWithChildren) {
	return (
		<aside className="p-5 bg-white dark:bg-[#2a2a2a]">
			<SidebarHeading title={"Account"} />
			<SidebarProfile />

			<SidebarHeading title={"Main menu"} />
			<SidebarMenu />

			<SidebarHeading title={"Projects"} />
			<SidebarProjects />
		</aside>
	);
}