import type { ChartPoint } from "../types/system";

type LineMetricChartProps = {
	series: ChartPoint[];
	lineColor: string;
};

export const LineMetricChart = ({
	series,
	lineColor,
}: LineMetricChartProps) => {
	const width = 420;
	const height = 155;

	if (series.length < 2) {
		return <div className="chart-placeholder">Collecte des métriques...</div>;
	}

	const points = series
		.map((point, index) => {
			const x = (index / (series.length - 1)) * width;
			const y =
				height - (Math.max(0, Math.min(100, point.value)) / 100) * height;
			return `${x},${y}`;
		})
		.join(" ");

	const areaPoints = `${points} ${width},${height} 0,${height}`;

	return (
		<div className="chart-wrapper">
			<svg
				viewBox={`0 0 ${width} ${height}`}
				preserveAspectRatio="none"
				role="img"
				aria-label="Graphique d'évolution"
			>
				<polyline points={areaPoints} fill={`${lineColor}2B`} stroke="none" />
				<polyline
					points={points}
					fill="none"
					stroke={lineColor}
					strokeWidth="2.5"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		</div>
	);
};
