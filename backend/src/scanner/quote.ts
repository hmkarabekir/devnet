import { RATES } from "./config";

export function getRate(from: string, to: string): number | null {
    const key = `${from}-${to}`;
    return RATES[key] ?? null;
}

export function quote(amountIn: number, from: string, to: string): number | null {
    const rate = getRate(from, to);
    if (rate === null) return null;
    return amountIn * rate;
}