export interface TradingSymbol {
    label: string;
    symbol: string;
    exchange?: string;
    sector?: string;
}

export const tradingSymbols: TradingSymbol[] = [
    {
        label: "Apple Inc.",
        symbol: "AAPL",
        sector: "Technology",
        exchange: "NASDAQ"
    },
    {
        label: "Microsoft Corp.",
        symbol: "MSFT",
        sector: "Technology",
        exchange: "NASDAQ"
    },
    {
        label: "Amazon.com, Inc.",
        symbol: "AMZN",
        sector: "Consumer Cyclical",
        exchange: "NASDAQ"
    },
    {
        label: "Alphabet Inc.",
        symbol: "GOOGL",
        sector: "Technology",
        exchange: "NASDAQ"
    },
    {
        label: "Meta Platforms Inc.",
        symbol: "META",
        sector: "Technology",
        exchange: "NASDAQ"
    },
    {
        label: "Tesla, Inc.",
        symbol: "TSLA",
        sector: "Automotive",
        exchange: "NASDAQ"
    },
    {
        label: "NVIDIA Corporation",
        symbol: "NVDA",
        sector: "Technology",
        exchange: "NASDAQ"
    },
    {
        label: "JPMorgan Chase & Co.",
        symbol: "JPM",
        sector: "Financial Services",
        exchange: "NYSE"
    },
    {
        label: "Johnson & Johnson",
        symbol: "JNJ",
        sector: "Healthcare",
        exchange: "NYSE"
    },
    {
        label: "Walmart Inc.",
        symbol: "WMT",
        sector: "Consumer Defensive",
        exchange: "NYSE"
    },
    {
        label: "Reliance Industries",
        symbol: "RELIANCE",
        sector: "Energy",
        exchange: "NSE"
    },
    {
        label: "Tata Consultancy Services",
        symbol: "TCS",
        sector: "Technology",
        exchange: "NSE"
    },
    {
        label: "HDFC Bank",
        symbol: "HDFCBANK",
        sector: "Financial Services",
        exchange: "NSE"
    },
    {
        label: "Infosys Limited",
        symbol: "INFY",
        sector: "Technology",
        exchange: "NSE"
    },
    {
        label: "Bharti Airtel",
        symbol: "BHARTIARTL",
        sector: "Communication",
        exchange: "NSE"
    }
];
