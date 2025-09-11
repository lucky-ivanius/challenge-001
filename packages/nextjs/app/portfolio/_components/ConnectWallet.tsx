import { RainbowKitCustomConnectButton } from "~~/components/scaffold-eth";

export const ConnectWallet = () => {
  return (
    <div className="flex flex-col gap-2 gradient-border bg-base-100 p-12 rounded-md items-center justify-center w-full lg:w-1/3">
      <p className="text-sm font-medium">Connect your wallet to see your portfolio</p>
      <RainbowKitCustomConnectButton />
    </div>
  );
};
