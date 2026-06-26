import type {TTimeRange} from "@/components/layout/project-chart/project-chart.types";
import {useState} from "react";
import {ChevronDown} from "lucide-react";
import {TIME_RANGES} from "@/components/layout/project-chart/project-chart.data";

type Props = {
	onRangeChange: (value: TTimeRange) => void,
	selectedRange: TTimeRange,
}

export default function ProjectChartHeader(props: Props) {
	const [isOpened, setIsOpened] = useState(false);

	function handleRangeChange(range: TTimeRange) {
		props.onRangeChange(range);
		setIsOpened(false);
	}

	return (
		<div className="flex justify-between items-center mb-4">
			<h2 className="text-xl font-medium">Projects Statistic</h2>

			<div className="relative">
				<button
					type="button"
					onClick={() => setIsOpened(prev => !prev)}
					className="flex items-center gap-2 px-3 py-1.5 text-sm rounded-2xl border border-neutral-200"
				>
					{props.selectedRange.label}
					<ChevronDown size={16} />
				</button>

				{isOpened && (
					<div className="absolute right-0 mt-2 w-32 rounded-2xl bg-white border border-neutral-200 py-1 z-10">
						{
							TIME_RANGES.map((range) => (
								<button
									key={range.label}
									type="button"
									onClick={() => handleRangeChange(range)}
									className="w-full px-3 py-2 text-sm text-left transition-colors hover:text-primary"
								>
									{range.label}
								</button>
							))
						}
					</div>
				)}
			</div>
		</div>
	)
}