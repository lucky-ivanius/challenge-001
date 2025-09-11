import { useEffect, useState } from "react";
import { useInterval } from "usehooks-ts";
import scaffoldConfig from "~~/scaffold.config";
import { createChainlinkPriceFeedClient, type Prices } from "~~/utils/scaffold-eth/fetchPriceFromChainlink";
import { useTargetNetwork } from "./useTargetNetwork";

const enablePolling = false;

export const usePriceUsd = () => {
  const { targetNetwork } = useTargetNetwork();
  const [prices, setPrices] = useState<Prices>({
    ETH: 0,
    USDC: 0,
    LINK: 0,
  });

  useEffect(() => {
    (async () => {
      const client = createChainlinkPriceFeedClient(targetNetwork);

      const prices = await client.getPrices();

      setPrices(prices);
    })();
  }, [targetNetwork]);

  useInterval(
    async () => {
      const client = createChainlinkPriceFeedClient(targetNetwork);

      const prices = await client.getPrices();

      setPrices(prices);
    },
    enablePolling ? scaffoldConfig.pollingInterval : null,
  );

  return prices;
};
