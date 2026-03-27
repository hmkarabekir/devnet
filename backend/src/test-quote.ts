import { ethers } from "ethers";

const RPC_URL = "https://testnet-rpc.monad.xyz";
const ROUTER_V2 = "0x68225b5ba7cE309fD0d3f0C9A74b947c7d7e03dA";

const ROUTER_ABI = [
    "function getAmountsOut(uint256 amountIn, address[] memory path) external view returns (uint256[] memory amounts)"
];

const WMON = {
    symbol: "WMON",
    address: "0xFb8bf4c1CC7a94c73D209a149eA2AbEa852BC541",
    decimals: 18,
};

const USDC = {
    symbol: "USDC",
    address: "0x534b2f3A21130d7a60830c2Df862319e593943A3",
    decimals: 6,
};

async function main() {
    const provider = new ethers.JsonRpcProvider(RPC_URL);
    const router = new ethers.Contract(ROUTER_V2, ROUTER_ABI, provider);

    const amountIn = ethers.parseUnits("0.1", WMON.decimals);

    const amounts = await router.getAmountsOut(amountIn, [
        WMON.address,
        USDC.address,
    ]);

    console.log("Pair:", `${WMON.symbol} -> ${USDC.symbol}`);
    console.log("Input:", ethers.formatUnits(amounts[0], WMON.decimals), WMON.symbol);
    console.log("Output:", ethers.formatUnits(amounts[1], USDC.decimals), USDC.symbol);
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});