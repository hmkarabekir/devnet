import {
    START_AMOUNT,
    TOTAL_COST_PCT,
    TOTAL_FEE_PCT,
} from "./config";
import { quote } from "./quote";
import { generateTriangles } from "./triangles";
import { ScanResult } from "./types";

export function scanTriangles(): ScanResult[] {
    const triangles = generateTriangles();
    const results: ScanResult[] = [];

    for (const triangle of triangles) {
        const { a, b, c } = triangle;

        const out1 = quote(START_AMOUNT, a.symbol, b.symbol);
        if (out1 === null) continue;

        const out2 = quote(out1, b.symbol, c.symbol);
        if (out2 === null) continue;

        const out3 = quote(out2, c.symbol, a.symbol);
        if (out3 === null) continue;

        const grossProfit = out3 - START_AMOUNT;
        const feeCost = START_AMOUNT * TOTAL_COST_PCT;
        const netProfit = grossProfit - feeCost;
        const netProfitPct = (netProfit / START_AMOUNT) * 100;

        results.push({
            path: [a.symbol, b.symbol, c.symbol, a.symbol],
            amountIn: START_AMOUNT,
            out1,
            out2,
            out3,
            grossProfit,
            totalFeePct: TOTAL_FEE_PCT * 100,
            feeCost,
            netProfit,
            netProfitPct,
        });
    }

    results.sort((x, y) => y.netProfit - x.netProfit);

    return results;
}