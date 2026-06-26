import type {TChartDataPoint, TTimeRange} from "@/components/layout/project-chart/project-chart.types";

export const YEARLY_DATA: TChartDataPoint[] = [
	{
		period: "January",
		value: 19,
	},
	{
		period: "February",
		value: 14,
	},
	{
		period: "March",
		value: 27,
	},
	{
		period: "April",
		value: 38,
	},
	{
		period: "May",
		value: 35,
	},
	{
		period: "June",
		value: 20,
	},
	{
		period: "July",
		value: 23,
	}
]

export const MONTHLY_DATA: TChartDataPoint[] = [
	{
		period: "Week 1",
		value: 12,
	},
	{
		period: "Week 2",
		value: 21,
	},
	{
		period: "Week 3",
		value: 15,
	},
	{
		period: "Week 4",
		value: 25,
	},
]

export const TIME_RANGES: TTimeRange[] = [
	{label: "Yearly", value: "yearly"},
	{label: "Monthly", value: "monthly"},
]