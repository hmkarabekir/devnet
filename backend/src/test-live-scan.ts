import { ethers } from "ethers";
import { scanTriangles } from "./scanner/scanner";

const WSS_URL = "wss://testnet-rpc.monad.xyz";

async function main() {
    const provider = new ethers.WebSocketProvider(WSS_URL);

    let isScanning = false;

    provider.on("block", async (blockNumber) => {
        if (isScanning) return;
        isScanning = true;

        try {
            console.log(`\nNew block: ${blockNumber}`);

            const results = scanTriangles();
            const profitable = results.filter((r) => r.netProfit > 0);

            if (profitable.length === 0) {
                console.log("No profitable opportunity");
            } else {
                const best = profitable[0];
                console.log("Best opportunity found:");
                console.log("Path:", best.path.join(" -> "));
                console.log("Net Profit:", best.netProfit.toFixed(6));
                console.log("Net Profit %:", best.netProfitPct.toFixed(4) + "%");
            }
        } catch (err) {
            console.error("Scan error:", err);
        } finally {
            isScanning = false;
        }
    });

    console.log("Live scan başladı...");
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});