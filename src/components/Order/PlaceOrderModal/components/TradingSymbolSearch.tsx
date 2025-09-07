import React, { useMemo } from 'react';
import { Autocomplete, TextField } from '@mui/material';
import { TradingSymbol } from '../data/tradingSymbols';
// import { commonTextFieldProps } from './FormField';

interface TradingSymbolSearchProps {
    value: TradingSymbol | null;
    onChange: (value: TradingSymbol | null) => void;
    error?: string;
    options: TradingSymbol[];
}

export const TradingSymbolSearch: React.FC<TradingSymbolSearchProps> = ({
    value,
    onChange,
    error,
    options
}) => {
    const filterTradingSymbols = useMemo(() => (
        (options: TradingSymbol[], { inputValue }: { inputValue: string }) => {
            const searchText = inputValue.toLowerCase();
            return options.filter(
                (option) =>
                    option.symbol.toLowerCase().includes(searchText) ||
                    option.label.toLowerCase().includes(searchText)
            );
        }
    ), []);

    return (
        <Autocomplete<TradingSymbol, false>
            value={value}
            onChange={(_event, newValue) => onChange(newValue)}
            isOptionEqualToValue={(option, value) => option.symbol === value?.symbol}
            getOptionLabel={(option) => `${option.label} (${option.symbol})`}
            options={options}
            filterOptions={filterTradingSymbols}
            renderInput={(params) => (
                <TextField
                    {...params}
                    label="Trading Symbol *"
                    placeholder="Search by name or symbol"
                    error={!!error}
                    helperText={error}
                />
            )}
            renderOption={(props, option) => {
                const { key, ...otherProps } = props;
                return (
                    <li key={key} {...otherProps}>
                        <div style={{
                            display: "flex",
                            flexDirection: "column"
                        }}>
                            <div style={{ fontWeight: 500 }}>
                                {option.label}
                            </div>
                            <div style={{
                                fontSize: "0.8em",
                                color: "#666"
                            }}>
                                {option.symbol} • {option.sector} • {option.exchange}
                            </div>
                        </div>
                    </li>
                );
            }}
        />
    );
};
