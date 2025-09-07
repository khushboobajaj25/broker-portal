import React, { useCallback, useState, useEffect } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
    Button,
    MenuItem,
    Typography,
    Stack,
    Grid
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import { FormField } from "./components/FormField";
import { TransactionTypeToggle } from "./components/TransactionTypeToggle";
import { TradingSymbolSearch } from "./components/TradingSymbolSearch";
import { tradingSymbols } from "./data/tradingSymbols";
import {
    OrderFormState,
    EXCHANGES,
    PRODUCTS,
    ORDER_TYPES,
    VALIDITY_OPTIONS
} from './types';

import "../../../styles/Order/PlaceOrderModal/PlaceOrderModal.css";

interface PlaceOrderModalProps {
    open: boolean;
    onClose: () => void;
    onSubmit?: (data: OrderFormState) => void;
}

const initialFormState: OrderFormState = {
    transactionType: 'BUY',
    exchange: '',
    symbol: null,
    quantity: '100',
    price: '175.50',
    product: 'Equity',
    orderType: 'Limit',
    validity: 'Day',
    disclosedQuantity: '',
    triggerPrice: ''
};

// Options for select fields
const selectOptions = {
    exchanges: EXCHANGES.map(value => ({ value, label: value })),
    products: PRODUCTS.map(value => ({ value, label: value })),
    orderTypes: ORDER_TYPES.map(value => ({ value, label: value })),
    validity: VALIDITY_OPTIONS.map(value => ({ value, label: value })),
};

const initialErrors: Record<keyof OrderFormState, string> = {
    transactionType: '',
    exchange: '',
    symbol: '',
    quantity: '',
    price: '',
    product: '',
    orderType: '',
    validity: '',
    disclosedQuantity: '',
    triggerPrice: ''
};

const PlaceOrderModal: React.FC<PlaceOrderModalProps> = ({ open, onClose, onSubmit }) => {
    const [formState, setFormState] = useState<OrderFormState>(initialFormState);
    const [errors, setErrors] = useState<Record<keyof OrderFormState, string>>(initialErrors);

    // Field validation
    const validateField = useCallback((name: keyof OrderFormState, value: any): string => {
        switch(name) {
            case 'quantity':
                return !value || Number(value) <= 0 ? 'Quantity must be greater than 0' : '';
            case 'price':
                return formState.orderType === 'Limit' && (!value || Number(value) <= 0)
                    ? 'Price must be greater than 0'
                    : '';
            case 'symbol':
                return !value ? 'Trading Symbol is required' : '';
            case 'exchange':
                return !value ? 'Exchange is required' : '';
            default:
                return '';
        }
    }, [formState.orderType]);

    const debouncedValidate = useCallback((name: keyof OrderFormState, value: any) => {
        const error = validateField(name, value);
        setErrors(prev => ({ ...prev, [name]: error }));
    }, [validateField]);

    // Reset form when modal closes
    useEffect(() => {
        if (!open) {
            setFormState(initialFormState);
            setErrors(initialErrors);
        }
    }, [open]);

    const handleFieldChange = useCallback((name: keyof OrderFormState, value: any) => {
        console.log(value,name)
        setFormState(prev => ({ ...prev, [name]: value }));
        debouncedValidate(name, value);
    }, [debouncedValidate]);

    const handleSubmit = useCallback(() => {
        console.log('Submitting order:', formState);
        const newErrors: Record<keyof OrderFormState, string> = { ...initialErrors };
        let hasErrors = false;

        (Object.keys(formState) as Array<keyof OrderFormState>).forEach((key) => {
            const error = validateField(key, formState[key]);
            if (error) {
                newErrors[key] = error;
                hasErrors = true;
            }
        });

        setErrors(newErrors);

        if (!hasErrors) {
            onSubmit?.(formState);
            onClose();
        }
    }, [formState, validateField, onSubmit, onClose]);

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
            PaperProps={{ className: "dialog-paper" }}
        >
            <DialogTitle className="dialog-title">
                <Typography variant="h6" component="div">
                    Place Order
                </Typography>
                <IconButton onClick={onClose} className="close-button">
                    <CloseIcon />
                </IconButton>
            </DialogTitle>
            <DialogContent className="dialog-content">
                <Grid container spacing={2}>
                    <TransactionTypeToggle
                        value={formState.transactionType}
                        onChange={(value) => handleFieldChange('transactionType', value)}
                    />
                    
                    <Grid size={6}>
                        {/* Exchange Selection */}
                        <FormField
                            select
                            label="Exchange *"
                            name="exchange"
                            value={formState.exchange}
                            onChange={(name,value) => handleFieldChange('exchange', value)}
                            error={errors.exchange}
                        >
                            {selectOptions.exchanges.map(({ value, label }) => (
                                <MenuItem key={value} value={value}>
                                    {value}
                                </MenuItem>
                            ))}
                        </FormField>
                    </Grid>
                    
                    <Grid size={6}>

                        {/* Trading Symbol Search */}
                        <TradingSymbolSearch
                            value={formState.symbol}
                            onChange={(value) => handleFieldChange('symbol', value)}
                            error={errors.symbol}
                            options={tradingSymbols}
                        />
                    </Grid>

                    <Grid size={6}>
                        {/* Quantity Field */}
                        <FormField
                            label="Quantity *"
                            name="quantity"
                            type="number"
                            value={formState.quantity}
                            onChange={(name,value) => handleFieldChange('quantity', value)}
                            error={errors.quantity}
                        />
                    </Grid>
                    
                    <Grid size={6}>
                        {/* Price Field */}
                        <FormField
                            label="Price ($) *"
                            name="price"
                            type="number"
                            value={formState.price}
                            onChange={(name,value) => handleFieldChange('price', value)}
                            error={errors.price}
                            disabled={formState.orderType === 'Market'}
                        />
                    </Grid>

                    <Grid size={6}>
                        {/* Product Selection */}
                        <FormField
                            select
                            label="Product *"
                            name="product"
                            value={formState.product}
                            onChange={(name,value) => handleFieldChange('product', value)}
                            error={errors.product}
                        >
                            {selectOptions.products.map(({ value, label }) => (
                                <MenuItem key={value} value={value}>
                                    {label}
                                </MenuItem>
                            ))}
                        </FormField>
                    </Grid>
                    
                    <Grid size={6}>

                        {/* Order Type Selection */}
                        <FormField
                            select
                            label="Order Type *"
                            name="orderType"
                            value={formState.orderType}
                            onChange={(name,value) => handleFieldChange('orderType', value)}
                            error={errors.orderType}
                        >
                            {selectOptions.orderTypes.map(({ value, label }) => (
                                <MenuItem key={value} value={value}>
                                    {label}
                                </MenuItem>
                            ))}
                        </FormField>
                    </Grid>
                    <Grid size={12}>

                    {/* Trigger Price Field */}
                    <FormField
                        label="Trigger Price"
                        name="triggerPrice"
                        type="number"
                        value={formState.triggerPrice}
                        onChange={(name,value) => handleFieldChange('triggerPrice', value)}
                        error={errors.triggerPrice}
                        placeholder="Optional"
                    />
                    </Grid>
                </Grid>
            </DialogContent>
            <DialogActions className="dialog-actions">
                <Button
                    onClick={onClose}
                    variant="outlined"
                    className="cancel-button"
                >
                    Cancel
                </Button>
                <Button 
                    variant="contained" 
                    className="place-order-btn"
                    onClick={handleSubmit}
                    disabled={Object.keys(errors).some(key => !!errors[key as keyof OrderFormState])}
                >
                    Place Order
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default PlaceOrderModal;
