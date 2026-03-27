import { ethers } from "ethers";

const RPC_URL = "https://testnet-rpc.monad.xyz";
const FACTORY = "0x182a927119d56008d921126764bf884221b10f59";

const FACTORY_ABI = [
    "function getPair(address tokenA, address tokenB) external view returns (address pair)"
];

const USDC = "0xf817257fed379853cDe0fa4F97AB987181B1E5Ea";
const WMON = "0x760AfE86e5de5fa0Ee542fc7B7B713e1c5425701";

async function main() {
    const provider = new ethers.JsonRpcProvider(RPC_URL);
    const factory = new ethers.Contract(FACTORY, FACTORY_ABI, provider);

    const pair = await factory.getPair(WMON, USDC);

    console.log("WMON/USDC pair:", pair);
    console.log("exists:", pair !== ethers.ZeroAddress);
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});