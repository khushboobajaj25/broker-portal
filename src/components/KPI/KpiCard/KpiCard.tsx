import React from 'react';
import "../../../styles/KPI/KpiCard.css";

export interface KpiCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  color?: string;
}

export const KpiCard: React.FC<KpiCardProps> = ({ icon, label, value, color }) => (
  <div
    className="kpi-card"
    style={{ borderColor: color,  flex: '0 0 auto',marginLeft:0 }}
  >
    <span className="kpi-card-icon" style={{ color }}>{icon}</span>
    <span className="kpi-card-value">{value}</span>
    <span className="kpi-card-label">{label}</span>
  </div>
);

