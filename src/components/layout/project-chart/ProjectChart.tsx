import {useState} from "react";
import type {TChartDataPoint, TTimeRange} from "@/components/layout/project-chart/project-chart.types";
import ProjectChartHeader from "@/components/layout/project-chart/ProjectChartHeader";
import ProjectChartBody from "@/components/layout/project-chart/ProjectChartBody";
import {MONTHLY_DATA, YEARLY_DATA} from "@/components/layout/project-chart/project-chart.data";

export default function ProjectChart() {
	const [selectedRange, setSelectedRange] = useState<TTimeRange>({
		label: "Yearly",
		value: "yearly",
	});

	const chartData = selectedRange.value === "yearly" ? YEARLY_DATA : MONTHLY_DATA;

	let formattedData: TChartDataPoint[] = chartData;

	if (selectedRange.value === "yearly") {
		formattedData = chartData.map(point => (
			{
				value: point.value,
				period: point.period.slice(0, 3),
			}
		))
	}

	return (
		<div className="rounded-xl bg-white p-6 flex flex-col">
			<ProjectChartHeader
				onRangeChange={setSelectedRange}
				selectedRange={selectedRange}
			/>

			<ProjectChartBody data={formattedData}/>
		</div>
	)
}