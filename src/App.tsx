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
		<main className="dashboard-shell">
			<header className="dashboard-header">
				<div>
					<h1>Rambo</h1>
					<p>Moniteur système en temps réel</p>
				</div>
				<span className="status-pill">Actualisation: 1s</span>
			</header>

			{error ? <div className="error-banner">Erreur: {error}</div> : null}

			<section className="metrics-grid">
				<MetricCard
					title="CPU"
					value={`${stats?.cpuUsage.toFixed(1) ?? "0.0"}%`}
					subtitle="Charge processeur globale"
				>
					<LineMetricChart series={cpuSeries} lineColor="#66f3c4" />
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
					<LineMetricChart series={ramSeries} lineColor="#4e9eff" />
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
		</main>
	);
}

export default App;
