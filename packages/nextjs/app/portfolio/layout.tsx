import { getMetadata } from "~~/utils/scaffold-eth/getMetadata";

export const metadata = getMetadata({
  title: "Portfolio",
  description: "Track your portfolio in an easy way",
});

const PortfolioLayout = ({ children }: { children: React.ReactNode }) => {
  return <>{children}</>;
};

export default PortfolioLayout;
