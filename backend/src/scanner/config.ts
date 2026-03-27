import { Token } from "./types";

export const TOKENS: Token[] = [
    { symbol: "USDC", decimals: 6 },
    { symbol: "WMON", decimals: 18 },
    { symbol: "USDT", decimals: 6 },
    { symbol: "DAK", decimals: 18 },
];

export const START_TOKEN = "USDC";
export const START_AMOUNT = 1000;

// Her swap başına fee
export const DEX_FEE_PCT = 0.003; // %0.3
export const NUM_SWAPS = 3;
export const TOTAL_FEE_PCT = DEX_FEE_PCT * NUM_SWAPS;

// Güvenlik buffer'ı
export const EXTRA_BUFFER_PCT = 0.002; // %0.2

// Toplam düşülecek oran
export const TOTAL_COST_PCT = TOTAL_FEE_PCT + EXTRA_BUFFER_PCT;

// Simülasyon quote oranları
// 1 birim soldaki tokendan, sağdakinden kaç birim alır
export const RATES: Record<string, number> = {
    "USDC-WMON": 0.0005,
    "WMON-USDC": 2050,

    "WMON-USDT": 2100,
    "USDT-WMON": 0.00047,

    "USDT-USDC": 1.001,
    "USDC-USDT": 0.998,

    "WMON-DAK": 400,
    "DAK-WMON": 0.00245,

    "DAK-USDC": 5.4,
    "USDC-DAK": 0.18,

    "DAK-USDT": 5.35,
    "USDT-DAK": 0.181,
};