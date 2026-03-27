import { ethers } from "ethers";

const RPC_URL = "https://testnet-rpc.monad.xyz";

const ADDRESSES = {
    router: "0x3be99Db246c81df2Bd8Dc0d708E03F64e1A84917",
    factory: "0x095f464B7A6A45b4f03abB32E7C42e05F0c58E9b",
};

async function main() {
    const provider = new ethers.JsonRpcProvider(RPC_URL);

    for (const [name, address] of Object.entries(ADDRESSES)) {
        const code = await provider.getCode(address);
        console.log(name, address);
        console.log("code length:", code.length);
        console.log("has code:", code !== "0x");
        console.log("-----");
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});