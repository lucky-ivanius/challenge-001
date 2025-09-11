"use client";

import type { NextPage } from "next";
import { useState } from "react";
import { useAccount } from "wagmi";
import { BatchMode } from "./_components/BatchMode";
import { ConnectWallet } from "./_components/ConnectWallet";
import { TokenList } from "./_components/TokenList";

const Portfolio: NextPage = () => {
  const { isConnected, isConnecting } = useAccount();
  const [batch, setBatch] = useState<boolean>(true);

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex w-full flex-col gap-4">
        <div className="flex items-center justify-between w-full">
          <h1 className="text-4xl font-bold">Portfolio</h1>
          <div className="flex items-center gap-4">
            <BatchMode batch={batch} onChange={setBatch} />
          </div>
        </div>
        {isConnected ? (
          <TokenList batch={batch} />
        ) : isConnecting ? (
          <div className="flex w-full items-center justify-center mt-12">
            <p className="text-lg font-medium">Connecting...</p>
          </div>
        ) : (
          <div className="flex w-full items-center justify-center mt-12">
            <ConnectWallet />
          </div>
        )}
      </div>
    </div>
  );
};

export default Portfolio;
