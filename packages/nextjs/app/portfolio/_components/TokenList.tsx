"use client";

import { ArrowPathIcon } from "@heroicons/react/24/outline";
import { useCallback, useEffect } from "react";
import { formatUnits } from "viem";
import { useAccount, useBalance } from "wagmi";
import { useScaffoldReadContract } from "~~/hooks/scaffold-eth";
import { usePriceUsd } from "~~/hooks/scaffold-eth/usePriceUsd";
import { type TokenMappingChainId, tokensByChainId } from "~~/utils/tokens";
import { TokenItem } from "./TokenItem";

interface TokenListProps {
  batch: boolean;
}

export const TokenList = ({ batch }: TokenListProps) => {
  const { address, chainId } = useAccount();
  const tokens = tokensByChainId[chainId as TokenMappingChainId] ?? [];
  const prices = usePriceUsd();

  const {
    data: batchData,
    isLoading: isLoadingBatch,
    refetch: fetchBatch,
  } = useScaffoldReadContract({
    contractName: "your-contract",
    functionName: "getUserTokenBalances",
    args: [address, tokens.map(token => token.address)],
    watch: false,
  });

  const {
    data: ethBalance,
    isLoading: isLoadingEthBalance,
    refetch: fetchEthBalance,
  } = useBalance({
    query: {
      enabled: false,
    },
    address,
  });

  const {
    data: usdcBalance,
    isLoading: isLoadingUsdcBalance,
    refetch: fetchUsdcBalance,
  } = useScaffoldReadContract({
    contractName: "USDC",
    functionName: "balanceOf",
    args: [address],
    query: {
      enabled: false,
    },
    watch: false,
  });

  const {
    data: linkBalance,
    isLoading: isLoadingLinkBalance,
    refetch: fetchLinkBalance,
  } = useScaffoldReadContract({
    contractName: "LINK",
    functionName: "balanceOf",
    args: [address],
    query: {
      enabled: false,
    },
    watch: false,
  });

  const getData = () => {
    if (batch) return batchData ?? [0n, 0n, 0n];

    return [ethBalance?.value ?? 0n, usdcBalance ?? 0n, linkBalance ?? 0n];
  };

  const isLoading = batch ? isLoadingBatch : isLoadingEthBalance || isLoadingUsdcBalance || isLoadingLinkBalance;

  const calculateTotalValue = () => {
    if (!tokens) return 0;

    const data = getData();
    if (!data) return 0;

    return tokens.reduce((acc, token, index) => {
      const price = prices[token.symbol];

      return acc + Number(formatUnits(data[index], token.decimals)) * price;
    }, 0);
  };

  const fetchData = useCallback(async () => {
    if (isLoading) return;

    if (batch) {
      await fetchBatch();
      return;
    }

    fetchEthBalance();
    fetchUsdcBalance();
    fetchLinkBalance();
  }, [batch, isLoading, fetchBatch, fetchEthBalance, fetchLinkBalance, fetchUsdcBalance]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div className="flex flex-col gap-2 w-full">
      <div className="flex items-center justify-between w-full">
        <div>
          <span className="text-xl font-medium opacity-80">Total value: </span>
          <span className="text-xl font-bold">
            $
            {calculateTotalValue().toLocaleString(navigator.language ?? "en-US", {
              maximumFractionDigits: 2,
            })}
          </span>
        </div>
        <button type="button" className="btn btn-sm" disabled={isLoading} onClick={() => fetchData()}>
          <ArrowPathIcon className="h-4 w-4" />
          Refresh
        </button>
      </div>
      <div className="flex flex-col gap-2 w-full">
        {isLoading ? (
          <div>loading...</div>
        ) : (
          tokens.map((token, index) => {
            const balance = getData()[index] ?? 0n;

            return <TokenItem key={token.address} token={token} value={balance} priceUsd={prices[token.symbol]} />;
          })
        )}
      </div>
    </div>
  );
};
