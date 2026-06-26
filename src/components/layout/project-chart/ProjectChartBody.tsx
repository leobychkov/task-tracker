import {useMemo} from "react";
import type {TChartDataPoint} from "@/components/layout/project-chart/project-chart.types";
import {Area, AreaChart, CartesianGrid, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis} from "recharts";
import ProjectChartTooltip from "@/components/layout/project-chart/ProjectChartTooltip";

type Props = {
	data: TChartDataPoint[],
}

export default function ProjectChartBody({data}: Props) {
	const maxData = useMemo(() => {
		if (!data || !data.length) return null;

		let maxValue = 0;
		let maxPeriod = "";

		data.forEach((item) => {
			if (item.value > maxValue) {
				maxValue = item.value;
				maxPeriod = item.period;
			}
		})

		return {value: maxValue, period: maxPeriod};
	}, [data])

	return (
		<ResponsiveContainer
			width={"100%"}
			// height={"100%"}
			height={350}
			className="grow"
		>
			<AreaChart
				data={data}
				margin={{
					right: 10,
					left: -30,
					bottom: 0,
				}}
			>
				<defs>
					<linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
						<stop
							offset="5%"
							stopColor="#725BF2"
							stopOpacity={0.3}
						/>

						<stop
							offset="95%"
							stopColor="#725BF2"
							stopOpacity="0"
						/>
					</linearGradient>
				</defs>

				<CartesianGrid
					strokeDasharray="0"
					vertical={false}
					stroke="#F3F4F6"
				/>

				<XAxis
					dataKey="period"
					axisLine={false}
					tickLine={false} tick={{ fontSize: "0.8rem", fontWeight: "500", fill: "#9ca3af" }} />

				<YAxis
					domain={[0, "dataMax + 10"]}
					axisLine={false}
					tickLine={false}
					tick={{ fontSize: "0.8rem", fontWeight: "500", fill: "#9ca3af" }}
				/>

				<Tooltip
					content={<ProjectChartTooltip />}
					cursor={false}
				/>

				{maxData && (
					<ReferenceLine
						x={maxData.period}
						stroke={"#6366F1"}
						strokeDasharray={"5 5"}
						strokeWidth={1.5}
					/>
				)}

				<Area
					type={"bump"}
					dataKey={"value"}
					stroke={"#6366F1"}
					strokeWidth={2}
					fillOpacity={1}
					fill="url(#colorGradient)"
				/>
			</AreaChart>
		</ResponsiveContainer>
	)
}