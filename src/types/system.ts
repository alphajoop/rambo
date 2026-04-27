export type SystemStats = {
	cpuUsage: number;
	ramUsed: number;
	ramTotal: number;
	diskUsed: number;
	diskTotal: number;
};

export type ChartPoint = {
	time: string;
	value: number;
};
