import type { GenericContractsDeclaration } from "~~/utils/scaffold-eth/contract";

const chainLinkPriceFeedAbi = [
  {
    inputs: [],
    name: "latestAnswer",
    outputs: [{ internalType: "int256", name: "", type: "int256" }],
    stateMutability: "view",
    type: "function",
  },
] as const;

const erc20Abi = [
  {
    constant: true,
    inputs: [
      {
        name: "_owner",
        type: "address",
      },
    ],
    name: "balanceOf",
    outputs: [
      {
        name: "balance",
        type: "uint256",
      },
    ],
    payable: false,
    stateMutability: "view",
    type: "function",
  },
] as const;

/**
 * @example
 * const externalContracts = {
 *   1: {
 *     DAI: {
 *       address: "0x...",
 *       abi: [...],
 *     },
 *   },
 * } as const;
 */
const externalContracts = {
  421614: {
    "eth-chainlink-price-feed": {
      address: "0xd30e2101a97dcbAeBCBC04F14C3f624E67A35165",
      abi: chainLinkPriceFeedAbi,
    },
    "usdc-chainlink-price-feed": {
      address: "0x0153002d20B96532C639313c2d54c3dA09109309",
      abi: chainLinkPriceFeedAbi,
    },
    "link-chainlink-price-feed": {
      address: "0x0FB99723Aee6f420beAD13e6bBB79b7E6F034298",
      abi: chainLinkPriceFeedAbi,
    },
    USDC: {
      address: "0x75faf114eafb1BDbe2F0316DF893fd58CE46AA4d",
      abi: erc20Abi,
    },
    LINK: {
      address: "0xb1D4538B4571d411F07960EF2838Ce337FE1E80E",
      abi: erc20Abi,
    },
  },
} as const;

export default externalContracts satisfies GenericContractsDeclaration;
