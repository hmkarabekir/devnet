// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IERC20 {
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
    function transfer(address to, uint256 amount) external returns (bool);
}

contract MockRouter {

    // basit rate sistemi
    mapping(address => mapping(address => uint256)) public rates;

    // rate = 1e18 scale
    function setRate(address tokenIn, address tokenOut, uint256 rate) external {
        rates[tokenIn][tokenOut] = rate;
    }

    function swapExactTokensForTokens(
        uint256 amountIn,
        uint256,
        address[] calldata path,
        address to,
        uint256
    ) external returns (uint256[] memory amounts) {

        amounts = new uint256[](path.length);
        amounts[0] = amountIn;

        uint256 current = amountIn;

        for (uint i = 0; i < path.length - 1; i++) {
            address from = path[i];
            address toToken = path[i+1];

            uint256 rate = rates[from][toToken];
            require(rate > 0, "no rate");

            IERC20(from).transferFrom(msg.sender, address(this), current);

            uint256 out = (current * rate) / 1e18;

            IERC20(toToken).transfer(to, out);

            current = out;
            amounts[i+1] = out;
        }
    }
}