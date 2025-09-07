import React from "react";
import KpiSection from "../../components/KPI/KpiCard/KpiSection";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AssignmentIcon from "@mui/icons-material/Assignment";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";

import "../../styles/KPI/KpiSection.css";

interface KpiDashboardProps {
    selectedClient: string;
}

const KpiDashboard: React.FC<KpiDashboardProps> = ({ selectedClient }) => {
    const kpiData = [
        {
            icon: <AssignmentIcon />,
            label: "Total Orders",
            value: 10,
            color: "#1976d2"
        },
        {
            icon: <ShoppingCartIcon />,
            label: "Open Orders",
            value: 4,
            color: "#ff9800"
        },
        {
            icon: <CheckCircleIcon />,
            label: "Executed Orders",
            value: 5,
            color: "#43a047"
        },
        {
            icon: <CancelIcon />,
            label: "Canceled Orders",
            value: 2,
            color: "#e53935"
        },
        {
            icon: <TrendingUpIcon />,
            label: "Buy Orders",
            value: 6,
            color: "#43a047"
        },
        {
            icon: <TrendingDownIcon />,
            label: "Sell Orders",
            value: 4,
            color: "#e53935"
        },
        {
            icon: <AttachMoneyIcon />,
            label: "Avg Order Value",
            value: "$123,209",
            color: "#8e24aa"
        }
    ];
    return (
        <div className="kpi-section-container">
            <h2 className="kpi-section-title">Key Performance Indicators</h2>
            <KpiSection kpiData={kpiData} />
        </div>
    );
}
export default KpiDashboard