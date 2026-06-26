import {PROJECT_STATS_DATA} from "@/components/layout/project-stats/data/project-stats.data";
import ProjectStatsCard from "@/components/layout/project-stats/ProjectStatsCard";

export default function ProjectStats() {
	return (
		<div className="space-y-4">
			{PROJECT_STATS_DATA.map(stat => {
				return (
					<ProjectStatsCard projectStats={stat} key={stat.id}/>
				)
			})}
		</div>
	)
}