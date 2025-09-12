import { Chain, createClient, createPublicClient, fallback, formatUnits, http } from "viem";
import externalContracts from "~~/contracts/externalContracts";
import { type ChainWithAttributes, getAlchemyHttpUrl } from "../scaffold-stylus";
import type { ContractName } from "./contract";

export type ChainlinkPriceFeedContract = {
  [symbol: string]: {
    name: ContractName;
    decimals: number;
  };
};

export const chainlinkPriceFeedContractMapping = {
  ETH: {
    name: "eth-chainlink-price-feed",
    decimals: 8,
  },
  USDC: {
    name: "usdc-chainlink-price-feed",
    decimals: 8,
  },
  LINK: {
    name: "link-chainlink-price-feed",
    decimals: 8,
  },
} as const satisfies ChainlinkPriceFeedContract;

export type PriceFeedAvailableSymbol = keyof typeof chainlinkPriceFeedContractMapping;

export type AvailableChainId = keyof typeof externalContracts;

export type Prices = {
  [Symbol in PriceFeedAvailableSymbol]: number;
};

export const createChainlinkPriceFeedClient = (targetNetwork: ChainWithAttributes) => {
  const alchemyHttpUrl = getAlchemyHttpUrl(targetNetwork.id);
  const rpcFallbacks = alchemyHttpUrl ? [http(alchemyHttpUrl), http()] : [http()];

  const client = createPublicClient({
    chain: targetNetwork,
    transport: fallback(rpcFallbacks),
  });

  const getPrice = async (symbol: PriceFeedAvailableSymbol): Promise<number> => {
    const contractName = chainlinkPriceFeedContractMapping[symbol];
    const contract = externalContracts[targetNetwork.id as AvailableChainId]?.[contractName.name];

    if (!contract) return 0;

    const price = await client.readContract({
      address: contract.address,
      abi: contract.abi,
      functionName: "latestAnswer",
    });

    return Number(formatUnits(price, contractName.decimals));
  };

  return {
    getPrices: async (): Promise<Prices> => {
      const prices = await Promise.all([getPrice("ETH"), getPrice("USDC"), getPrice("LINK")]);

      return {
        ETH: prices[0],
        USDC: prices[1],
        LINK: prices[2],
      };
    },
  };
};
