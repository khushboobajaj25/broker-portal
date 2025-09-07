import React from 'react';
import { ToggleButtonGroup, ToggleButton } from '@mui/material';
import { TransactionType } from '../types';

interface TransactionTypeToggleProps {
    value: TransactionType;
    onChange: (value: TransactionType) => void;
}

export const TransactionTypeToggle: React.FC<TransactionTypeToggleProps> = ({
    value,
    onChange
}) => {
    const handleChange = (_: React.MouseEvent<HTMLElement>, newValue: TransactionType | null) => {
        if (newValue) {
            onChange(newValue);
        }
    };

    return (
        <ToggleButtonGroup
            value={value}
            exclusive
            onChange={handleChange}
            fullWidth
            className="transaction-toggle"
        >
            <ToggleButton value="BUY" className="toggle-buy">
                BUY
            </ToggleButton>
            <ToggleButton value="SELL" className="toggle-sell">
                SELL
            </ToggleButton>
        </ToggleButtonGroup>
    );
};
