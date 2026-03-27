import "dotenv/config";
import { Injectable } from "@nestjs/common";
import { ethers } from "ethers";
import { EXECUTOR_ABI } from "./abi/executor";
import { ERC20_ABI } from "./abi/erc20";
import { scanTriangles } from "./scanner/scanner";

@Injectable()
export class AppService {
  getScanResults() {
    return scanTriangles();
  }

  async executeArbitrage(body: any) {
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

    const before: bigint = await tokenA.balanceOf(process.env.EXECUTOR_ADDRESS!);

    const amountIn = ethers.parseEther(body?.amountIn ?? "1000");
    const minAmountOut = ethers.parseEther(body?.minAmountOut ?? "1000");

    const tx = await executor.executeTriangularArbitrage(
      process.env.ROUTER_ADDRESS!,
      process.env.TOKEN_A!,
      process.env.TOKEN_B!,
      process.env.TOKEN_C!,
      amountIn,
      minAmountOut
    );

    const receipt = await tx.wait();

    const after: bigint = await tokenA.balanceOf(process.env.EXECUTOR_ADDRESS!);
    const profit = after - before;

    return {
      txHash: tx.hash,
      status: receipt?.status ?? 0,
      before: before.toString(),
      after: after.toString(),
      profit: profit.toString(),
    };
  }
}