import React from 'react';
import {  TextField, TextFieldProps } from '@mui/material';
import Grid  from '@mui/material/Grid';
import { OrderFormState } from '../types';


type BaseTextFieldProps = Omit<TextFieldProps, 'onChange' | 'error' | 'name'>;

interface FormFieldProps extends BaseTextFieldProps {
    name: keyof OrderFormState;
    error?: string;
    onChange: (name: keyof OrderFormState, value: any) => void;
    gridProps?: {
        xs?: number;
        sm?: number;
        md?: number;
    };
}

export const FormField = React.memo<FormFieldProps>(({
    name,
    error,
    onChange,
    select,
    ...props
}) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        onChange(name, value);
    };

    return (
        <Grid container spacing={3}>
            <TextField
                {...props}
                select={select}
                error={!!error}
                helperText={error}
                onChange={handleChange}
            />
        </Grid>
    );
});

FormField.displayName = 'FormField';
