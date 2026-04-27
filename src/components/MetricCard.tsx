import type { ReactNode } from "react";

type MetricCardProps = {
	title: string;
	value: string;
	subtitle?: string;
	children?: ReactNode;
};

export const MetricCard = ({
	title,
	value,
	subtitle,
	children,
}: MetricCardProps) => {
	return (
		<section className="metric-card">
			<header className="card-header">
				<p className="card-title">{title}</p>
				<p className="card-value">{value}</p>
			</header>
			{subtitle ? <p className="card-subtitle">{subtitle}</p> : null}
			{children}
		</section>
	);
};
