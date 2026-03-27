import "dotenv/config";
import { ethers } from "ethers";
import { EXECUTOR_ABI } from "./abi/executor";
import { ERC20_ABI } from "./abi/erc20";

async function main() {
    const provider = new ethers.JsonRpcProvider(process.env.RPC_URL!);
    const wallet = new ethers.Wallet(process.env.PRIVATE_KEY!, provider);

    const executor = new ethers.Contract(
        process.env.EXECUTOR_ADDRESS!,
        EXECUTOR_ABI,
        wallet
    );

    const tokenA = new ethers.Contract(
        process.env.TOKEN_A!,
        ERC20_ABI,
        provider
    );

    const before = await tokenA.balanceOf(process.env.EXECUTOR_ADDRESS!);

    const tx = await executor.executeTriangularArbitrage(
        process.env.ROUTER_ADDRESS!,
        process.env.TOKEN_A!,
        process.env.TOKEN_B!,
        process.env.TOKEN_C!,
        ethers.parseEther("1000"),
        ethers.parseEther("1000")
    );

    const receipt = await tx.wait();

    const after = await tokenA.balanceOf(process.env.EXECUTOR_ADDRESS!);

    console.log("TX:", tx.hash);
    console.log("Status:", receipt.status);
    console.log("Before:", before.toString());
    console.log("After:", after.toString());
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});