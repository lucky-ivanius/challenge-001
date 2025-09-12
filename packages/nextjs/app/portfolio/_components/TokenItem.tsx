import Image from "next/image";
import { formatUnits } from "viem";
import type { Token } from "~~/utils/tokens";

interface TokenItemProps {
  token: Token;
  value: bigint;
  priceUsd: number;
}

export const TokenItem = ({ token, value, priceUsd }: TokenItemProps) => {
  return (
    <div className="gradient-border rounded-md flex p-4 items-center justify-between">
      <div className="flex gap-4 items-center justify-start">
        <div className="avatar">
          <div className="w-12 rounded-full">
            <Image alt={token.symbol} src={token.logoURI} width={48} height={48} />
          </div>
        </div>
        <div className="flex flex-col w-full items-start justify-center">
          <span className="text-xl font-bold">{token.symbol}</span>
          <span className="text-sm opacity-60">{token.name}</span>
        </div>
      </div>
      <div className="flex flex-col gap-1 items-end justify-center">
        <span className="font-bold">
          {Number(formatUnits(value, token.decimals)).toLocaleString(navigator.language ?? "en-US", {
            maximumFractionDigits: 6,
          })}{" "}
          {token.symbol}
        </span>
        <div>
          <span className="font-semibold">
            $
            {(Number(formatUnits(value, token.decimals)) * priceUsd).toLocaleString(navigator.language ?? "en-US", {
              maximumFractionDigits: 2,
            })}
          </span>
          <span> / </span>
          <span className="opacity-70">
            $
            {priceUsd.toLocaleString(navigator.language ?? "en-US", {
              maximumFractionDigits: 2,
            })}
          </span>
        </div>
      </div>
    </div>
  );
};
