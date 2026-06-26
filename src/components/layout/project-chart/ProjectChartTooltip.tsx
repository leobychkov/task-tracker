import {pluralForm} from "@/utils/format.utils";

type Props = {
	active?: boolean;
	payload?: [{
		value: number;
	}]
}

export default function ProjectChartTooltip({active, payload}: Props) {
	if (!active || !payload || !payload.length) return null;

	return (
		<div className="bg-primary py-1.5 px-2 rounded-2xl shadow text-white text-sm font-medium">
			{payload[0].value} {pluralForm(payload[0].value, ["Project", "Projects", "Projects"])}
		</div>
	)
}