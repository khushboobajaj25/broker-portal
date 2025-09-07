import React from "react";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import "../../styles/Header/Header.css";

export default function Header({
    selectedClient,
    setSelectedClient,
    clients
}: {
    selectedClient: string;
    setSelectedClient: (client: string) => void;
    clients: string[];
}) {
    return (
        <header className="header-root">
            <div className="header-title-row">
                <TrendingUpIcon />
                <h1 className="header-title">Order Management Dashboard</h1>
            </div>
            <Select
                value={selectedClient}
                onChange={e => setSelectedClient(e.target.value as string)}
                defaultValue="all"
                size="small"
                className="header-select"
            >
                {clients.map(client =>
                    <MenuItem key={client} value={client} style={{ justifyContent: 'flex-start', textAlign: 'left' }}>
                        {client}
                    </MenuItem>
                )}
            </Select>
        </header>
    );
}
