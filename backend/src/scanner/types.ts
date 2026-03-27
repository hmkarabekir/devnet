export type Token = {
    symbol: string;
    decimals: number;
};

export type Triangle = {
    a: Token;
    b: Token;
    c: Token;
};

export type ScanResult = {
    path: [string, string, string, string];
    amountIn: number;
    out1: number;
    out2: number;
    out3: number;
    grossProfit: number;
    totalFeePct: number;
    feeCost: number;
    netProfit: number;
    netProfitPct: number;
};