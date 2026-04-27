import { LineMetricChart } from "./components/LineMetricChart";
import { MetricCard } from "./components/MetricCard";
import { useSystemStats } from "./hooks/useSystemStats";
import "./App.css";

const formatBytes = (bytes: number) => {
	if (bytes === 0) {
		return "0 B";
	}

	const units = ["B", "KB", "MB", "GB", "TB"];
	const exponent = Math.min(
		Math.floor(Math.log(bytes) / Math.log(1024)),
		units.length - 1,
	);
	const value = bytes / 1024 ** exponent;
	return `${value.toFixed(exponent > 1 ? 1 : 0)} ${units[exponent]}`;
};

function App() {
	const { stats, cpuSeries, ramSeries, memoryPercent, diskPercent, error } =
		useSystemStats();

	return (
		<main className="app-frame">
			<section className="mac-window">
				<header className="window-toolbar">
					<div className="traffic-lights" aria-hidden="true">
						<span className="light light-red" />
						<span className="light light-yellow" />
						<span className="light light-green" />
					</div>
					<div className="window-title-group">
						<h1>Rambo</h1>
						<p>Moniteur système • style macOS moderne</p>
					</div>
					<span className="status-pill">Live • 1 seconde</span>
				</header>

				{error ? <div className="error-banner">Erreur: {error}</div> : null}

				<section className="metrics-grid">
					<MetricCard
						title="CPU"
						value={`${stats?.cpuUsage.toFixed(1) ?? "0.0"}%`}
						subtitle="Charge processeur globale"
					>
						<LineMetricChart series={cpuSeries} lineColor="#7fffd2" />
					</MetricCard>

					<MetricCard
						title="RAM"
						value={`${memoryPercent.toFixed(1)}%`}
						subtitle={`${formatBytes(stats?.ramUsed ?? 0)} / ${formatBytes(stats?.ramTotal ?? 0)}`}
					>
						<div className="progress-track">
							<div
								className="progress-fill progress-ram"
								style={{ width: `${memoryPercent}%` }}
							/>
						</div>
						<LineMetricChart series={ramSeries} lineColor="#70b8ff" />
					</MetricCard>

					<MetricCard
						title="Disque"
						value={`${diskPercent.toFixed(1)}%`}
						subtitle={`${formatBytes(stats?.diskUsed ?? 0)} / ${formatBytes(stats?.diskTotal ?? 0)}`}
					>
						<div className="progress-track">
							<div
								className="progress-fill progress-disk"
								style={{ width: `${diskPercent}%` }}
							/>
						</div>
					</MetricCard>
				</section>
			</section>
		</main>
	);
}

export default App;
