import { ethers } from "ethers";

const WSS_URL = "wss://testnet-rpc.monad.xyz";

async function main() {
    const provider = new ethers.WebSocketProvider(WSS_URL);

    provider.on("block", (blockNumber) => {
        console.log("New block:", blockNumber);
    });

    console.log("WSS dinleniyor...");
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});