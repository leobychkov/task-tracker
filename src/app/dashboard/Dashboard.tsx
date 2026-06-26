"use client"

import Heading from "@/components/ui/Heading";
import SearchField from "@/components/ui/search-field/SearchField";
import ProjectStats from "@/components/layout/project-stats/ProjectStats";
import ProjectChart from "@/components/layout/project-chart/ProjectChart";
import LastTasks from "@/components/layout/last-tasks/LastTasks";

export default function Dashboard() {
	return (
		<div className="grid grid-cols-[3fr_1fr] min-h-screen">
			<div className="p-5">
				<div className="flex justify-between items-center mb-6">
					<Heading>Dashboard</Heading>

					<SearchField onChange={() => {}} value={""}/>
				</div>

				<div className="grid grid-cols-[1fr_3fr] gap-6">
					<ProjectStats />

					<ProjectChart />
				</div>

				<div className="mt-10">
					<LastTasks />
				</div>
			</div>

			<div className="bg-purple-700">
				CHAT
			</div>
		</div>
	);
}