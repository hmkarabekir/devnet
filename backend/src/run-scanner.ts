import { scanTriangles } from "./scanner/scanner";

function main() {
    const results = scanTriangles();

    if (results.length === 0) {
        console.log("Hiç geçerli triangle bulunamadı.");
        return;
    }

    console.log("\n=== ALL RESULTS ===\n");

    for (const r of results) {
        console.log(`Path: ${r.path.join(" -> ")}`);
        console.log(`Amount In: ${r.amountIn.toFixed(4)}`);
        console.log(`Out1: ${r.out1.toFixed(6)}`);
        console.log(`Out2: ${r.out2.toFixed(6)}`);
        console.log(`Out3: ${r.out3.toFixed(6)}`);
        console.log(`Gross Profit: ${r.grossProfit.toFixed(6)}`);
        console.log(`Fee Cost: ${r.feeCost.toFixed(6)}`);
        console.log(`Net Profit: ${r.netProfit.toFixed(6)} (${r.netProfitPct.toFixed(4)}%)`);
        console.log("----");
    }

    const best = results[0];

    console.log("\n=== BEST OPPORTUNITY ===\n");
    console.log(`Path: ${best.path.join(" -> ")}`);
    console.log(`Net Profit: ${best.netProfit.toFixed(6)} (${best.netProfitPct.toFixed(4)}%)`);
}

main();