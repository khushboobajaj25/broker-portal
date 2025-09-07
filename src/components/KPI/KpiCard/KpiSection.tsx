import React from "react";
import { KpiCard } from "./KpiCard";
import "../../../styles/KPI/KpiSection.css";
interface KpiSectionProps {
    kpiData: Array<{
        icon: React.ReactNode;
        label: string;
        value: string | number;
        color: string;
    }>;
}

export default function KpiSection({ kpiData }: KpiSectionProps) {
    return (
        <div className="kpi-section-align">
            <div className="kpi-section">
                {kpiData.map((kpi, idx) => <KpiCard key={idx} {...kpi} />)}
            </div>
        </div>
    );
}
