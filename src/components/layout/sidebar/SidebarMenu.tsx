import {MAIN_MENU} from "@/components/layout/sidebar/data/main-menu.data";
import Link from "next/link";
import {Pages} from "@/config/pages";
import Badge from "@/components/layout/sidebar/Badge";

export default function SidebarMenu() {
	return (
		<nav className="mb-8 mt-3">
			<ul className="space-y-4">
				{MAIN_MENU.map(item => {
					return (
						<li key={item.href}>
							<Link
								href={item.href}
								className="flex items-center justify-between pl-2 cursor-pointer text-neutral-500 dark:text-white hover:text-neutral-900 dark:hover:text-neutral-200 transition-colors"
							>
								<span className="flex gap-2.5 items-center">
									<item.icon size={20} />
									<span>{item.label}</span>
								</span>

								{item.href === Pages.MESSAGES && <Badge text={"4"} />}
							</Link>
						</li>
					)
				})}
			</ul>
		</nav>
	);
}