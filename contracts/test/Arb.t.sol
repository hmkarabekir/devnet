// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Test.sol";
import "forge-std/console.sol";
import "../src/MockERC20.sol";
import "../src/MockRouter.sol";
import "../src/ArbitrageExecutor.sol";

contract ArbTest is Test {
    MockERC20 tokenA;
    MockERC20 tokenB;
    MockERC20 tokenC;
    MockRouter router;
    ArbitrageExecutor executor;

    function setUp() public {
        tokenA = new MockERC20("USDC", "USDC");
        tokenB = new MockERC20("WMON", "WMON");
        tokenC = new MockERC20("DAK", "DAK");

        router = new MockRouter();
        executor = new ArbitrageExecutor();

        // rates
        router.setRate(address(tokenA), address(tokenB), 5e14);   // 0.0005
        router.setRate(address(tokenB), address(tokenC), 400e18); // 400
        router.setRate(address(tokenC), address(tokenA), 54e17);  // 5.4

        // executor balance
        tokenA.mint(address(executor), 1000 ether);

        // router liquidity
        tokenA.mint(address(router), 1_000_000 ether);
        tokenB.mint(address(router), 1_000_000 ether);
        tokenC.mint(address(router), 1_000_000 ether);
    }

    function testArbitrage() public {
        uint256 start = tokenA.balanceOf(address(executor));
        console.log("executor start balance:", start);

        executor.executeTriangularArbitrage(
            address(router),
            address(tokenA),
            address(tokenB),
            address(tokenC),
            1000 ether,
            1000 ether
        );

        uint256 end = tokenA.balanceOf(address(executor));
        console.log("executor end balance:", end);

        assertGt(end, start);
    }
}