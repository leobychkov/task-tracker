import {PROJECTS} from "@/components/layout/sidebar/data/project.data";
import cn from "clsx";


export default function SidebarProjects() {
	return (
		<div className="mt-3">
			<ul className="space-y-3 pl-4">
				{
					PROJECTS.map(project => (
						<li key={project.name} className="flex items-center gap-2">
							<div className={cn(project.color, 'w-3 h-3')}></div>
							<span className="text-neutral-500 dark:text-white dark:hover:text-neutral-200">{project.name}</span>
						</li>
					))
				}
			</ul>
		</div>
	);
}