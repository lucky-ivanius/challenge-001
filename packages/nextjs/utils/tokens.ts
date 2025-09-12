export interface Token {
  name: string;
  symbol: string;
  decimals: number;
  address: string;
  logoURI: string;
}

type TokenMapping = {
  [chainId: number]: Token[];
};

export const tokensByChainId = {
  421614: [
    {
      address: "0x0000000000000000000000000000000000000000",
      decimals: 18,
      name: "Ethereum",
      symbol: "ETH",
      logoURI: "/ethereum-eth-logo.png",
    },
    {
      address: "0x75faf114eafb1BDbe2F0316DF893fd58CE46AA4d",
      name: "USDC",
      symbol: "USDC",
      decimals: 6,
      logoURI: "/usd-coin-usdc-logo.png",
    },
    {
      address: "0xb1D4538B4571d411F07960EF2838Ce337FE1E80E",
      name: "Chainlink",
      symbol: "LINK",
      decimals: 18,
      logoURI: "/chainlink-link-logo.png",
    },
  ],
} as const satisfies TokenMapping;

export type TokenMappingChainId = keyof typeof tokensByChainId;
