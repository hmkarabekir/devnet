import { ethers } from "ethers";

const RPC_URL = "https://testnet-rpc.monad.xyz";
const FACTORY_V2 = "0x0ff16867BcaC3C5fdc2dc73558e3F8e2ed89EEA2";

const FACTORY_ABI = [
    "function getPair(address tokenA, address tokenB) external view returns (address pair)"
];

// Official-ish/current docs-based testnet tokens
const WMON = "0xFb8bf4c1CC7a94c73D209a149eA2AbEa852BC541";
const USDC = "0x534b2f3A21130d7a60830c2Df862319e593943A3";

async function main() {
    const provider = new ethers.JsonRpcProvider(RPC_URL);
    const factory = new ethers.Contract(FACTORY_V2, FACTORY_ABI, provider);

    const pair = await factory.getPair(WMON, USDC);

    console.log("WMON/USDC pair:", pair);

    if (pair === ethers.ZeroAddress) {
        console.log("Pair yok");
    } else {
        console.log("Pair var");
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});