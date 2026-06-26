export type TTimeRange = {
	label: string;
	value: "yearly" | "monthly";
}

export type TimeRangeValue = Omit<TTimeRange, "label">;

export type TChartDataPoint = {
	period: string;
	value: number;
}