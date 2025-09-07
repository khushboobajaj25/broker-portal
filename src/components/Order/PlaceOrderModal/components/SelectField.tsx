import React from 'react';
import { TextField, MenuItem, TextFieldProps } from '@mui/material';
import { OrderFormState } from '../types';
import Grid from '@mui/material/Grid';
type BaseTextFieldProps = Omit<TextFieldProps, 'select' | 'onChange' | 'error'>;

interface SelectFieldProps extends BaseTextFieldProps {
    name: keyof OrderFormState;
    error?: string;
    onChange: (name: keyof OrderFormState, value: any) => void;
    options: Array<{ value: string; label: string }>;
    gridProps?: {
        xs?: number;
        sm?: number;
        md?: number;
    };
}

export const SelectField = React.memo<SelectFieldProps>(({
    name,
    error,
    onChange,
    options,
    gridProps = { xs: 6 },
    ...props
}) => {
    return (
        <Grid >
            <TextField
                {...props}
                select
                error={!!error}
                helperText={error}
                onChange={(e) => onChange(name, e.target.value)}
                fullWidth
            >
                {options.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                        {option.label}
                    </MenuItem>
                ))}
            </TextField>
        </Grid>
    );
});

SelectField.displayName = 'SelectField';
