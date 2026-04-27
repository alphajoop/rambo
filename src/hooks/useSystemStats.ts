import { invoke } from "@tauri-apps/api/core";
import { useEffect, useMemo, useState } from "react";
import type { ChartPoint, SystemStats } from "../types/system";

const MAX_POINTS = 20;

const pushPoint = (series: ChartPoint[], value: number) => {
	const time = new Date().toLocaleTimeString("fr-FR", {
		hour12: false,
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
	});
	return [...series, { time, value }].slice(-MAX_POINTS);
};

export const useSystemStats = () => {
	const [stats, setStats] = useState<SystemStats | null>(null);
	const [cpuSeries, setCpuSeries] = useState<ChartPoint[]>([]);
	const [ramSeries, setRamSeries] = useState<ChartPoint[]>([]);
	const [error, setError] = useState<string | null>(null);
	const [highCpuNotified, setHighCpuNotified] = useState(false);

	useEffect(() => {
		let intervalId: ReturnType<typeof setInterval>;

		const fetchStats = async () => {
			try {
				const nextStats = await invoke<SystemStats>("get_system_stats");
				setStats(nextStats);
				setCpuSeries((prev) => pushPoint(prev, nextStats.cpuUsage));
				const ramPercent = nextStats.ramTotal
					? (nextStats.ramUsed / nextStats.ramTotal) * 100
					: 0;
				setRamSeries((prev) => pushPoint(prev, ramPercent));

				if (nextStats.cpuUsage > 80 && !highCpuNotified) {
					if (
						"Notification" in window &&
						Notification.permission === "granted"
					) {
						new Notification("Rambo Alert", {
							body: `CPU élevé détecté: ${nextStats.cpuUsage.toFixed(1)}%`,
						});
					}
					setHighCpuNotified(true);
				}

				if (nextStats.cpuUsage <= 70) {
					setHighCpuNotified(false);
				}

				setError(null);
			} catch (fetchError) {
				setError(
					fetchError instanceof Error ? fetchError.message : "Erreur inconnue",
				);
			}
		};

		fetchStats();
		intervalId = setInterval(fetchStats, 1000);

		if ("Notification" in window && Notification.permission === "default") {
			Notification.requestPermission();
		}

		return () => clearInterval(intervalId);
	}, [highCpuNotified]);

	const memoryPercent = useMemo(() => {
		if (!stats?.ramTotal) {
			return 0;
		}
		return (stats.ramUsed / stats.ramTotal) * 100;
	}, [stats]);

	const diskPercent = useMemo(() => {
		if (!stats?.diskTotal) {
			return 0;
		}
		return (stats.diskUsed / stats.diskTotal) * 100;
	}, [stats]);

	return { stats, cpuSeries, ramSeries, memoryPercent, diskPercent, error };
};
