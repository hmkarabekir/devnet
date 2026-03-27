// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IERC20Minimal {
    function balanceOf(address account) external view returns (uint256);
    function approve(address spender, uint256 amount) external returns (bool);
    function transfer(address to, uint256 amount) external returns (bool);
}

interface IRouter {
    function swapExactTokensForTokens(
        uint256 amountIn,
        uint256 amountOutMin,
        address[] calldata path,
        address to,
        uint256 deadline
    ) external returns (uint256[] memory amounts);
}

contract ArbitrageExecutor {
    address public owner;

    modifier onlyOwner() {
        require(msg.sender == owner, "not owner");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function executeTriangularArbitrage(
        address router,
        address tokenA,
        address tokenB,
        address tokenC,
        uint256 amountIn,
        uint256 minAmountOut
    ) external onlyOwner {
        uint256 startBalance = IERC20Minimal(tokenA).balanceOf(address(this));
        require(startBalance >= amountIn, "no balance");

        // A -> B
        require(IERC20Minimal(tokenA).approve(router, amountIn), "approve A failed");

        address[] memory path1 = new address[](2);
        path1[0] = tokenA;
        path1[1] = tokenB;

        uint256[] memory out1 = IRouter(router).swapExactTokensForTokens(
            amountIn,
            0,
            path1,
            address(this),
            block.timestamp
        );

        uint256 amountB = out1[out1.length - 1];
        require(amountB > 0, "swap A->B failed");

        // B -> C
        require(IERC20Minimal(tokenB).approve(router, amountB), "approve B failed");

        address[] memory path2 = new address[](2);
        path2[0] = tokenB;
        path2[1] = tokenC;

        uint256[] memory out2 = IRouter(router).swapExactTokensForTokens(
            amountB,
            0,
            path2,
            address(this),
            block.timestamp
        );

        uint256 amountC = out2[out2.length - 1];
        require(amountC > 0, "swap B->C failed");

        // C -> A
        require(IERC20Minimal(tokenC).approve(router, amountC), "approve C failed");

        address[] memory path3 = new address[](2);
        path3[0] = tokenC;
        path3[1] = tokenA;

        uint256[] memory out3 = IRouter(router).swapExactTokensForTokens(
            amountC,
            minAmountOut,
            path3,
            address(this),
            block.timestamp
        );

        uint256 finalAmount = out3[out3.length - 1];
        require(finalAmount >= minAmountOut, "not profitable");

        uint256 endBalance = IERC20Minimal(tokenA).balanceOf(address(this));
        require(endBalance > startBalance, "no profit");
    }
}
