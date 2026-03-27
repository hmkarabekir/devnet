// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Script.sol";
import "../src/MockERC20.sol";
import "../src/MockRouter.sol";
import "../src/ArbitrageExecutor.sol";

contract DeployScript is Script {
    function run() external {
        uint256 privateKey = vm.envUint("PRIVATE_KEY");

        vm.startBroadcast(privateKey);

        MockERC20 tokenA = new MockERC20("USDC", "USDC");
        MockERC20 tokenB = new MockERC20("WMON", "WMON");
        MockERC20 tokenC = new MockERC20("DAK", "DAK");

        MockRouter router = new MockRouter();
        ArbitrageExecutor executor = new ArbitrageExecutor();

        router.setRate(address(tokenA), address(tokenB), 5e14);   // 0.0005
        router.setRate(address(tokenB), address(tokenC), 400e18); // 400
        router.setRate(address(tokenC), address(tokenA), 54e17);  // 5.4

        tokenA.mint(address(executor), 1000 ether);

        tokenA.mint(address(router), 1_000_000 ether);
        tokenB.mint(address(router), 1_000_000 ether);
        tokenC.mint(address(router), 1_000_000 ether);

        console2.log("USDC:", address(tokenA));
        console2.log("WMON:", address(tokenB));
        console2.log("DAK:", address(tokenC));
        console2.log("Router:", address(router));
        console2.log("Executor:", address(executor));

        vm.stopBroadcast();
    }
}