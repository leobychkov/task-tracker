import type {ProjectStats} from "@/components/layout/project-stats/data/project-stats.types";
import Image from "next/image";
import cn from "clsx"
import {minutesToHours} from "@/utils/format.utils";

type Props = {
	projectStats: ProjectStats,
}

export default function ProjectStatsCard({projectStats}: Props) {
	let value: string = projectStats.value.toString();

	if (projectStats.id === 3) {
		const {hours, minutes} = minutesToHours(projectStats.value);
		value = `${hours}h ${minutes}m`;
	}

	return (
		<div className={cn(
			projectStats.bgColor,
			"p-5 relative rounded-2xl overflow-hidden",
		)}>
			<div className="flex flex-row flex-nowrap items-center justify-between relative z-10">
				<div className="flex-col">
					<p className="text-4xl font-semibold mb-1">
						{value}
					</p>
					<p className="text-sm">
						{projectStats.title}
					</p>
				</div>

				<Image
					className="shrink-0 ml-4 h-auto"
					src={projectStats.icon}
					alt={projectStats.title}
					width={100}
					height={100}
				/>
			</div>
		</div>
	)
}