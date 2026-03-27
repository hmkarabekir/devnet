import { ethers } from "ethers";

async function main() {
    const provider = new ethers.JsonRpcProvider("https://testnet-rpc.monad.xyz");

    const network = await provider.getNetwork();
    const blockNumber = await provider.getBlockNumber();

    console.log("Chain ID:", network.chainId.toString());
    console.log("Block:", blockNumber);
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});