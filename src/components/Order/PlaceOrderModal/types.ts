import { TradingSymbol } from "./data/tradingSymbols";


export interface OrderFormState {
    transactionType: 'BUY' | 'SELL';
    exchange: string;
    symbol: TradingSymbol | null;
    quantity: string;
    price: string;
    product: 'Equity' | 'Options' | 'Futures';
    orderType: 'Market' | 'Limit';
    validity: 'Day' | 'GTC';
    disclosedQuantity?: string;
    triggerPrice?: string;
}

export const EXCHANGES = ['NSE', 'BSE'] as const;
export type Exchange = typeof EXCHANGES[number];

export const ORDER_TYPES = ['Market', 'Limit'] as const;
export type OrderType = typeof ORDER_TYPES[number];

export const PRODUCTS = ['Equity', 'Options', 'Futures'] as const;
export type Product = typeof PRODUCTS[number];

export const VALIDITY_OPTIONS = ['Day', 'GTC'] as const;
export type Validity = typeof VALIDITY_OPTIONS[number];

export const TRANSACTION_TYPES = ['BUY', 'SELL'] as const;
export type TransactionType = typeof TRANSACTION_TYPES[number];
