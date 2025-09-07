import { TradingSymbol } from '../data/tradingSymbols';

export type TransactionType = 'BUY' | 'SELL';
export type Exchange = 'NSE' | 'BSE';
export type Product = 'Equity' | 'Futures' | 'Options';
export type OrderType = 'Market' | 'Limit' | 'StopLoss';
export type Validity = 'Day' | 'IOC' | 'GTC';

export interface OrderFormState {
    transactionType: TransactionType;
    exchange: Exchange | '';
    symbol: TradingSymbol | null;
    quantity: string;
    price: string;
    product: Product;
    orderType: OrderType;
    validity: Validity;
    disclosedQuantity: string;
    triggerPrice: string;
}

export type OrderFormErrors = {
    [K in keyof OrderFormState]?: string;
};

export const EXCHANGES: Exchange[] = ['NSE', 'BSE'];
export const PRODUCTS: Product[] = ['Equity', 'Futures', 'Options'];
export const ORDER_TYPES: OrderType[] = ['Market', 'Limit', 'StopLoss'];
export const VALIDITY_OPTIONS: Validity[] = ['Day', 'IOC', 'GTC'];

export interface SelectOption<T> {
    value: T;
    label: string;
}
